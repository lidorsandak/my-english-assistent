import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { User, Users, AlertCircle, CheckCircle, Lightbulb, Volume2 } from 'lucide-react';

interface TranscriptAnalyzerProps {
  transcript?: string;
  analysisResults?: any;
}

const TranscriptAnalyzer: React.FC<TranscriptAnalyzerProps> = ({ transcript, analysisResults }) => {
  const [selectedMistake, setSelectedMistake] = useState<number | null>(null);

  // Sample transcript data - in real app this would come from audio analysis
  const sampleTranscript = [
    {
      speaker: "Other",
      text: "Good morning everyone. Let's start today's meeting by reviewing the quarterly results.",
      timestamp: "00:00"
    },
    {
      speaker: "Me",
      text: "Thank you for having me. I <mistake id='1' original='goes' correction='went' type='grammar'>goes</mistake> through the numbers yesterday and I <mistake id='2' original='founded' correction='found' type='vocabulary'>founded</mistake> some interesting trends.",
      timestamp: "00:15",
      mistakes: [
        {
          id: 1,
          original: "goes",
          correction: "went",
          type: "grammar",
          explanation: "Use past tense 'went' when talking about yesterday",
          suggestion: "Try to emphasize 'went' for clearer past tense"
        },
        {
          id: 2,
          original: "founded",
          correction: "found",
          type: "vocabulary",
          explanation: "'Founded' means to establish something. 'Found' is the past tense of 'find'",
          suggestion: "Remember: find → found → found (past tense and past participle)"
        }
      ]
    },
    {
      speaker: "Other",
      text: "That's great! What kind of trends did you notice?",
      timestamp: "00:25"
    },
    {
      speaker: "Me",
      text: "Well, the sales <mistake id='3' original='was' correction='were' type='grammar'>was</mistake> increasing in the last quarter, but we need to <mistake id='4' original='do more better' correction='do better' type='grammar'>do more better</mistake> in customer retention.",
      timestamp: "00:30",
      mistakes: [
        {
          id: 3,
          original: "was",
          correction: "were",
          type: "grammar",
          explanation: "'Sales' is plural, so use 'were' instead of 'was'",
          suggestion: "Listen for the 's' sound at the end of 'sales' - it signals plural"
        },
        {
          id: 4,
          original: "do more better",
          correction: "do better",
          type: "grammar",
          explanation: "Don't use 'more' with 'better'. 'Better' is already comparative",
          suggestion: "Alternative: 'perform better' or 'improve our performance'"
        }
      ]
    }
  ];

  const renderTranscriptLine = (line: any, index: number) => {
    const isMe = line.speaker === "Me";
    
    return (
      <div key={index} className={`p-4 rounded-lg ${isMe ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-gray-50'}`}>
        <div className="flex items-start space-x-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isMe ? 'bg-blue-500 text-white' : 'bg-gray-400 text-white'
          }`}>
            {isMe ? <User className="w-4 h-4" /> : <Users className="w-4 h-4" />}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <span className={`font-medium ${isMe ? 'text-blue-700' : 'text-gray-700'}`}>
                {line.speaker}
              </span>
              <span className="text-xs text-gray-500">{line.timestamp}</span>
            </div>
            
            <div className="text-gray-800" dangerouslySetInnerHTML={{ 
              __html: line.text.replace(
                /<mistake id='(\d+)' original='([^']+)' correction='([^']+)' type='([^']+)'>([^<]+)<\/mistake>/g,
                '<span class="bg-red-100 text-red-800 px-1 rounded cursor-pointer hover:bg-red-200" onclick="handleMistakeClick($1)">$5</span>'
              )
            }} />
            
            {line.mistakes && line.mistakes.length > 0 && (
              <div className="mt-3 space-y-2">
                {line.mistakes.map((mistake: any) => (
                  <div key={mistake.id} className="bg-white p-3 rounded border border-red-200">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-medium text-red-700">
                            "{mistake.original}" → "{mistake.correction}"
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {mistake.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{mistake.explanation}</p>
                        <div className="flex items-start space-x-1">
                          <Lightbulb className="w-3 h-3 text-yellow-500 mt-0.5" />
                          <p className="text-xs text-yellow-700">{mistake.suggestion}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const totalMistakes = sampleTranscript.reduce((acc, line) => acc + (line.mistakes?.length || 0), 0);
  const myLines = sampleTranscript.filter(line => line.speaker === "Me").length;

  return (
    <div className="space-y-6">
      {/* Analysis Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span>Speech Analysis Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{myLines}</div>
              <p className="text-sm text-blue-800">Your Contributions</p>
            </div>
            
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{totalMistakes}</div>
              <p className="text-sm text-red-800">Areas to Improve</p>
            </div>
            
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">78%</div>
              <p className="text-sm text-green-800">Accuracy Score</p>
            </div>
            
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">B2</div>
              <p className="text-sm text-purple-800">Estimated Level</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transcript */}
      <Card>
        <CardHeader>
          <CardTitle>Conversation Transcript</CardTitle>
          <p className="text-sm text-gray-600">
            Your speech is highlighted in blue. Click on red text to see corrections.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sampleTranscript.map((line, index) => renderTranscriptLine(line, index))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Focus Areas */}
      <Card>
        <CardHeader>
          <CardTitle>Your Learning Focus Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Grammar Improvements</h4>
              <div className="space-y-2">
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm font-medium text-yellow-800">Subject-Verb Agreement</p>
                  <p className="text-xs text-yellow-700">Practice matching singular/plural subjects with correct verbs</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm font-medium text-yellow-800">Past Tense Forms</p>
                  <p className="text-xs text-yellow-700">Review irregular verb forms (go → went, find → found)</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Vocabulary Expansion</h4>
              <div className="space-y-2">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">Business Terms</p>
                  <p className="text-xs text-blue-700">Learn: "customer retention", "quarterly results", "performance metrics"</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">Alternative Expressions</p>
                  <p className="text-xs text-blue-700">Instead of "do better" try: "improve", "enhance", "optimize"</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Practice Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5" />
            <span>Recommended Practice</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">🎯 Focus This Week</h4>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Practice past tense verbs in daily conversation</li>
                <li>• Record yourself describing yesterday's activities</li>
                <li>• Review subject-verb agreement rules</li>
                <li>• Learn 5 new business vocabulary words</li>
              </ul>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">💡 Quick Tips</h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Slow down when speaking - accuracy over speed</li>
                <li>• Listen to yourself: record and replay your speech</li>
                <li>• Practice one grammar rule at a time</li>
                <li>• Use new vocabulary in context, not isolation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TranscriptAnalyzer;