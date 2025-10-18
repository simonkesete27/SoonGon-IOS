
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Check, Camera, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import AvatarDisplay from './AvatarDisplay';
import { UploadFile, InvokeLLM } from '@/api/integrations';

const avatarOptions = {
  gender: {
    label: 'Gender',
    options: [
      { value: 'male', label: '👨 Male' },
      { value: 'female', label: '👩 Female' },
      { value: 'other', label: '⭐ Other' }
    ]
  },
  skin_tone: {
    label: 'Skin Tone',
    options: [
      { value: 'light', color: '#FFE0BD', label: '☀️ Light' },
      { value: 'medium-light', color: '#F1C27D', label: '🌤️ Medium Light' },
      { value: 'medium', color: '#E0AC69', label: '⛅ Medium' },
      { value: 'medium-dark', color: '#C68642', label: '🌥️ Medium Dark' },
      { value: 'dark', color: '#8D5524', label: '☁️ Dark' },
      { value: 'deep', color: '#5C3317', label: '🌑 Deep' }
    ]
  },
  face_shape: {
    label: 'Face Shape',
    options: [
      { value: 'round', label: '⚪ Round' },
      { value: 'oval', label: '🥚 Oval' },
      { value: 'square', label: '🟦 Square' },
      { value: 'heart', label: '💙 Heart' },
      { value: 'diamond', label: '💎 Diamond' }
    ]
  },
  hairstyle: {
    label: 'Hairstyle',
    options: [
      { value: 'bald', label: '👨‍🦲 Bald' },
      { value: 'short', label: '✂️ Short' },
      { value: 'medium', label: '💇 Medium' },
      { value: 'long', label: '🦱 Long' },
      { value: 'curly', label: '🌀 Curly' },
      { value: 'wavy', label: '🌊 Wavy' },
      { value: 'buzz', label: '⚡ Buzz Cut' },
      { value: 'afro', label: '🎯 Afro' },
      { value: 'ponytail', label: '🎀 Ponytail' },
      { value: 'bun', label: '🌸 Bun' }
    ]
  },
  hair_color: {
    label: 'Hair Color',
    options: [
      { value: 'black', color: '#000000', label: '⚫ Black' },
      { value: 'brown', color: '#4A2511', label: '🟤 Brown' },
      { value: 'blonde', color: '#F5E050', label: '⭐ Blonde' },
      { value: 'red', color: '#D84315', label: '🔴 Red' },
      { value: 'gray', color: '#9E9E9E', label: '⚪ Gray' },
      { value: 'white', color: '#F5F5F5', label: '💫 White' },
      { value: 'blue', color: '#2196F3', label: '🔵 Blue' },
      { value: 'pink', color: '#E91E63', label: '🌸 Pink' },
      { value: 'purple', color: '#9C27B0', label: '💜 Purple' },
      { value: 'green', color: '#4CAF50', label: '💚 Green' }
    ]
  },
  facial_hair: {
    label: 'Facial Hair',
    options: [
      { value: 'none', label: '😊 None' },
      { value: 'stubble', label: '🧔 Stubble' },
      { value: 'beard', label: '🧔‍♂️ Beard' },
      { value: 'goatee', label: '🎭 Goatee' },
      { value: 'mustache', label: '👨 Mustache' },
      { value: 'full_beard', label: '🧙 Full Beard' }
    ]
  },
  accessories: {
    label: 'Accessories',
    options: [
      { value: 'none', label: '👤 None' },
      { value: 'glasses', label: '👓 Glasses' },
      { value: 'sunglasses', label: '😎 Sunglasses' },
      { value: 'hat', label: '🎩 Hat' },
      { value: 'cap', label: '🧢 Cap' },
      { value: 'headband', label: '🎀 Headband' },
      { value: 'earrings', label: '💍 Earrings' },
      { value: 'necklace', label: '📿 Necklace' }
    ]
  },
  expression: {
    label: 'Expression',
    options: [
      { value: 'smile', label: '😊 Smile' },
      { value: 'happy', label: '😄 Happy' },
      { value: 'cool', label: '😎 Cool' },
      { value: 'wink', label: '😉 Wink' },
      { value: 'laugh', label: '😂 Laugh' },
      { value: 'love', label: '😍 Love' },
      { value: 'think', label: '🤔 Think' },
      { value: 'excited', label: '🤩 Excited' }
    ]
  }
};

export default function AvatarBuilder({ initialAvatar, onSave, onCancel, showCancel = true }) {
  const [avatar, setAvatar] = useState(initialAvatar || {
    gender: 'male',
    skin_tone: 'medium',
    face_shape: 'round',
    hairstyle: 'short',
    hair_color: 'brown',
    facial_hair: 'none',
    accessories: 'none',
    expression: 'smile'
  });

  const [activeSection, setActiveSection] = useState('gender');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState('');

  const handleChange = (key, value) => {
    setAvatar(prev => ({ ...prev, [key]: value }));
  };

  const handleFaceScan = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    setScanError('');

    try {
      const { file_url } = await UploadFile({ file });

      const result = await InvokeLLM({
        prompt: `Analyze this face photo and determine the best avatar customization settings. 
        
        Look at:
        - Gender: Determine if male, female, or other based on appearance
        - Skin tone: Choose from light, medium-light, medium, medium-dark, dark, or deep
        - Face shape: Choose from round, oval, square, heart, or diamond
        - Hairstyle: Choose from bald, short, medium, long, curly, wavy, buzz, afro, ponytail, or bun
        - Hair color: Choose from black, brown, blonde, red, gray, white, blue, pink, purple, or green
        - Facial hair: Choose from none, stubble, beard, goatee, mustache, or full_beard
        - Expression: Choose from smile, happy, cool, wink, laugh, love, think, or excited
        
        Return accurate settings based on what you see in the photo.`,
        file_urls: [file_url],
        response_json_schema: {
          type: 'object',
          properties: {
            gender: { type: 'string' },
            skin_tone: { type: 'string' },
            face_shape: { type: 'string' },
            hairstyle: { type: 'string' },
            hair_color: { type: 'string' },
            facial_hair: { type: 'string' },
            expression: { type: 'string' }
          },
          required: ['gender', 'skin_tone', 'face_shape', 'hairstyle', 'hair_color']
        }
      });

      setAvatar({
        ...avatar,
        ...result,
        accessories: 'none'
      });

    } catch (error) {
      setScanError('Could not analyze your photo. Please try again or customize manually.');
      console.error(error);
    }

    setIsScanning(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Mobile: Stack vertically */}
      <div className="block lg:hidden space-y-6">
        {/* Preview First on Mobile */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Card className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 border-4 border-purple-300 shadow-2xl">
            <CardContent className="p-6 text-center">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative inline-block mb-4"
              >
                <AvatarDisplay 
                  avatar={avatar} 
                  size="xl"
                  animated={true}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles className="w-8 h-8 text-yellow-400" />
                </motion.div>
              </motion.div>
              
              <h3 className="text-2xl font-bold text-purple-900 mb-2">Your Avatar</h3>
              <p className="text-sm text-gray-600 mb-4">Customize every detail!</p>
              
              {/* Face Scan Button */}
              <div className="relative mb-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFaceScan}
                  className="hidden"
                  id="face-scan-input-mobile"
                  disabled={isScanning}
                />
                <label htmlFor="face-scan-input-mobile">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-2 border-purple-400 text-purple-700 hover:bg-purple-50 font-semibold"
                    disabled={isScanning}
                    asChild
                  >
                    <span>
                      {isScanning ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Scanning...
                        </>
                      ) : (
                        <>
                          <Camera className="w-4 h-4 mr-2" />
                          Scan My Face with AI
                        </>
                      )}
                    </span>
                  </Button>
                </label>
              </div>
              {scanError && (
                <p className="text-red-500 text-xs mb-4">{scanError}</p>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={() => onSave(avatar)}
                  className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-bold py-3 rounded-xl shadow-xl"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Save Avatar
                </Button>
                {showCancel && (
                  <Button
                    variant="outline"
                    onClick={onCancel}
                    className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl py-3 font-semibold"
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Navigation - Mobile */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(avatarOptions).map(([key, config]) => (
            <Button
              key={key}
              onClick={() => setActiveSection(key)}
              variant={activeSection === key ? "default" : "outline"}
              size="sm"
              className={`rounded-full text-xs transition-all ${
                activeSection === key 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105' 
                  : 'border-purple-300 text-purple-700 hover:bg-purple-50'
              }`}
            >
              {config.label}
            </Button>
          ))}
        </div>

        {/* Options - Mobile */}
        <Card className="shadow-xl border-2 border-purple-200">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b-2 border-purple-100">
            <CardTitle className="text-xl font-bold text-purple-900">
              {avatarOptions[activeSection].label}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-3">
              {avatarOptions[activeSection].options.map(option => {
                const isSelected = avatar[activeSection] === option.value;
                
                return (
                  <motion.button
                    key={option.value}
                    onClick={() => handleChange(activeSection, option.value)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative p-3 rounded-2xl border-2 transition-all ${
                      isSelected 
                        ? 'border-purple-500 bg-purple-50 shadow-lg' 
                        : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow'
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                    
                    <div className="text-center">
                      {option.color && (
                        <div 
                          className="w-10 h-10 rounded-full mx-auto mb-2 border-2 border-white shadow-md"
                          style={{ backgroundColor: option.color }}
                        />
                      )}
                      <span className="text-[10px] font-medium text-gray-700 block leading-tight">
                        {option.label}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Desktop: Side by side */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-6">
        {/* Left: Preview (Sticky on desktop) */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Card className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 border-4 border-purple-300 shadow-2xl">
                <CardContent className="p-6 text-center">
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="relative inline-block mb-4"
                  >
                    <AvatarDisplay 
                      avatar={avatar} 
                      size="xl"
                      animated={true}
                    />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="w-8 h-8 text-yellow-400" />
                    </motion.div>
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-purple-900 mb-2">Your Avatar</h3>
                  <p className="text-sm text-gray-600 mb-4">Customize every detail!</p>
                  
                  {/* Face Scan Button */}
                  <div className="relative mb-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFaceScan}
                      className="hidden"
                      id="face-scan-input"
                      disabled={isScanning}
                    />
                    <label htmlFor="face-scan-input">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full border-2 border-purple-400 text-purple-700 hover:bg-purple-50 font-semibold"
                        disabled={isScanning}
                        asChild
                      >
                        <span>
                          {isScanning ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Scanning...
                            </>
                          ) : (
                            <>
                              <Camera className="w-4 h-4 mr-2" />
                              Scan My Face with AI
                            </>
                          )}
                        </span>
                      </Button>
                    </label>
                  </div>
                  {scanError && (
                    <p className="text-red-500 text-xs">{scanError}</p>
                  )}

                  {/* Action Buttons */}
                  <div className="space-y-3 mt-6">
                    <Button
                      onClick={() => onSave(avatar)}
                      className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-bold py-3 rounded-xl shadow-xl"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Save Avatar
                    </Button>
                    {showCancel && (
                      <Button
                        variant="outline"
                        onClick={onCancel}
                        className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl py-3 font-semibold"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Right: Customization Options (Scrollable) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Category Navigation */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(avatarOptions).map(([key, config]) => (
              <Button
                key={key}
                onClick={() => setActiveSection(key)}
                variant={activeSection === key ? "default" : "outline"}
                size="sm"
                className={`rounded-full text-xs md:text-sm transition-all ${
                  activeSection === key 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105' 
                    : 'border-purple-300 text-purple-700 hover:bg-purple-50'
                }`}
              >
                {config.label}
              </Button>
            ))}
          </div>

          {/* Options for Active Section */}
          <Card className="shadow-xl border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b-2 border-purple-100">
              <CardTitle className="text-xl font-bold text-purple-900">
                {avatarOptions[activeSection].label}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {avatarOptions[activeSection].options.map(option => {
                  const isSelected = avatar[activeSection] === option.value;
                  
                  return (
                    <motion.button
                      key={option.value}
                      onClick={() => handleChange(activeSection, option.value)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative p-4 rounded-2xl border-2 transition-all ${
                        isSelected 
                          ? 'border-purple-500 bg-purple-50 shadow-lg' 
                          : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                        >
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                      
                      <div className="text-center">
                        {option.color && (
                          <div 
                            className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-white shadow-md"
                            style={{ backgroundColor: option.color }}
                          />
                        )}
                        <span className="text-xs font-medium text-gray-700 block">
                          {option.label}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
