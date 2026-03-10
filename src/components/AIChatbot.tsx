import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  Bot,
  CheckCircle2,
  FileText,
  ImagePlus,
  Loader2,
  MenuSquare,
  MessageCircle,
  Mic,
  Send,
  Sparkles,
  Square,
  UploadCloud,
  User as UserIcon,
  Volume2,
  X,
} from 'lucide-react';
import {
  PdfAction,
  sendImageMessage,
  sendPdfMessage,
  sendTextMessage,
  transcribeVoiceInput,
  type ChatHistoryItem,
} from '@/services/aiChatApi';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

type InputTab = 'text' | 'image' | 'pdf' | 'voice';

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_BYTES = 15 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Health Assistant. I can help you with food safety information, health conditions, nutrition advice, and more. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [activeTab, setActiveTab] = useState<InputTab>('text');
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageQuestion, setImageQuestion] = useState('');
  const [imageProgress, setImageProgress] = useState(0);
  const [isImageDragging, setIsImageDragging] = useState(false);

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfAction, setPdfAction] = useState<PdfAction>('summarize');
  const [pdfQuestion, setPdfQuestion] = useState('');
  const [pdfLanguage, setPdfLanguage] = useState('English');
  const [pdfProgress, setPdfProgress] = useState(0);
  const [isPdfDragging, setIsPdfDragging] = useState(false);

  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const [speakingMessageId, setSpeakingMessageId] = useState<number | null>(null);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const canRecord =
    typeof window !== 'undefined' &&
    'MediaRecorder' in window &&
    typeof navigator !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia;

  const lastBotMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].sender === 'bot') return messages[i];
    }
    return null;
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [imagePreviewUrl]);

  const appendMessage = (sender: Message['sender'], text: string) => {
    setMessages((previous) => {
      const nextId = previous.length > 0 ? previous[previous.length - 1].id + 1 : 1;
      return [...previous, { id: nextId, text, sender, timestamp: new Date() }];
    });
  };

  const buildHistory = (): ChatHistoryItem[] =>
    messages.map((message) => ({
      role: message.sender === 'user' ? 'user' : 'assistant',
      content: message.text,
    }));

  const runAssistantRequest = async (
    userText: string,
    request: (history: ChatHistoryItem[]) => Promise<string>,
  ) => {
    const historyWithUser = [...buildHistory(), { role: 'user' as const, content: userText }];
    appendMessage('user', userText);
    setErrorMessage('');
    setIsTyping(true);

    try {
      const responseText = await request(historyWithUser);
      appendMessage('bot', responseText);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Request failed.';
      setErrorMessage(message);
      appendMessage(
        'bot',
        `I could not process that request right now. Please try again.\n\nDetails: ${message}`,
      );
    } finally {
      setIsTyping(false);
      setImageProgress(0);
      setPdfProgress(0);
    }
  };

  const handleSendTextMessage = async () => {
    if (isTyping) return;
    const message = inputMessage.trim();
    if (!message) return;

    setInputMessage('');
    await runAssistantRequest(message, (history) => sendTextMessage(message, history));
  };

  const applyImageFile = (file: File) => {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setErrorMessage('Unsupported image format. Please upload JPG, PNG, or WebP.');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setErrorMessage(`Image is too large. Maximum size is ${formatBytes(MAX_IMAGE_BYTES)}.`);
      return;
    }
    setErrorMessage('');
    setActiveTab('image');
    setImageFile(file);
    setImagePreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });
  };

  const applyPdfFile = (file: File) => {
    if (file.type !== 'application/pdf') {
      setErrorMessage('Only PDF files are supported in the PDF tab.');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setErrorMessage(`PDF is too large. Maximum size is ${formatBytes(MAX_PDF_BYTES)}.`);
      return;
    }
    setErrorMessage('');
    setActiveTab('pdf');
    setPdfFile(file);
  };

  const handleImageDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsImageDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) applyImageFile(file);
  };

  const handlePdfDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsPdfDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) applyPdfFile(file);
  };

  const handleSendImageMessage = async () => {
    if (isTyping || !imageFile) return;

    const question =
      imageQuestion.trim() ||
      'Please analyze this image and explain important health or food safety insights.';

    const userText = `Image upload (${imageFile.name}): ${question}`;
    setImageProgress(5);

    await runAssistantRequest(userText, (history) =>
      sendImageMessage(imageFile, question, history, setImageProgress),
    );
  };

  const handleSendPdfMessage = async () => {
    if (isTyping || !pdfFile) return;

    if (pdfAction === 'ask_question' && !pdfQuestion.trim()) {
      setErrorMessage('Please enter a question for PDF question mode.');
      return;
    }

    const question = pdfQuestion.trim();
    const language = pdfLanguage.trim() || 'English';

    const userText =
      pdfAction === 'summarize'
        ? `PDF upload (${pdfFile.name}): Summarize this document.`
        : pdfAction === 'key_points'
          ? `PDF upload (${pdfFile.name}): Extract key points.`
          : pdfAction === 'translate'
            ? `PDF upload (${pdfFile.name}): Translate this document to ${language}.`
            : `PDF upload (${pdfFile.name}) question: ${question}`;

    setPdfProgress(5);

    await runAssistantRequest(userText, (history) =>
      sendPdfMessage(pdfFile, pdfAction, question, language, history, setPdfProgress),
    );
  };

  const stopMediaStream = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const startRecording = async () => {
    if (!canRecord || isRecording || isTranscribing || isTyping) return;

    try {
      setErrorMessage('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stopMediaStream();
        const mimeType = recorder.mimeType || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

        if (audioBlob.size === 0) {
          setErrorMessage('No audio captured. Please try again.');
          return;
        }

        const extension = mimeType.includes('mpeg') ? 'mp3' : 'webm';
        const audioFile = new File([audioBlob], `voice-${Date.now()}.${extension}`, {
          type: mimeType,
        });

        setIsTranscribing(true);
        setVoiceProgress(10);

        try {
          const transcript = await transcribeVoiceInput(audioFile, setVoiceProgress);
          setVoiceTranscript(transcript);
        } catch (error) {
          setErrorMessage(error instanceof Error ? error.message : 'Voice transcription failed.');
        } finally {
          setIsTranscribing(false);
          setVoiceProgress(0);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to access microphone. Please check browser permissions.',
      );
      stopMediaStream();
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'recording') return;
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const handleSendVoiceMessage = async () => {
    if (isTyping || isTranscribing) return;
    const transcript = voiceTranscript.trim();
    if (!transcript) {
      setErrorMessage('Please record audio first or enter text in the transcript area.');
      return;
    }

    setVoiceTranscript('');
    await runAssistantRequest(transcript, (history) => sendTextMessage(transcript, history));
  };

  const speakMessage = (message: Message) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message.text);
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(message.id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 xl:h-12 xl:w-12 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 bg-gradient-to-r from-primary to-accent"
          size="icon"
          aria-label="Open AI Chat Assistant"
        >
          <MessageCircle className="h-6 w-6 xl:h-5 xl:w-5" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-[360px] h-[560px] xl:w-[340px] xl:h-[540px] shadow-2xl z-50 flex flex-col animate-in slide-in-from-bottom-5">
          <CardHeader className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-lg">AI Health Assistant</CardTitle>
                  <p className="text-xs text-primary-foreground/80">Multi-modal assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {lastBotMessage && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => speakMessage(lastBotMessage)}
                    className="text-primary-foreground hover:bg-white/20"
                    aria-label="Read last AI response aloud"
                  >
                    {speakingMessageId === lastBotMessage.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-primary-foreground hover:bg-white/20"
                  aria-label="Close AI assistant"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
            <ScrollArea className="flex-1 p-4" role="log" aria-live="polite">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'bot' && (
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Bot className="h-5 w-5 text-primary" />
                      </div>
                    )}

                    <div
                      className={`max-w-[78%] rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <p className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                        {message.sender === 'bot' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-5 w-5 text-foreground/60 hover:text-foreground"
                            onClick={() => speakMessage(message)}
                            aria-label="Read this response aloud"
                          >
                            {speakingMessageId === message.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    {message.sender === 'user' && (
                      <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <UserIcon className="h-5 w-5 text-secondary" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-2 justify-start">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-primary/70 animate-pulse" />
                        <div className="h-2 w-2 bg-primary/50 rounded-full animate-bounce" />
                        <div
                          className="h-2 w-2 bg-primary/50 rounded-full animate-bounce"
                          style={{ animationDelay: '150ms' }}
                        />
                        <div
                          className="h-2 w-2 bg-primary/50 rounded-full animate-bounce"
                          style={{ animationDelay: '300ms' }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t space-y-3">
              {errorMessage && (
                <p className="text-xs text-destructive rounded-md bg-destructive/10 px-2 py-1.5">
                  {errorMessage}
                </p>
              )}

              <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as InputTab)}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-4 h-10">
                  <TabsTrigger value="text" aria-label="Text input tab">
                    <MenuSquare className="h-4 w-4" />
                    Text
                  </TabsTrigger>
                  <TabsTrigger value="image" aria-label="Image upload tab">
                    <ImagePlus className="h-4 w-4" />
                    Image
                  </TabsTrigger>
                  <TabsTrigger value="pdf" aria-label="PDF upload tab">
                    <FileText className="h-4 w-4" />
                    PDF
                  </TabsTrigger>
                  <TabsTrigger value="voice" aria-label="Voice input tab">
                    <Mic className="h-4 w-4" />
                    Voice
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="mt-2 data-[state=active]:animate-in data-[state=active]:fade-in-0">
                  <div className="flex gap-2">
                    <Input
                      value={inputMessage}
                      onChange={(event) => setInputMessage(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' && !event.shiftKey) {
                          event.preventDefault();
                          void handleSendTextMessage();
                        }
                      }}
                      placeholder="Type your message..."
                      className="flex-1"
                      aria-label="Chat text input"
                      disabled={isTyping}
                    />
                    <Button
                      onClick={() => void handleSendTextMessage()}
                      size="icon"
                      disabled={isTyping || inputMessage.trim() === ''}
                      className="bg-primary hover:bg-primary/90"
                      aria-label="Send text message"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="image" className="space-y-2 mt-2 data-[state=active]:animate-in data-[state=active]:fade-in-0">
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsImageDragging(true);
                    }}
                    onDragLeave={(event) => {
                      event.preventDefault();
                      setIsImageDragging(false);
                    }}
                    onDrop={handleImageDrop}
                    className={`rounded-lg border-2 border-dashed p-3 text-center transition-colors ${
                      isImageDragging ? 'border-primary bg-primary/10' : 'border-border'
                    }`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        imageInputRef.current?.click();
                      }
                    }}
                    aria-label="Drop image here or choose image file"
                  >
                    {imagePreviewUrl ? (
                      <div className="space-y-2">
                        <img
                          src={imagePreviewUrl}
                          alt="Selected upload preview"
                          className="h-28 w-full object-cover rounded-md border"
                        />
                        <p className="text-xs text-muted-foreground truncate">{imageFile?.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <UploadCloud className="h-5 w-5 mx-auto text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">
                          Drag image here or click to upload (JPG, PNG, WebP)
                        </p>
                      </div>
                    )}
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) applyImageFile(file);
                      }}
                    />
                  </div>

                  {imageProgress > 0 && imageProgress < 100 && (
                    <Progress value={imageProgress} className="h-1.5" aria-label="Image upload progress" />
                  )}

                  <Input
                    value={imageQuestion}
                    onChange={(event) => setImageQuestion(event.target.value)}
                    placeholder="Ask about this image..."
                    aria-label="Question about uploaded image"
                    disabled={isTyping}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault();
                        void handleSendImageMessage();
                      }
                    }}
                  />

                  <Button
                    className="w-full"
                    onClick={() => void handleSendImageMessage()}
                    disabled={!imageFile || isTyping}
                    aria-label="Analyze uploaded image"
                  >
                    {isTyping ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImagePlus className="mr-2 h-4 w-4" />}
                    Analyze Image
                  </Button>
                </TabsContent>

                <TabsContent value="pdf" className="space-y-2 mt-2 data-[state=active]:animate-in data-[state=active]:fade-in-0">
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsPdfDragging(true);
                    }}
                    onDragLeave={(event) => {
                      event.preventDefault();
                      setIsPdfDragging(false);
                    }}
                    onDrop={handlePdfDrop}
                    className={`rounded-lg border-2 border-dashed p-3 text-center transition-colors ${
                      isPdfDragging ? 'border-primary bg-primary/10' : 'border-border'
                    }`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        pdfInputRef.current?.click();
                      }
                    }}
                    aria-label="Drop PDF here or choose PDF file"
                  >
                    {pdfFile ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-1 text-primary">
                          <CheckCircle2 className="h-4 w-4" />
                          <span className="text-xs font-medium">PDF Ready</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{pdfFile.name}</p>
                        <p className="text-[11px] text-muted-foreground">{formatBytes(pdfFile.size)}</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <UploadCloud className="h-5 w-5 mx-auto text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Drag PDF here or click to upload</p>
                      </div>
                    )}
                    <input
                      ref={pdfInputRef}
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) applyPdfFile(file);
                      }}
                    />
                  </div>

                  {pdfProgress > 0 && pdfProgress < 100 && (
                    <Progress value={pdfProgress} className="h-1.5" aria-label="PDF processing progress" />
                  )}

                  <div className="grid grid-cols-2 gap-1">
                    <Button variant={pdfAction === 'summarize' ? 'default' : 'outline'} size="sm" onClick={() => setPdfAction('summarize')}>
                      Summarize
                    </Button>
                    <Button variant={pdfAction === 'key_points' ? 'default' : 'outline'} size="sm" onClick={() => setPdfAction('key_points')}>
                      Key Points
                    </Button>
                    <Button variant={pdfAction === 'ask_question' ? 'default' : 'outline'} size="sm" onClick={() => setPdfAction('ask_question')}>
                      Ask Question
                    </Button>
                    <Button variant={pdfAction === 'translate' ? 'default' : 'outline'} size="sm" onClick={() => setPdfAction('translate')}>
                      Translate
                    </Button>
                  </div>

                  {(pdfAction === 'ask_question' || pdfAction === 'translate') && (
                    <Input
                      value={pdfQuestion}
                      onChange={(event) => setPdfQuestion(event.target.value)}
                      placeholder={
                        pdfAction === 'ask_question'
                          ? 'What do you want to ask from this PDF?'
                          : 'Optional: translation focus'
                      }
                      aria-label="PDF question"
                      disabled={isTyping}
                    />
                  )}

                  {pdfAction === 'translate' && (
                    <Input
                      value={pdfLanguage}
                      onChange={(event) => setPdfLanguage(event.target.value)}
                      placeholder="Target language (e.g. English, Hindi, Spanish)"
                      aria-label="Target translation language"
                      disabled={isTyping}
                    />
                  )}

                  <Button
                    className="w-full"
                    onClick={() => void handleSendPdfMessage()}
                    disabled={!pdfFile || isTyping}
                    aria-label="Process uploaded PDF"
                  >
                    {isTyping ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
                    Process PDF
                  </Button>
                </TabsContent>

                <TabsContent value="voice" className="space-y-2 mt-2 data-[state=active]:animate-in data-[state=active]:fade-in-0">
                  <Button
                    className={`w-full ${isRecording ? 'bg-destructive hover:bg-destructive/90' : ''}`}
                    onClick={() => {
                      if (isRecording) stopRecording();
                      else void startRecording();
                    }}
                    disabled={!canRecord || isTranscribing || isTyping}
                    aria-label={isRecording ? 'Stop recording' : 'Start recording'}
                  >
                    {isRecording ? (
                      <>
                        <Square className="mr-2 h-4 w-4" />
                        Stop Recording
                      </>
                    ) : (
                      <>
                        <Mic className="mr-2 h-4 w-4" />
                        {canRecord ? 'Start Recording' : 'Recording Not Supported'}
                      </>
                    )}
                  </Button>

                  {(isRecording || isTranscribing) && (
                    <div className="space-y-1">
                      <Progress
                        value={isRecording ? undefined : voiceProgress}
                        className="h-1.5"
                        aria-label="Voice processing progress"
                      />
                      <p className="text-[11px] text-muted-foreground text-center">
                        {isRecording ? 'Recording in progress...' : 'Transcribing speech to text...'}
                      </p>
                    </div>
                  )}

                  <Textarea
                    value={voiceTranscript}
                    onChange={(event) => setVoiceTranscript(event.target.value)}
                    placeholder="Your transcribed speech will appear here. You can edit before sending."
                    className="min-h-[84px]"
                    aria-label="Editable voice transcript"
                    disabled={isTranscribing || isTyping}
                  />

                  <Button
                    className="w-full"
                    onClick={() => void handleSendVoiceMessage()}
                    disabled={voiceTranscript.trim() === '' || isTyping || isTranscribing}
                    aria-label="Send voice transcript"
                  >
                    {isTyping ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Send Voice Query
                  </Button>
                </TabsContent>
              </Tabs>

              <p className="text-xs text-muted-foreground text-center">
                AI responses are informational and not a substitute for medical advice
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
