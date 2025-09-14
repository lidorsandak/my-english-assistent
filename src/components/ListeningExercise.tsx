import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, RotateCcw, Volume2, CheckCircle, XCircle } from 'lucide-react';

const ListeningExercise = () => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const exercises = [
    {
      id: 1,
      title: "Business Meeting",
      audioUrl: "/audio/business-meeting.mp3", // This would be a real audio file
      transcript: "Good morning everyone. Today we'll be discussing the quarterly sales report and our projections for next quarter.",
      question: "What is the main topic of the meeting?",
      options: [
        "Annual budget review",
        "Quarterly sales report",
        "New product launch",
        "Staff training program"
      ],
      correctAnswer: "Quarterly sales report",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "Weather Forecast",
      audioUrl: "/audio/weather.mp3",
      transcript: "Tomorrow will be partly cloudy with a high of 75 degrees. There's a 30% chance of rain in the afternoon.",
      question: "What's the weather forecast for tomorrow afternoon?",
      options: [
        "Sunny and hot",
        "Heavy rain expected",
        "30% chance of rain",
        "Snow and cold"
      ],
      correctAnswer: "30% chance of rain",
      difficulty: "Beginner"
    },
    {
      id: 3,
      title: "Restaurant Conversation",
      audioUrl: "/audio/restaurant.mp3",
      transcript: "I'd like to make a reservation for two people at 7 PM this Friday. Do you have any tables available?",
      question: "What is the person trying to do?",
      options: [
        "Order food for delivery",
        "Make a restaurant reservation",
        "Cancel an existing booking",
        "Ask about the menu"
      ],
      correctAnswer: "Make a restaurant reservation",
      difficulty: "Beginner"
    }
  ];

  const currentEx = exercises[currentExercise];

  const playAudio = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control actual audio playback
    setTimeout(() => setIsPlaying(false), 3000); // Simulate audio duration
  };

  const checkAnswer = () => {
    if (selectedAnswer === currentEx.correctAnswer) {
      setScore(prev => prev + 1);
    }
    setShowResult(true);
  };

  const nextExercise = () => {
    setCurrentExercise(prev => (prev + 1) % exercises.length);
    setSelectedAnswer('');
    setShowResult(false);
  };

  const resetExercise = () => {
    setSelectedAnswer('');
    setShowResult(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress and Score */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Listening Exercise Progress</span>
            <span className="text-sm text-gray-600">Score: {score}/{exercises.length}</span>
          </div>
          <Progress value={(currentExercise / exercises.length) * 100} className="w-full" />
        </CardContent>
      </Card>

      {/* Main Exercise */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>{currentEx.title}</CardTitle>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(currentEx.difficulty)}`}>
              {currentEx.difficulty}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Audio Player */}
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="mb-4">
                <Volume2 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Listen to the audio clip</p>
              </div>
              
              <div className="flex justify-center space-x-4">
                <Button onClick={playAudio} variant={isPlaying ? "secondary" : "default"}>
                  {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isPlaying ? 'Playing...' : 'Play Audio'}
                </Button>
                
                <Button onClick={resetExercise} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>

              {isPlaying && (
                <div className="mt-4">
                  <div className="flex justify-center items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Question */}
            <div>
              <h3 className="text-lg font-medium mb-4">{currentEx.question}</h3>
              
              {!showResult ? (
                <div className="space-y-4">
                  <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                    {currentEx.options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                  
                  <Button 
                    onClick={checkAnswer} 
                    disabled={!selectedAnswer}
                    className="w-full"
                  >
                    Check Answer
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg flex items-center space-x-3 ${
                    selectedAnswer === currentEx.correctAnswer
                      ? 'bg-green-50 text-green-800'
                      : 'bg-red-50 text-red-800'
                  }`}>
                    {selectedAnswer === currentEx.correctAnswer ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <XCircle className="w-6 h-6" />
                    )}
                    <div>
                      <p className="font-medium">
                        {selectedAnswer === currentEx.correctAnswer
                          ? 'Correct!'
                          : `Incorrect. The correct answer is: ${currentEx.correctAnswer}`
                        }
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Transcript:</h4>
                    <p className="text-blue-700 italic">"{currentEx.transcript}"</p>
                  </div>

                  <Button onClick={nextExercise} className="w-full">
                    Next Exercise
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ListeningExercise;