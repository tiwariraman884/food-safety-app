export type ChatRole = 'user' | 'assistant';

export interface ChatHistoryItem {
  role: ChatRole;
  content: string;
}

export type PdfAction = 'summarize' | 'key_points' | 'ask_question' | 'translate';

interface ApiMessageResponse {
  response: string;
}

interface ApiTranscriptResponse {
  transcript: string;
}

type UploadProgressCallback = (progress: number) => void;

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || '';

function buildApiUrl(path: string): string {
  if (!API_BASE_URL) {
    return path;
  }

  return `${API_BASE_URL.replace(/\/$/, '')}${path}`;
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (payload && typeof payload === 'object') {
    const maybeMessage = (payload as { message?: unknown }).message;
    if (typeof maybeMessage === 'string' && maybeMessage.trim()) {
      return maybeMessage;
    }
    if (Array.isArray(maybeMessage) && maybeMessage.length > 0) {
      return String(maybeMessage[0]);
    }
  }
  return fallback;
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(buildApiUrl(path), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(extractErrorMessage(payload, 'Request failed.'));
  }

  return payload as T;
}

function postFormData<T>(
  path: string,
  formData: FormData,
  onProgress?: UploadProgressCallback,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', buildApiUrl(path), true);

    request.upload.onprogress = (event) => {
      if (onProgress && event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        onProgress(progress);
      }
    };

    request.onerror = () => {
      reject(new Error('Network error while uploading.'));
    };

    request.onload = () => {
      const text = request.responseText || '';
      let payload: unknown = null;

      try {
        payload = text ? JSON.parse(text) : null;
      } catch {
        payload = null;
      }

      if (request.status >= 200 && request.status < 300) {
        if (onProgress) onProgress(100);
        resolve((payload || {}) as T);
        return;
      }

      reject(new Error(extractErrorMessage(payload, 'Request failed.')));
    };

    request.send(formData);
  });
}


export async function sendTextMessage(
  message: string,
  history: ChatHistoryItem[],
  sessionId?: string,
): Promise<string> {
  const payload = await postJson<ApiMessageResponse>('/api/v1/ai/chat', {
    message,
    history,
    sessionId,
  });

  return payload.response;
}

export async function sendImageMessage(
  file: File,
  question: string,
  history: ChatHistoryItem[],
  sessionId?: string,
  onProgress?: UploadProgressCallback,
): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('question', question);
  formData.append('history', JSON.stringify(history));
  if (sessionId) {
    formData.append('sessionId', sessionId);
  }

  const payload = await postFormData<ApiMessageResponse>('/api/v1/ai/image', formData, onProgress);
  return payload.response;
}

export async function sendPdfMessage(
  file: File,
  action: PdfAction,
  question: string,
  targetLanguage: string,
  history: ChatHistoryItem[],
  sessionId?: string,
  onProgress?: UploadProgressCallback,
): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('action', action);
  if (question) {
    formData.append('question', question);
  }
  if (targetLanguage) {
    formData.append('targetLanguage', targetLanguage);
  }
  formData.append('history', JSON.stringify(history));
  if (sessionId) {
    formData.append('sessionId', sessionId);
  }

  const payload = await postFormData<ApiMessageResponse>('/api/v1/ai/pdf', formData, onProgress);
  return payload.response;
}

export async function transcribeVoiceInput(
  file: File,
  onProgress?: UploadProgressCallback,
): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const payload = await postFormData<ApiTranscriptResponse>(
    '/api/v1/ai/transcribe',
    formData,
    onProgress,
  );
  return payload.transcript;
}
