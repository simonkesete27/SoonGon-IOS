
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to={createPageUrl('Pricing')}>
            <Button variant="ghost" className="text-purple-600 hover:bg-purple-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Pricing
            </Button>
          </Link>
        </div>

        <Card className="border-2 border-purple-200 shadow-xl bg-white">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Privacy Policy</CardTitle>
                <p className="text-sm text-gray-600">Last Updated: January 2025</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6 space-y-6 text-gray-700">
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-green-900 mb-1">Your Privacy Matters</p>
                  <p className="text-sm text-green-800">
                    At SoonGon, we believe in transparency and your right to privacy. We NEVER sell your personal information.
                  </p>
                </div>
              </div>
            </div>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">1. Information We Collect</h2>
              
              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">1.1 Information You Provide</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Account Information:</strong> When you sign in with Google, we collect your name and email address</li>
                <li><strong>Profile Data:</strong> Display name, avatar customization, language preference, currency preference</li>
                <li><strong>Food Item Data:</strong> Names, categories, expiration dates, storage locations, quantities, and photos you upload</li>
                <li><strong>User Preferences:</strong> Notification settings, default storage location, language, and currency choices</li>
              </ul>

              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">1.2 Photos & AI Processing</h3>
              <p>
                When you upload photos of food items:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Photos are sent to our secure servers for AI analysis</li>
                <li>AI extracts food information (item name, estimated expiration, storage suggestions)</li>
                <li>Photos are stored securely and linked to your account</li>
                <li>You can delete photos at any time</li>
                <li>We may use anonymized photo data to improve AI accuracy</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">2. How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Process and identify food items from photos using AI</li>
                <li>Track your food inventory and expiration dates</li>
                <li>Send expiration reminder notifications</li>
                <li>Generate personalized recipe suggestions</li>
                <li>Sync your data across devices</li>
                <li>Process subscription payments</li>
                <li>Provide customer support</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">3. Information Sharing</h2>
              
              <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 mb-4">
                <p className="font-bold text-blue-900 mb-1">🔒 We NEVER sell your personal data</p>
                <p className="text-sm text-blue-800">
                  Your information is yours. We only share it with trusted service providers necessary to operate SoonGon.
                </p>
              </div>

              <p>Service providers we use:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li><strong>Google Authentication:</strong> For secure sign-in</li>
                <li><strong>Stripe:</strong> For payment processing</li>
                <li><strong>OpenAI / AI Services:</strong> For photo recognition and recipe generation</li>
                <li><strong>Cloud Storage:</strong> For securely storing your data and photos</li>
                <li><strong>Email Services:</strong> For sending notifications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">4. Data Security</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Encryption:</strong> All data transmitted is encrypted using SSL/TLS</li>
                <li><strong>Secure Storage:</strong> Data at rest is encrypted</li>
                <li><strong>Access Controls:</strong> Strict access controls limit who can access your data</li>
                <li><strong>Secure Authentication:</strong> We use Google OAuth (we never store passwords)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">5. Your Privacy Rights</h2>
              
              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">You can:</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access all your data anytime through the app</li>
                <li>Edit your profile and preferences</li>
                <li>Delete your account and all data (Settings → Privacy & Data → Delete Account)</li>
                <li>Disable notifications</li>
                <li>Request a data export by emailing <a href="mailto:soongonhelp@gmail.com" className="text-purple-600 hover:underline">soongonhelp@gmail.com</a></li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">6. Children's Privacy</h2>
              <p>
                SoonGon is not intended for children under 13. We do not knowingly collect information from children under 13.
              </p>
              <p className="mt-2">
                Users aged 13-18 must have parental or guardian consent to use SoonGon.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">7. Contact Us</h2>
              <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                <p className="font-semibold mb-3">For privacy-related questions:</p>
                <p><strong>Email:</strong> <a href="mailto:soongonhelp@gmail.com" className="text-purple-600 hover:underline">soongonhelp@gmail.com</a></p>
                <p className="mt-2 text-sm text-gray-600">We will respond within 30 days.</p>
              </div>
            </section>

            <section className="pt-6 border-t-2 border-gray-200">
              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <p className="font-bold text-green-900 mb-2">✅ Our Privacy Commitment</p>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>✓ We never sell your personal data</li>
                  <li>✓ You can delete your account anytime</li>
                  <li>✓ We use encryption and security best practices</li>
                  <li>✓ We're transparent about data collection</li>
                  <li>✓ We comply with GDPR, CCPA, and international privacy laws</li>
                </ul>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
