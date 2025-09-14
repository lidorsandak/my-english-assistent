import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CheckCircle, XCircle, Lightbulb } from 'lucide-react';

interface VocabularyBuilderProps {
  analysisResults?: {
    level: string;
    suggestions: string[];
    usedWords: number;
  };
}

const VocabularyBuilder: React.FC<VocabularyBuilderProps> = ({ analysisResults }) => {
  const [currentWord, setCurrentWord] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);

  const vocabularyExercises = [
    {
      word: "sophisticated",
      definition: "Having great knowledge or experience; complex and refined",
      example: "She has a very _______ understanding of art.",
      synonyms: ["refined", "complex", "advanced"],
      level: "Advanced"
    },
    {
      word: "elaborate",
      definition: "Involving many carefully arranged parts; detailed and complicated",
      example: "The wedding had an _______ decoration scheme.",
      synonyms: ["detailed", "complex", "intricate"],
      level: "Intermediate"
    },
    {
      word: "comprehensive",
      definition: "Complete and including everything that is necessary",
      example: "The report provides a _______ analysis of the situation.",
      synonyms: ["complete", "thorough", "extensive"],
      level: "Intermediate"
    },
    {
      word: "articulate",
      definition: "Having or showing the ability to speak fluently and coherently",
      example: "She is very _______ when explaining complex topics.",
      synonyms: ["eloquent", "fluent", "clear"],
      level: "Advanced"
    }
  ];

  const checkAnswer = () => {
    setAttempted(prev => prev + 1);
    const correct = userAnswer.toLowerCase().trim() === vocabularyExercises[currentWord].word.toLowerCase();
    if (correct) {
      setScore(prev => prev + 1);
    }
    setShowAnswer(true);
  };

  const nextWord = () => {
    setCurrentWord(prev => (prev + 1) % vocabularyExercises.length);
    setUserAnswer('');
    setShowAnswer(false);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const exercise = vocabularyExercises[currentWord];

  return (
    <div className="space-y-6">
      {/* Analysis Results */}
      {analysisResults && (
        <Card>
          <CardHeader>
            <CardTitle>Your Vocabulary Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {analysisResults.level}
                </div>
                <p className="text-sm text-gray-600">Current Level</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  {analysisResults.usedWords}
                </div>
                <p className="text-sm text-gray-600">Words Used</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  {analysisResults.suggestions.length}
                </div>
                <p className="text-sm text-gray-600">New Suggestions</p>
              </div>
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2">Suggested words to learn:</h4>
              <div className="flex flex-wrap gap-2">
                {analysisResults.suggestions.map((word, index) => (
                  <Badge key={index} variant="outline">{word}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Score Display */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Vocabulary Practice</span>
            </div>
            <div className="text-sm text-gray-600">
              Score: {score}/{attempted}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vocabulary Exercise */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Fill in the Blank</CardTitle>
            <Badge className={getLevelColor(exercise.level)}>
              {exercise.level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-lg text-center font-medium">
                {exercise.example}
              </p>
            </div>

            {!showAnswer ? (
              <div className="space-y-4">
                <Input
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="text-center text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                />
                
                <div className="flex justify-center">
                  <Button onClick={checkAnswer} disabled={!userAnswer.trim()}>
                    Check Answer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg flex items-center space-x-3 ${
                  userAnswer.toLowerCase().trim() === exercise.word.toLowerCase()
                    ? 'bg-green-50 text-green-800'
                    : 'bg-red-50 text-red-800'
                }`}>
                  {userAnswer.toLowerCase().trim() === exercise.word.toLowerCase() ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <XCircle className="w-6 h-6" />
                  )}
                  <div>
                    <p className="font-medium">
                      {userAnswer.toLowerCase().trim() === exercise.word.toLowerCase()
                        ? 'Correct!'
                        : `Incorrect. The answer is: ${exercise.word}`
                      }
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-800 mb-1">Definition:</p>
                      <p className="text-blue-700 mb-3">{exercise.definition}</p>
                      
                      <p className="font-medium text-blue-800 mb-1">Synonyms:</p>
                      <div className="flex flex-wrap gap-1">
                        {exercise.synonyms.map((synonym, index) => (
                          <Badge key={index} variant="outline" className="text-blue-700">
                            {synonym}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button onClick={nextWord}>
                    Next Word
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VocabularyBuilder;