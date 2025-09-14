import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Mic, Play, Pause, RotateCcw, FileText } from 'lucide-react';
import AudioUploader from '@/components/AudioUploader';
import PronunciationTrainer from '@/components/PronunciationTrainer';
import VocabularyBuilder from '@/components/VocabularyBuilder';
import ListeningExercise from '@/components/ListeningExercise';
import FluentyTrainer from '@/components/FluentyTrainer';
import TranscriptAnalyzer from '@/components/TranscriptAnalyzer';
import { showSuccess, showError } from '@/utils/toast';

const Index = () => {
  const [uploadedAudio, setUploadedAudio] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [transcript, setTranscript] = useState<string>('');

  const handleAudioUpload = (file: File) => {
    setUploadedAudio(file);
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    showSuccess('Audio file uploaded successfully!');
  };

  const analyzeAudio = async () => {
    if (!uploadedAudio) {
      showError('Please upload an audio file first');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockResults = {
        pronunciation: {
          score: 78,
          issues: ['th sound in "think"', 'r sound in "really"'],
          strengths: ['clear vowels', 'good rhythm']
        },
        vocabulary: {
          level: 'Intermediate',
          suggestions: ['sophisticated', 'elaborate', 'comprehensive'],
          usedWords: 45
        },
        fluency: {
          score: 82,
          pauseCount: 12,
          fillerWords: ['um', 'uh', 'like'],
          wordsPerMinute: 145
        },
        intonation: {
          score: 75,
          feedback: 'Good stress patterns, work on question intonation'
        },
        transcript: "Sample transcript would appear here..."
      };
      
      setAnalysisResults(mockResults);
      setTranscript(mockResults.transcript);
      setIsAnalyzing(false);
      showSuccess('Audio analysis completed!');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MyEnglishTutor</h1>
          <p className="text-lg text-gray-600">AI-Powered English Speaking Coach</p>
          <p className="text-sm text-gray-500 mt-2">
            Upload your meeting recordings or conversations for detailed speech analysis
          </p>
        </div>

        {/* Audio Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Your Audio Recording
            </CardTitle>
            <p className="text-sm text-gray-600">
              Upload meeting recordings, conversations, or practice sessions for detailed analysis
            </p>
          </CardHeader>
          <CardContent>
            <AudioUploader onAudioUpload={handleAudioUpload} />
            
            {audioUrl && (
              <div className="mt-4 space-y-4">
                <audio controls className="w-full">
                  <source src={audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                
                <Button 
                  onClick={analyzeAudio} 
                  disabled={isAnalyzing}
                  className="w-full"
                >
                  {isAnalyzing ? 'Analyzing Speech & Creating Transcript...' : 'Analyze My Speech'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Training Modules */}
        <Tabs defaultValue="transcript" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="transcript">Transcript Analysis</TabsTrigger>
            <TabsTrigger value="pronunciation">Pronunciation</TabsTrigger>
            <TabsTrigger value="listening">Listening</TabsTrigger>
            <TabsTrigger value="vocabulary">Vocabulary</TabsTrigger>
            <TabsTrigger value="fluency">Fluency</TabsTrigger>
            <TabsTrigger value="intonation">Stress & Intonation</TabsTrigger>
          </TabsList>

          <TabsContent value="transcript">
            <TranscriptAnalyzer transcript={transcript} analysisResults={analysisResults} />
          </TabsContent>

          <TabsContent value="pronunciation">
            <PronunciationTrainer analysisResults={analysisResults?.pronunciation} />
          </TabsContent>

          <TabsContent value="listening">
            <ListeningExercise />
          </TabsContent>

          <TabsContent value="vocabulary">
            <VocabularyBuilder analysisResults={analysisResults?.vocabulary} />
          </TabsContent>

          <TabsContent value="fluency">
            <FluentyTrainer analysisResults={analysisResults?.fluency} />
          </TabsContent>

          <TabsContent value="intonation">
            <Card>
              <CardHeader>
                <CardTitle>Stress & Intonation Training</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysisResults?.intonation ? (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-medium">Intonation Score</span>
                        <span className="text-2xl font-bold text-blue-600">
                          {analysisResults.intonation.score}/100
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">{analysisResults.intonation.feedback}</p>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Practice Exercises:</h4>
                        <ul className="space-y-2 text-sm">
                          <li>• Practice rising intonation for yes/no questions</li>
                          <li>• Work on falling intonation for statements</li>
                          <li>• Focus on word stress in compound words</li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Upload and analyze your audio to get personalized intonation feedback</p>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">General Tips:</h4>
                        <ul className="space-y-2 text-sm text-left">
                          <li>• Use rising intonation for questions: "Are you coming?"</li>
                          <li>• Use falling intonation for statements: "I'm going home."</li>
                          <li>• Stress important words in sentences</li>
                          <li>• Practice rhythm and timing</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;