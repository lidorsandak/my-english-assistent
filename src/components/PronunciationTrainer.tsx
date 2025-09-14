import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Mic, Play, RotateCcw, Volume2 } from 'lucide-react';

interface PronunciationTrainerProps {
  analysisResults?: {
    score: number;
    issues: string[];
    strengths: string[];
  };
}

const PronunciationTrainer: React.FC<PronunciationTrainerProps> = ({ analysisResults }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);

  const exercises = [
    {
      word: "think",
      phonetic: "/θɪŋk/",
      tip: "Place your tongue between your teeth for the 'th' sound",
      difficulty: "Hard"
    },
    {
      word: "really",
      phonetic: "/ˈriːəli/",
      tip: "Curl your tongue back for the 'r' sound, don't touch the roof of your mouth",
      difficulty: "Medium"
    },
    {
      word: "world",
      phonetic: "/wɜːrld/",
      tip: "Round your lips for 'w', then curl tongue for 'r'",
      difficulty: "Hard"
    },
    {
      word: "comfortable",
      phonetic: "/ˈkʌmftəbəl/",
      tip: "Break it down: COM-for-ta-ble, stress on first syllable",
      difficulty: "Medium"
    }
  ];

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const nextExercise = () => {
    setCurrentExercise((prev) => (prev + 1) % exercises.length);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Analysis Results */}
      {analysisResults && (
        <Card>
          <CardHeader>
            <CardTitle>Your Pronunciation Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">Overall Score</span>
                <span className="text-2xl font-bold text-blue-600">
                  {analysisResults.score}/100
                </span>
              </div>
              
              <Progress value={analysisResults.score} className="w-full" />
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-medium text-red-800 mb-2">Areas to Improve</h4>
                  <ul className="space-y-1">
                    {analysisResults.issues.map((issue, index) => (
                      <li key={index} className="text-sm text-red-700">• {issue}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Your Strengths</h4>
                  <ul className="space-y-1">
                    {analysisResults.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-green-700">• {strength}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Practice Exercise */}
      <Card>
        <CardHeader>
          <CardTitle>Pronunciation Practice</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <h3 className="text-3xl font-bold text-gray-900">
                  {exercises[currentExercise].word}
                </h3>
                <Badge className={getDifficultyColor(exercises[currentExercise].difficulty)}>
                  {exercises[currentExercise].difficulty}
                </Badge>
              </div>
              
              <p className="text-lg text-gray-600 mb-2">
                {exercises[currentExercise].phonetic}
              </p>
              
              <Button variant="outline" size="sm" className="mb-4">
                <Volume2 className="w-4 h-4 mr-2" />
                Listen to pronunciation
              </Button>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">💡 Tip</h4>
              <p className="text-blue-700">{exercises[currentExercise].tip}</p>
            </div>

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
                <RotateCcw className="w-5 h-5 mr-2" />
                Next Word
              </Button>
            </div>

            {isRecording && (
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Recording...</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PronunciationTrainer;