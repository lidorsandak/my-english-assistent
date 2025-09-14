import React, { useCallback, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileAudio, FileVideo, X } from 'lucide-react';
import { showError } from '@/utils/toast';

interface AudioUploaderProps {
  onAudioUpload: (file: File) => void;
}

const AudioUploader: React.FC<AudioUploaderProps> = ({ onAudioUpload }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const validateFile = (file: File): boolean => {
    const validAudioTypes = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/m4a', 'audio/ogg'];
    const validVideoTypes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'];
    const allValidTypes = [...validAudioTypes, ...validVideoTypes];
    const maxSize = 100 * 1024 * 1024; // 100MB for video files

    if (!allValidTypes.includes(file.type)) {
      showError('Please upload a valid audio file (MP3, WAV, M4A, OGG) or video file (MP4, MOV, AVI)');
      return false;
    }

    if (file.size > maxSize) {
      showError('File size must be less than 100MB');
      return false;
    }

    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const mediaFile = files.find(file => 
      file.type.startsWith('audio/') || file.type.startsWith('video/')
    );

    if (mediaFile && validateFile(mediaFile)) {
      setUploadedFile(mediaFile);
      onAudioUpload(mediaFile);
    }
  }, [onAudioUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) {
      setUploadedFile(file);
      onAudioUpload(file);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isVideoFile = (file: File): boolean => {
    return file.type.startsWith('video/');
  };

  return (
    <div className="space-y-4">
      {!uploadedFile ? (
        <Card
          className={`border-2 border-dashed transition-colors cursor-pointer ${
            isDragOver
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <CardContent className="p-8 text-center">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload your audio or video file
            </h3>
            <p className="text-gray-500 mb-4">
              Drag and drop your meeting recording here, or click to browse
            </p>
            <p className="text-sm text-gray-400 mb-4">
              Supports MP3, WAV, M4A, OGG, MP4, MOV, AVI (max 100MB)
            </p>
            
            <input
              type="file"
              accept="audio/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
              id="media-upload"
            />
            <label htmlFor="media-upload">
              <Button asChild>
                <span>Choose File</span>
              </Button>
            </label>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {isVideoFile(uploadedFile) ? (
                  <FileVideo className="w-8 h-8 text-green-600" />
                ) : (
                  <FileAudio className="w-8 h-8 text-green-600" />
                )}
                <div>
                  <p className="font-medium text-green-900">{uploadedFile.name}</p>
                  <p className="text-sm text-green-600">
                    {formatFileSize(uploadedFile.size)} • {isVideoFile(uploadedFile) ? 'Video' : 'Audio'} file
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={removeFile}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AudioUploader;