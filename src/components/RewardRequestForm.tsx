import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import CTADropdown from './CTADropdown';

const RewardRequestForm = () => {
  const [formData, setFormData] = useState({
    instanceName: '',
    creator: 'lidor.sandak@playstudios-il.com',
    expiresAt: '05/09/2025, 12:43:24',
    creativeId: 'asd',
    message: 'Tweaked',
    segmentation: 'all',
    viewTime: 'dd/mm/yyyy, --:--',
    braveCampaignId: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCTAChange = (cta: string, includeReward: boolean, additionalFields: any) => {
    console.log('CTA changed:', { cta, includeReward, additionalFields });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header with progress steps */}
      <div className="bg-gray-800 p-6 border-b border-gray-700">
        <h1 className="text-xl font-semibold mb-6">New Reward Request (re-using Run ID: 853)</h1>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between max-w-4xl">
          {[
            { step: 1, label: 'Parameters', active: true },
            { step: 2, label: 'Self Test', active: false },
            { step: 3, label: 'Define Population', active: false },
            { step: 4, label: 'Dry-run', active: false },
            { step: 5, label: 'Schedule', active: false },
            { step: 6, label: 'Submit', active: false }
          ].map((item, index) => (
            <div key={item.step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                item.active ? 'bg-blue-600 text-white' : 'bg-gray-600 text-gray-300'
              }`}>
                {item.step}
              </div>
              <span className={`ml-2 text-sm ${item.active ? 'text-white' : 'text-gray-400'}`}>
                {item.label}
              </span>
              {index < 5 && <div className="w-12 h-px bg-gray-600 mx-4" />}
            </div>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <div className="p-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Add Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* First Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="instanceName" className="text-sm font-medium text-gray-300">
                  Instance Name *
                </Label>
                <Input
                  id="instanceName"
                  value={formData.instanceName}
                  onChange={(e) => handleInputChange('instanceName', e.target.value)}
                  placeholder="Instance Name"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="creator" className="text-sm font-medium text-gray-300">
                  Creator *
                </Label>
                <Input
                  id="creator"
                  value={formData.creator}
                  onChange={(e) => handleInputChange('creator', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiresAt" className="text-sm font-medium text-gray-300">
                  Expires at (UTC)
                </Label>
                <Input
                  id="expiresAt"
                  value={formData.expiresAt}
                  onChange={(e) => handleInputChange('expiresAt', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="creativeId" className="text-sm font-medium text-gray-300">
                  Creative ID *
                </Label>
                <Input
                  id="creativeId"
                  value={formData.creativeId}
                  onChange={(e) => handleInputChange('creativeId', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-gray-300">
                  Message *
                </Label>
                <Input
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>

            {/* Segmentation */}
            <div className="space-y-2">
              <Label htmlFor="segmentation" className="text-sm font-medium text-gray-300">
                Segmentation *
              </Label>
              <Select value={formData.segmentation} onValueChange={(value) => handleInputChange('segmentation', value)}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  <SelectItem value="all" className="text-white hover:bg-gray-600">all</SelectItem>
                  <SelectItem value="premium" className="text-white hover:bg-gray-600">premium</SelectItem>
                  <SelectItem value="new_users" className="text-white hover:bg-gray-600">new_users</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-400">Segmentation groups: none</p>
            </div>

            {/* CTA Dropdown Section */}
            <CTADropdown onCTAChange={handleCTAChange} />

            {/* Bottom Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="viewTime" className="text-sm font-medium text-gray-300">
                  View Time (UTC): *
                </Label>
                <Input
                  id="viewTime"
                  value={formData.viewTime}
                  onChange={(e) => handleInputChange('viewTime', e.target.value)}
                  placeholder="dd/mm/yyyy, --:--"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="braveCampaignId" className="text-sm font-medium text-gray-300">
                  Braze Campaign ID
                </Label>
                <Input
                  id="braveCampaignId"
                  value={formData.braveCampaignId}
                  onChange={(e) => handleInputChange('braveCampaignId', e.target.value)}
                  placeholder="Braze Campaign ID"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                Cancel
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Continue to Self Test
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RewardRequestForm;