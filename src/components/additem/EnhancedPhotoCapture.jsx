
import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Camera, Upload, Loader2, X, BrainCircuit, CheckCircle, Sparkles, Box, HardDriveUpload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InvokeLLM, UploadFile } from "@/api/integrations";
import { FoodItem } from "@/api/entities";
import { User } from "@/api/entities";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import ManualForm from "./ManualForm";

export default function EnhancedPhotoCapture({ onBack }) {
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisSteps, setAnalysisSteps] = useState([]);
  const [detectedData, setDetectedData] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraReady(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraReady(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !isCameraReady) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      const file = new File([blob], `soongon-scan-${Date.now()}.jpg`, { type: 'image/jpeg' });
      setCapturedImage(URL.createObjectURL(blob));
      setShowCamera(false);
      processImage(file);
    }, 'image/jpeg', 0.95);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCapturedImage(URL.createObjectURL(file));
      processImage(file);
    }
  };

  const processImage = async (file) => {
    setIsProcessing(true);
    setAnalysisSteps([
      { step: 'Scanning image...', completed: false },
      { step: 'AI recognition...', completed: false },
      { step: 'Finalizing...', completed: false }
    ]);

    try {
      // Upload image
      setAnalysisSteps(prev => prev.map((s, i) => i === 0 ? { ...s, completed: true } : s));
      const uploadResult = await UploadFile({ file });
      const fileUrl = uploadResult.file_url;

      // Fast AI analysis - optimized prompt
      setAnalysisSteps(prev => prev.map((s, i) => i === 1 ? { ...s, completed: true } : s));

      const prompt = `Analyze this food/beverage image quickly and accurately.

Return JSON ONLY (no explanations):

{
  "confidence": "high/medium/low",
  "name": "exact product name",
  "brand": "brand if visible, else null",
  "type": "liquid or solid",
  "category": "one of: fruits, vegetables, dairy, meat, fish, bakery, pantry, snacks, beverages, frozen, condiments, herbs",
  "storage": "one of: refrigerator, freezer, pantry, counter",
  "shelf_life_days": number,
  "quantity": 1
}

If you CANNOT confidently recognize the item, return:
{
  "confidence": "low",
  "error": "Unable to clearly identify this item. Please try again with better lighting or a clearer image."
}`;

      const result = await InvokeLLM({
        prompt,
        file_urls: [fileUrl],
        response_json_schema: {
          type: "object",
          properties: {
            confidence: { type: "string" },
            name: { type: "string" },
            brand: { type: "string" },
            type: { type: "string" },
            category: { type: "string" },
            storage: { type: "string" },
            shelf_life_days: { type: "number" },
            quantity: { type: "number" },
            error: { type: "string" }
          },
          required: ["confidence"] // confidence is always expected
        }
      });

      setAnalysisSteps(prev => prev.map((s, i) => i === 2 ? { ...s, completed: true } : s));

      // Check if recognition failed
      if (result.confidence === "low" || result.error) {
        alert(result.error || "❌ Unable to clearly identify this item. Please try again with:\n\n• Better lighting\n• Clearer focus\n• The product label visible\n\nOr add the item manually instead.");
        setIsProcessing(false);
        setCapturedImage(null);
        return;
      }

      // Calculate expiration date
      const purchaseDate = new Date();
      const expirationDate = new Date(purchaseDate);
      expirationDate.setDate(expirationDate.getDate() + (result.shelf_life_days || 7));

      const formData = {
        name: result.name || "Unknown Item",
        brand: result.brand || "",
        category: result.category || "pantry",
        storage_location: result.storage || "pantry",
        purchase_date: purchaseDate.toISOString().split('T')[0],
        expiration_date: expirationDate.toISOString().split('T')[0],
        quantity: result.quantity || 1,
        image_url: fileUrl,
        source: "photo",
        state: result.type || "solid", // Renamed 'type' to 'state' for consistency with existing entity
        confidence: result.confidence
      };

      setDetectedData(formData);
      setShowReviewForm(true);
      setIsProcessing(false);

    } catch (error) {
      console.error("Image processing failed:", error);
      alert("Failed to process image. Please try again or add the item manually.");
      setIsProcessing(false);
      setCapturedImage(null);
    }
  };

  const handleSaveItem = async (itemData) => {
    try {
      const currentUser = await User.me();
      await FoodItem.create({
        ...itemData,
        created_by: currentUser.email
      });

      navigate(createPageUrl('Dashboard'));
    } catch (error) {
      console.error("Failed to save item:", error);
      alert("Failed to save item. Please try again.");
    }
  };

  React.useEffect(() => {
    if (showCamera) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [showCamera]);

  if (showReviewForm && detectedData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 text-gray-600 hover:text-gray-900"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>

          <Card className="bg-white shadow-2xl border-2 border-green-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b-2 border-green-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black text-green-900">
                    AI Analysis Complete! ✨
                  </CardTitle>
                  <CardDescription className="text-green-700 font-semibold">
                    Review and adjust the detected information
                  </CardDescription>
                </div>
              </div>

              {/* Detection Info */}
              <div className="flex flex-wrap gap-2 mt-4">
                {detectedData.state && (
                  <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300">
                    <Box className="w-3 h-3 mr-1" />
                    State: {detectedData.state?.toUpperCase()}
                  </Badge>
                )}
                {detectedData.confidence && (
                  <Badge className={`${
                    detectedData.confidence === 'high' ? 'bg-green-100 text-green-800 border-green-300' :
                    detectedData.confidence === 'medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                    'bg-red-100 text-red-800 border-red-300'
                  } border`}>
                    {detectedData.confidence === 'high' ? '✓' : '⚠️'} Confidence: {detectedData.confidence}
                  </Badge>
                )}
                <Badge className="bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 border border-orange-300">
                  <HardDriveUpload className="w-3 h-3 mr-1" />
                  Fast AI Scan
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              {capturedImage && (
                <div className="mb-6">
                  <img
                    src={capturedImage}
                    alt="Scanned item"
                    className="w-full h-48 object-cover rounded-xl border-2 border-gray-200"
                  />
                </div>
              )}

              <ManualForm
                initialData={detectedData}
                onSubmit={handleSaveItem}
                isLoading={false}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-gray-900"
        >
          <X className="w-4 h-4 mr-2" />
          Back
        </Button>

        <AnimatePresence>
          {capturedImage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-green-50 shadow-xl mb-6">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl font-bold text-emerald-800 flex items-center gap-2">
                      <BrainCircuit className="w-6 h-6" />
                      AI Analysis
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setCapturedImage(null);
                        setDetectedData(null);
                        setIsProcessing(false);
                        setAnalysisSteps([]);
                      }}
                      className="text-emerald-600 hover:bg-emerald-100"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={capturedImage}
                      alt="Captured food item"
                      className="w-full h-64 object-cover"
                    />
                    {isProcessing && (
                      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
                        <div className="bg-white rounded-xl p-6 shadow-2xl max-w-sm">
                          <div className="flex items-center justify-center mb-4">
                            <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
                          </div>
                          <p className="text-sm font-bold text-gray-700 text-center mb-2">
                            Analyzing with AI...
                          </p>
                          {/* Removed progress bar as it's no longer tracked in detail */}
                        </div>
                      </div>
                    )}
                  </div>

                  {isProcessing && (
                    <div className="space-y-3">
                      {analysisSteps.map((step, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.15 }}
                          className="flex items-center gap-3 bg-white rounded-lg p-3 border border-emerald-200"
                        >
                          {step.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          ) : (
                            <Loader2 className="w-5 h-5 animate-spin text-emerald-500 flex-shrink-0" />
                          )}
                          <span className={`text-sm font-semibold ${step.completed ? 'text-green-700' : 'text-gray-600'}`}>
                            {step.step}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {!capturedImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => setShowCamera(true)}
                variant="outline"
                className="w-full h-32 border-3 border-dashed border-emerald-300 hover:border-emerald-400 hover:bg-emerald-50 rounded-2xl transition-all duration-300 group"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <span className="font-bold text-lg text-emerald-700 block">Take Photo</span>
                    <span className="text-sm text-emerald-600">Fast AI Recognition</span>
                  </div>
                </div>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                className="w-full h-32 border-3 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-50 rounded-2xl transition-all duration-300 group"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <span className="font-bold text-lg text-blue-700 block">Upload Photo</span>
                    <span className="text-sm text-blue-600">From your gallery</span>
                  </div>
                </div>
              </Button>
            </motion.div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        <Dialog open={showCamera} onOpenChange={setShowCamera}>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <Camera className="w-6 h-6 text-emerald-600" />
                SoonGon Smart Scanner
              </DialogTitle>
            </DialogHeader>
            <div className="relative aspect-[4/3] bg-black rounded-xl overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-4 border-2 border-white/50 rounded-2xl"></div>
                <div className="absolute top-4 left-4 w-6 h-6 border-l-4 border-t-4 border-emerald-400 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-4 border-t-4 border-emerald-400 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-4 border-b-4 border-emerald-400 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-4 border-b-4 border-emerald-400 rounded-br-lg"></div>
              </div>

              {!isCameraReady && (
                <div className="absolute inset-0 flex items-center justify-center text-white bg-black/50">
                  <div className="flex items-center gap-3">
                    <Loader2 className="animate-spin h-8 w-8" />
                    <span className="text-lg">Initializing camera...</span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                AI will recognize item details for quick add.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowCamera(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={capturePhoto}
                  disabled={!isCameraReady}
                  className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-lg"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Scan with AI
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
