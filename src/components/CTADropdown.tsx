import React, { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';

const ctaDetails = {
  "Claim reward": {
    "Include reward": "Yes",
    "Additional rules": "Must include a reward, as today",
    "Additional Fields required": null
  },
  "Open a URL": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": "URL - free text field"
  },
  "Open the store": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": null
  },
  'Open "MyVip" store': {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": null
  },
  "Close the inbox message": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": null
  },
  "Open an offer": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": "Offer ID - free text"
  },
  "Open a machine": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": "Machine ID - Drop-down of all machines"
  },
  "Open a Feature MEB": {
    "Include reward": "NO",
    "Additional rules": "The system does not require a reward for any method (Prizes section, Query, CSV, Logic catalog)",
    "Additional Fields required": "Feature ID"
  },
  "Claim a reward and open a machine": {
    "Include reward": "Yes",
    "Additional rules": "Must include a reward, as today",
    "Additional Fields required": "Machine ID - Drop-down of all machines"
  },
  "Claim a reward and open a Feature MEB": {
    "Include reward": "Yes",
    "Additional rules": "Must include a reward, as today",
    "Additional Fields required": "Feature ID"
  }
};

// Sample machine data for dropdown
const machines = [
  "Machine 001 - Slot Game Alpha",
  "Machine 002 - Poker Pro",
  "Machine 003 - Blackjack Master",
  "Machine 004 - Roulette Royal",
  "Machine 005 - Bingo Blast"
];

interface CTADropdownProps {
  onCTAChange?: (cta: string, includeReward: boolean, additionalFields: any) => void;
}

const CTADropdown: React.FC<CTADropdownProps> = ({ onCTAChange }) => {
  const [selectedCTA, setSelectedCTA] = useState<string>("");
  const [legacyMode, setLegacyMode] = useState<boolean>(false);
  const [prizes, setPrizes] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [offerId, setOfferId] = useState<string>("");
  const [machineId, setMachineId] = useState<string>("");
  const [featureId, setFeatureId] = useState<string>("");

  const handleCTAChange = (value: string) => {
    setSelectedCTA(value);
    const ctaData = ctaDetails[value as keyof typeof ctaDetails];
    
    // Reset additional fields
    setUrl("");
    setOfferId("");
    setMachineId("");
    setFeatureId("");
    
    if (onCTAChange) {
      onCTAChange(value, ctaData["Include reward"] === "Yes", {
        legacyMode,
        prizes,
        url,
        offerId,
        machineId,
        featureId
      });
    }
  };

  const selectedCTAData = selectedCTA ? ctaDetails[selectedCTA as keyof typeof ctaDetails] : null;
  const includeReward = selectedCTAData?.["Include reward"] === "Yes";
  const additionalField = selectedCTAData?.["Additional Fields required"];

  const renderAdditionalField = () => {
    if (!additionalField) return null;

    if (additionalField.includes("URL")) {
      return (
        <div className="space-y-2">
          <Label htmlFor="url" className="text-sm font-medium text-gray-300">
            URL *
          </Label>
          <Input
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL"
            className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
          />
        </div>
      );
    }

    if (additionalField.includes("Offer ID")) {
      return (
        <div className="space-y-2">
          <Label htmlFor="offerId" className="text-sm font-medium text-gray-300">
            Offer ID *
          </Label>
          <Input
            id="offerId"
            value={offerId}
            onChange={(e) => setOfferId(e.target.value)}
            placeholder="Enter Offer ID"
            className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
          />
        </div>
      );
    }

    if (additionalField.includes("Machine ID")) {
      return (
        <div className="space-y-2">
          <Label htmlFor="machineId" className="text-sm font-medium text-gray-300">
            Machine ID *
          </Label>
          <Select value={machineId} onValueChange={setMachineId}>
            <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
              <SelectValue placeholder="Select a machine" />
            </SelectTrigger>
            <SelectContent className="bg-gray-700 border-gray-600">
              {machines.map((machine) => (
                <SelectItem key={machine} value={machine} className="text-white hover:bg-gray-600">
                  {machine}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );
    }

    if (additionalField.includes("Feature ID")) {
      return (
        <div className="space-y-2">
          <Label htmlFor="featureId" className="text-sm font-medium text-gray-300">
            Feature ID *
          </Label>
          <Input
            id="featureId"
            value={featureId}
            onChange={(e) => setFeatureId(e.target.value)}
            placeholder="Enter Feature ID"
            className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* CTA Dropdown */}
      <div className="space-y-2">
        <Label htmlFor="cta" className="text-sm font-medium text-gray-300">
          CTA *
        </Label>
        <Select value={selectedCTA} onValueChange={handleCTAChange}>
          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
            <SelectValue placeholder="Select CTA option" />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            {Object.keys(ctaDetails).map((cta) => (
              <SelectItem key={cta} value={cta} className="text-white hover:bg-gray-600">
                {cta}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Additional Field based on CTA selection */}
      {renderAdditionalField()}

      {/* Legacy Mode Toggle and Prizes - only show if Include reward is Yes */}
      {includeReward && (
        <>
          <div className="flex items-center space-x-3">
            <Switch
              id="legacyMode"
              checked={legacyMode}
              onCheckedChange={setLegacyMode}
              className="data-[state=checked]:bg-blue-600"
            />
            <Label htmlFor="legacyMode" className="text-sm font-medium text-gray-300">
              Legacy Mode
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="prizes" className="text-sm font-medium text-gray-300">
              Prizes
            </Label>
            <Textarea
              id="prizes"
              value={prizes}
              onChange={(e) => setPrizes(e.target.value)}
              placeholder="Enter prizes information"
              className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 min-h-[120px]"
            />
          </div>
        </>
      )}

      {/* Display additional rules if CTA is selected */}
      {selectedCTAData && (
        <div className="p-3 bg-gray-800 rounded-md border border-gray-600">
          <p className="text-xs text-gray-400">
            <strong>Additional Rules:</strong> {selectedCTAData["Additional rules"]}
          </p>
        </div>
      )}
    </div>
  );
};

export default CTADropdown;