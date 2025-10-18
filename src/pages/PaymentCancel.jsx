import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentCancel() {
  const navigate = useNavigate();

  const goToPricing = () => {
    // Use window.location.href for guaranteed redirect
    window.location.href = '/pricing';
  };

  const goToDashboard = () => {
    // Use window.location.href for guaranteed redirect
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="max-w-2xl w-full border-2 border-red-200 shadow-2xl bg-white">
          <CardHeader className="text-center space-y-4 bg-gradient-to-r from-red-50 to-orange-50 pb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center"
            >
              <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-xl">
                <XCircle className="w-16 h-16 text-white" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <CardTitle className="text-4xl font-black bg-gradient-to-r from-red-600 via-orange-600 to-pink-600 bg-clip-text text-transparent">
                Payment Cancelled
              </CardTitle>
              <p className="text-xl text-gray-700 font-semibold mt-2">
                No charges were made
              </p>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-6 p-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center space-y-6"
            >
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-200">
                <p className="text-lg text-gray-800 font-semibold mb-2">
                  😊 No worries!
                </p>
                <p className="text-gray-600">
                  Your payment was cancelled and no charges were made to your account. You can try again whenever you're ready!
                </p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                <p className="text-yellow-900 font-bold text-lg mb-2">
                  💡 Still Interested in Premium?
                </p>
                <p className="text-yellow-800 text-sm">
                  Unlock unlimited tracking, AI scanning, recipe suggestions, and more! Premium starts at just $4.99/month.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={goToPricing}
                  className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white py-6 text-xl font-bold rounded-2xl shadow-xl"
                >
                  <RefreshCw className="w-6 h-6 mr-2" />
                  Try Again - View Plans
                </Button>

                <Button
                  onClick={goToDashboard}
                  variant="outline"
                  className="w-full border-2 border-gray-300 hover:bg-gray-50 py-6 text-lg font-semibold rounded-2xl"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to Dashboard
                </Button>
              </div>

              <p className="text-sm text-gray-500 mt-6">
                Need help? Contact us at{" "}
                <a href="mailto:soongonhelp@gmail.com" className="text-green-600 font-semibold hover:underline">
                  soongonhelp@gmail.com
                </a>
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}