import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import AudioUploader from '@/components/AudioUploader';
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
            Upload your meeting recordings to find and correct speaking mistakes
          </p>
        </div>

        {/* Audio Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Your Meeting Audio
            </CardTitle>
            <p className="text-sm text-gray-600">
              Upload meeting recordings or conversations to analyze your speech and find mistakes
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

        {/* Transcript Analysis Results */}
        {analysisResults && (
          <TranscriptAnalyzer transcript={transcript} analysisResults={analysisResults} />
        )}
      </div>
    </div>
  );
};

export default Index;