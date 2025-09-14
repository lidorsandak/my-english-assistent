import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Mic, Play, Clock, TrendingUp, AlertCircle } from 'lucide-react';

interface FluentyTrainerProps {
  analysisResults?: {
    score: number;
    pauseCount: number;
    fillerWords: string[];
    wordsPerMinute: number;
  };
}

const FluentyTrainer: React.FC<FluentyTrainerProps> = ({ analysisResults }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [recordingTime, setRecordingTime] = useState(0);

  const fluencyExercises = [
    {
      type: "Read Aloud",
      title: "News Article Reading",
      content: "Technology companies are increasingly focusing on artificial intelligence and machine learning to improve their products and services. This trend is expected to continue as businesses recognize the potential benefits of automation and data-driven decision making.",
      target: "Read this passage smoothly in 30-40 seconds",
      difficulty: "Intermediate"
    },
    {
      type: "Spontaneous Speech",
      title: "Describe Your Day",
      content: "Describe what you did today from morning until now. Include details about your activities, feelings, and any interesting events.",
      target: "Speak for 60 seconds without long pauses",
      difficulty: "Beginner"
    },
    {
      type: "Storytelling",
      title: "Tell a Story",
      content: "Tell a story about a memorable vacation or trip you took. Include details about where you went, what you did, and why it was memorable.",
      target: "Speak for 90 seconds with natural flow",
      difficulty: "Advanced"
    },
    {
      type: "Opinion Expression",
      title: "Technology in Education",
      content: "What is your opinion about using technology in education? Discuss the advantages and disadvantages of digital learning tools.",
      target: "Express your views clearly for 2 minutes",
      difficulty: "Advanced"
    }
  ];

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start timer
      const timer = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
      // Stop timer when recording stops
      setTimeout(() => {
        clearInterval(timer);
        setIsRecording(false);
        setRecordingTime(0);
      }, 10000); // Auto-stop after 10 seconds for demo
    } else {
      setRecordingTime(0);
    }
  };

  const nextExercise = () => {
    setCurrentExercise(prev => (prev + 1) % fluencyExercises.length);
    setRecordingTime(0);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const exercise = fluencyExercises[currentExercise];

  return (
    <div className="space-y-6">
      {/* Analysis Results */}
      {analysisResults && (
        <Card>
          <CardHeader>
            <CardTitle>Your Fluency Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {analysisResults.score}/100
                </div>
                <p className="text-sm text-blue-800">Fluency Score</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  {analysisResults.wordsPerMinute}
                </div>
                <p className="text-sm text-green-800">Words/Minute</p>
              </div>
              
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600 mb-1">
                  {analysisResults.pauseCount}
                </div>
                <p className="text-sm text-yellow-800">Long Pauses</p>
              </div>
              
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600 mb-1">
                  {analysisResults.fillerWords.length}
                </div>
                <p className="text-sm text-red-800">Filler Words</p>
              </div>
            </div>

            <Progress value={analysisResults.score} className="w-full mb-4" />

            {analysisResults.fillerWords.length > 0 && (
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-orange-800 mb-2">Filler Words Detected:</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResults.fillerWords.map((word, index) => (
                        <Badge key={index} variant="outline" className="text-orange-700">
                          {word}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-orange-700 mt-2">
                      Try to reduce these filler words for more fluent speech.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Fluency Exercise */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>{exercise.title}</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge className={getDifficultyColor(exercise.difficulty)}>
                {exercise.difficulty}
              </Badge>
              <Badge variant="outline">{exercise.type}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Exercise Content */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-800 leading-relaxed">{exercise.content}</p>
            </div>

            {/* Target */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 mb-1">Goal:</h4>
                  <p className="text-blue-700">{exercise.target}</p>
                </div>
              </div>
            </div>

            {/* Recording Controls */}
            <div className="text-center space-y-4">
              {recordingTime > 0 && (
                <div className="flex items-center justify-center space-x-2 text-lg font-mono">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <span>{formatTime(recordingTime)}</span>
                </div>
              )}

              <div className="flex justify-center space-x-4">
                <Button
                  onClick={toggleRecording}
                  variant={isRecording ? "destructive" : "default"}
                  size="lg"
                  className="px-8"
                >
                  <Mic className="w-5 h-5 mr-2" />
                  {isRecording ? 'Stop Recording' : 'Start Recording'}
                </Button>
                
                <Button onClick={nextExercise} variant="outline" size="lg">
                  Next Exercise
                </Button>
              </div>

              {isRecording && (
                <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Recording in progress...</span>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">💡 Fluency Tips:</h4>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Speak at a steady pace, not too fast or slow</li>
                <li>• Use natural pauses between ideas, not in the middle of phrases</li>
                <li>• Avoid filler words like "um", "uh", "like"</li>
                <li>• Practice linking words together smoothly</li>
                <li>• Focus on expressing complete thoughts</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FluentyTrainer;