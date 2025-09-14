import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import AudioUploader from '@/components/AudioUploader';
import TranscriptAnalyzer from '@/components/TranscriptAnalyzer';
import { showSuccess, showError } from '@/utils/toast';

const Index = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [transcript, setTranscript] = useState<string>('');

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    const fileType = file.type.startsWith('video/') ? 'Video' : 'Audio';
    showSuccess(`${fileType} file uploaded successfully!`);
  };

  const analyzeMedia = async () => {
    if (!uploadedFile) {
      showError('Please upload a file first');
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
      showSuccess('Media analysis completed!');
    }, 3000);
  };

  const isVideoFile = uploadedFile?.type.startsWith('video/');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MyEnglishTutor</h1>
          <p className="text-lg text-gray-600">AI-Powered English Speaking Coach</p>
          <p className="text-sm text-gray-500 mt-2">
            Upload your meeting recordings (audio or video) to find and correct speaking mistakes
          </p>
        </div>

        {/* File Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Your Meeting Recording
            </CardTitle>
            <p className="text-sm text-gray-600">
              Upload meeting recordings or conversations (audio or video files) to analyze your speech and find mistakes
            </p>
          </CardHeader>
          <CardContent>
            <AudioUploader onAudioUpload={handleFileUpload} />
            
            {mediaUrl && (
              <div className="mt-4 space-y-4">
                {isVideoFile ? (
                  <video controls className="w-full max-h-96 rounded-lg">
                    <source src={mediaUrl} type={uploadedFile?.type} />
                    Your browser does not support the video element.
                  </video>
                ) : (
                  <audio controls className="w-full">
                    <source src={mediaUrl} type={uploadedFile?.type} />
                    Your browser does not support the audio element.
                  </audio>
                )}
                
                <Button 
                  onClick={analyzeMedia} 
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