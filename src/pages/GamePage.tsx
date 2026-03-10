import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Gamepad2, Trophy, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { gameQuestions, getRandomQuestions } from '@/data/gameQuestions';

export default function GamePage() {
  const [gameStarted, setGameStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [currentQuestions, setCurrentQuestions] = useState<any[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const difficultySettings = {
    easy: { questions: 10, time: 90 },
    medium: { questions: 20, time: 120 },
    hard: { questions: 30, time: 150 }
  };

  useEffect(() => {
    if (gameStarted && !gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameOver) {
      setGameOver(true);
    }
  }, [gameStarted, timeLeft, gameOver]);

  const startGame = (level: 'easy' | 'medium' | 'hard') => {
    setDifficulty(level);
    const settings = difficultySettings[level];
    setCurrentQuestions(getRandomQuestions(settings.questions));
    setTimeLeft(settings.time);
    setScore(0);
    setCurrentQuestionIndex(0);
    setGameStarted(true);
    setGameOver(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answer: string) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answer);
    setShowExplanation(true);
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 10);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameOver(true);
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  if (!gameStarted) {
    return (
      <div className="container mx-auto px-4 py-8 xl:py-12">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <Gamepad2 className="mx-auto mb-4 h-16 w-16 text-primary" />
            <h1 className="mb-4 text-4xl font-bold xl:text-5xl">Nutri-Match Challenge</h1>
            <p className="text-lg text-muted-foreground">
              Test your nutrition knowledge through interactive gameplay. Match foods with their benefits, identify allergens, and learn about healthy eating!
            </p>
          </div>

          {/* Game Modes */}
          <div className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-center">Choose Your Difficulty</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary" onClick={() => startGame('easy')}>
                <CardHeader>
                  <CardTitle className="text-center">Easy</CardTitle>
                  <CardDescription className="text-center">Perfect for beginners</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                  <p className="text-2xl font-bold text-primary">10 Questions</p>
                  <p className="text-sm text-muted-foreground">90 seconds</p>
                  <Badge className="bg-success">+10 points per correct answer</Badge>
                </CardContent>
              </Card>

              <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary" onClick={() => startGame('medium')}>
                <CardHeader>
                  <CardTitle className="text-center">Medium</CardTitle>
                  <CardDescription className="text-center">Test your knowledge</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                  <p className="text-2xl font-bold text-warning">20 Questions</p>
                  <p className="text-sm text-muted-foreground">120 seconds</p>
                  <Badge className="bg-success">+10 points per correct answer</Badge>
                </CardContent>
              </Card>

              <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary" onClick={() => startGame('hard')}>
                <CardHeader>
                  <CardTitle className="text-center">Hard</CardTitle>
                  <CardDescription className="text-center">For nutrition experts</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                  <p className="text-2xl font-bold text-destructive">30 Questions</p>
                  <p className="text-sm text-muted-foreground">150 seconds</p>
                  <Badge className="bg-success">+10 points per correct answer</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Game Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Game Categories</CardTitle>
              <CardDescription>Questions cover these nutrition topics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                <Badge variant="secondary">Fruits and Vitamins</Badge>
                <Badge variant="secondary">Vegetables and Minerals</Badge>
                <Badge variant="secondary">Protein Sources</Badge>
                <Badge variant="secondary">Healthy vs Unhealthy</Badge>
                <Badge variant="secondary">Food Allergen Identification</Badge>
                <Badge variant="secondary">Foods for Health Conditions</Badge>
                <Badge variant="secondary">Superfoods and Benefits</Badge>
                <Badge variant="secondary">Cultural Foods</Badge>
                <Badge variant="secondary">Glycemic Index</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (gameOver) {
    const maxScore = currentQuestions.length * 10;
    const percentage = (score / maxScore) * 100;
    
    return (
      <div className="container mx-auto px-4 py-8 xl:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <Trophy className="mx-auto mb-4 h-16 w-16 text-warning" />
          <h1 className="mb-4 text-4xl font-bold">Game Over!</h1>
          
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="mb-6">
                <p className="mb-2 text-sm text-muted-foreground">Your Score</p>
                <p className="text-6xl font-bold text-primary">{score}</p>
                <p className="text-muted-foreground">out of {maxScore} points</p>
              </div>
              
              <Progress value={percentage} className="mb-4" />
              
              <Badge className={
                percentage >= 80 ? 'bg-success' :
                percentage >= 60 ? 'bg-warning' :
                'bg-destructive'
              }>
                {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good Job!' : 'Keep Learning!'}
              </Badge>
              
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Correct Answers</p>
                  <p className="text-2xl font-bold text-success">{score / 10}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Accuracy</p>
                  <p className="text-2xl font-bold text-primary">{percentage.toFixed(0)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button onClick={resetGame} size="lg">
              <RotateCcw className="mr-2 h-4 w-4" />
              Play Again
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.location.href = '/resources'}>
              Learn More
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = currentQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Game Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="secondary">
              Question {currentQuestionIndex + 1}/{currentQuestions.length}
            </Badge>
            <Badge className="bg-primary">
              Score: {score}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <span className={`text-lg font-bold ${timeLeft < 20 ? 'text-destructive' : ''}`}>
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progress} className="mb-8" />

        {/* Question Card */}
        <Card className="mb-6">
          <CardHeader>
            <Badge className="mb-2 w-fit">{currentQuestion.category}</Badge>
            <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option: string) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              const showResult = showExplanation;
              
              let buttonClass = '';
              if (showResult) {
                if (isCorrect) {
                  buttonClass = 'border-success bg-success/10 text-success';
                } else if (isSelected && !isCorrect) {
                  buttonClass = 'border-destructive bg-destructive/10 text-destructive';
                }
              } else if (isSelected) {
                buttonClass = 'border-primary bg-primary/10';
              }
              
              return (
                <Button
                  key={option}
                  variant="outline"
                  className={`w-full justify-start text-left h-auto py-4 ${buttonClass}`}
                  onClick={() => handleAnswer(option)}
                  disabled={showExplanation}
                >
                  <span className="flex items-center gap-3">
                    {showResult && isCorrect && <CheckCircle className="h-5 w-5" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5" />}
                    {option}
                  </span>
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Explanation */}
        {showExplanation && (
          <Card className="mb-6 border-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-success" />
                    Correct!
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-destructive" />
                    Incorrect
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentQuestion.explanation}</p>
              <Button onClick={nextQuestion} className="mt-4 w-full">
                {currentQuestionIndex < currentQuestions.length - 1 ? 'Next Question' : 'View Results'}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
