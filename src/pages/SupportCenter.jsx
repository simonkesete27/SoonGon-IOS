import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Camera,
  Plus,
  Bell,
  Crown,
  Mail,
  AlertCircle,
  CheckCircle,
  Zap,
  Settings,
  CreditCard,
  Trash2,
  Globe,
  DollarSign,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const FAQItem = ({ question, answer, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="mb-4 border-2 border-green-100 hover:border-green-300 transition-colors">
      <CardHeader 
        className="cursor-pointer hover:bg-green-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-5 h-5 text-green-600" />}
            <CardTitle className="text-lg font-bold text-gray-900">{question}</CardTitle>
          </div>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-green-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-green-600" />
          )}
        </div>
      </CardHeader>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CardContent className="pt-0">
              <div className="text-gray-700 space-y-3">{answer}</div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

const Section = ({ title, icon: Icon, children }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h2 className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
        {title}
      </h2>
    </div>
    {children}
  </div>
);

export default function SupportCenter() {
  const [searchTerm, setSearchTerm] = useState("");

  const gettingStartedFAQs = [
    {
      question: "What is SoonGon and how does it work?",
      answer: (
        <>
          <p><strong>SoonGon</strong> is your AI-powered smart pantry manager designed to help you:</p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li><strong>Track food items</strong> - Never forget what's in your fridge, freezer, or pantry</li>
            <li><strong>Get expiration alerts</strong> - Receive notifications before food expires</li>
            <li><strong>Save money</strong> - Reduce food waste by using items before they spoil</li>
            <li><strong>Get recipe suggestions</strong> - AI creates recipes using your expiring items</li>
            <li><strong>Smart scanning</strong> - Use AI photo recognition to add items instantly</li>
          </ul>
          <p className="mt-3 font-semibold">How it works:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Sign up with your Google account (free!)</li>
            <li>Add food items by scanning, photo, or manual entry</li>
            <li>SoonGon tracks expiration dates automatically</li>
            <li>Get notified before items expire</li>
            <li>Use AI recipe suggestions to cook with expiring items</li>
          </ol>
        </>
      ),
      icon: Zap
    },
    {
      question: "How do I create an account?",
      answer: (
        <>
          <p>Creating a SoonGon account is quick and easy:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Click the "Get Started" or "Login" button</li>
            <li>Sign in with your Google account</li>
            <li>Complete the setup by choosing your avatar and display name</li>
            <li>Grant camera and notification permissions</li>
            <li>Start adding your first food items!</li>
          </ol>
          <p className="mt-3 text-sm text-gray-600">
            <strong>Note:</strong> SoonGon uses Google authentication for security. We never store your password.
          </p>
        </>
      ),
      icon: CheckCircle
    },
    {
      question: "What subscription plans are available?",
      answer: (
        <>
          <p>SoonGon offers flexible plans to fit your needs:</p>
          <div className="space-y-4 mt-3">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">🆓 Free Plan</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Track up to 10 items</li>
                <li>Basic features</li>
                <li>Expiration alerts</li>
                <li>Manual entry</li>
                <li>1 storage location</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <h4 className="font-bold text-blue-900 mb-2">🎁 Free Trial (7 Days)</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Try all premium features free</li>
                <li>Unlimited items</li>
                <li>AI photo & voice scanning</li>
                <li>AI recipe suggestions</li>
                <li>All storage locations</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-900 mb-2">💳 Premium Plans</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Monthly, Quarterly, or Annual options</li>
                <li>All premium features</li>
                <li>Unlimited items</li>
                <li>Best value with Annual plan</li>
              </ul>
            </div>
          </div>
        </>
      ),
      icon: Crown
    }
  ];

  const usingTheAppFAQs = [
    {
      question: "How do I add food items to my pantry?",
      answer: (
        <>
          <p>SoonGon offers multiple ways to add food items:</p>
          <div className="space-y-4 mt-3">
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <h4 className="font-bold text-green-900 mb-2">📸 AI Photo Scan (Premium)</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Click "Add Item" or camera icon</li>
                <li>Select "AI Photo Scan"</li>
                <li>Take a photo of your food item</li>
                <li>AI automatically detects item details</li>
                <li>Review and adjust if needed</li>
                <li>Click "Add to Smart Pantry"</li>
              </ol>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h4 className="font-bold text-blue-900 mb-2">📝 Manual Entry (Free)</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Click "Add Item"</li>
                <li>Select "Manual Entry"</li>
                <li>Fill in item details</li>
                <li>Add expiration date</li>
                <li>Choose storage location</li>
                <li>Click "Save"</li>
              </ol>
            </div>
          </div>
        </>
      ),
      icon: Plus
    },
    {
      question: "What can AI Photo Scanning detect?",
      answer: (
        <>
          <p>Our advanced AI can detect and extract:</p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li><strong>Food item name</strong> - Recognizes fruits, vegetables, packaged foods, beverages</li>
            <li><strong>Brand name</strong> - Reads packaging labels</li>
            <li><strong>Category</strong> - Auto-categorizes (dairy, meat, produce, etc.)</li>
            <li><strong>Expiration date</strong> - Estimates shelf life</li>
            <li><strong>Storage location</strong> - Suggests best storage</li>
          </ul>
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
            <p className="text-sm"><strong>💡 Pro Tip:</strong> For best results:</p>
            <ul className="list-disc list-inside text-sm mt-1">
              <li>Ensure good lighting</li>
              <li>Capture product label clearly</li>
              <li>Keep item centered</li>
            </ul>
          </div>
        </>
      ),
      icon: Camera
    },
    {
      question: "How do expiration notifications work?",
      answer: (
        <>
          <p>SoonGon keeps you informed about expiring items:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">🔔 Default Settings</h4>
              <p className="text-sm">You'll receive notifications <strong>3 days before</strong> items expire.</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">⚙️ Customize Notifications</h4>
              <ol className="list-decimal list-inside text-sm space-y-1">
                <li>Go to Settings</li>
                <li>Find "Notification Settings"</li>
                <li>Toggle notifications on/off</li>
                <li>Choose: 1, 2, 3, 5, or 7 days before expiration</li>
                <li>Click "Save Settings"</li>
              </ol>
            </div>
          </div>
        </>
      ),
      icon: Bell
    },
    {
      question: "What is AI Recipe Magic?",
      answer: (
        <>
          <p className="font-semibold">AI Recipe Magic automatically appears when you have items expiring soon!</p>
          <div className="space-y-3 mt-3">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-900 mb-2">How it works:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>When items are about to expire, a "Recipe Magic" card appears on Dashboard</li>
                <li>Click "Get Recipe Inspo ✨"</li>
                <li>AI analyzes your expiring items</li>
                <li>Creates a custom recipe using those ingredients</li>
                <li>Includes cooking time and step-by-step instructions</li>
              </ol>
            </div>
            <div className="p-3 bg-red-50 border-l-4 border-red-400">
              <p className="text-sm"><strong>⚠️ Note:</strong> Recipe Magic is a <strong>Premium feature</strong></p>
            </div>
          </div>
        </>
      ),
      icon: Zap
    }
  ];

  const subscriptionFAQs = [
    {
      question: "How do I upgrade my subscription?",
      answer: (
        <>
          <p>Upgrading is easy:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Go to Settings → "Subscription Status"</li>
            <li>Click "Upgrade to Premium"</li>
            <li>Choose your preferred plan</li>
            <li>Complete payment through Stripe (secure)</li>
            <li>Start using premium features immediately!</li>
          </ol>
        </>
      ),
      icon: Crown
    },
    {
      question: "How do I cancel my subscription?",
      answer: (
        <>
          <p><strong>For iOS App Store subscriptions:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2 text-sm">
            <li>Open Settings on your iPhone/iPad</li>
            <li>Tap your name at the top</li>
            <li>Tap "Subscriptions"</li>
            <li>Find "SoonGon"</li>
            <li>Tap "Cancel Subscription"</li>
          </ol>
          <p className="mt-4"><strong>For Web subscriptions:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2 text-sm">
            <li>Go to Settings</li>
            <li>Click "Manage Subscription"</li>
            <li>Follow the link to billing portal</li>
            <li>Cancel your subscription</li>
          </ol>
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
            <p className="text-sm"><strong>Important:</strong> Cancel at least 24 hours before your next billing date.</p>
          </div>
        </>
      ),
      icon: CreditCard
    },
    {
      question: "What is your refund policy?",
      answer: (
        <>
          <p>Our refund policy is fair and transparent:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✅ 24-Hour Money-Back Guarantee</h4>
              <p className="text-sm">Request a refund within 24 hours of first purchase</p>
            </div>
          </div>
          <p className="mt-3 text-sm">
            To request a refund, email: <a href="mailto:soongonhelp@gmail.com" className="text-green-600 hover:underline font-semibold">soongonhelp@gmail.com</a>
          </p>
        </>
      ),
      icon: DollarSign
    }
  ];

  const troubleshootingFAQs = [
    {
      question: "The app is loading slowly or freezing",
      answer: (
        <>
          <p>Try these solutions:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li><strong>Clear your browser cache</strong></li>
            <li><strong>Refresh the page:</strong> Press F5 or Ctrl+R</li>
            <li><strong>Close and reopen your browser</strong></li>
            <li><strong>Check your internet connection</strong></li>
            <li><strong>Try a different browser</strong></li>
          </ol>
        </>
      ),
      icon: AlertCircle
    },
    {
      question: "AI Photo Scan isn't working",
      answer: (
        <>
          <p>To improve AI recognition:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✅ Best Practices:</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Use good lighting</li>
                <li>Keep camera steady</li>
                <li>Fill frame with item</li>
                <li>Make sure labels are visible</li>
                <li>Avoid shadows or glare</li>
              </ul>
            </div>
          </div>
        </>
      ),
      icon: Camera
    },
    {
      question: "I'm not receiving notifications",
      answer: (
        <>
          <p>Check these settings:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li><strong>In SoonGon:</strong> Go to Settings → Notification Settings → Enable notifications</li>
            <li><strong>Check email spam folder</strong></li>
            <li><strong>Verify expiration dates are set on items</strong></li>
          </ol>
        </>
      ),
      icon: Bell
    }
  ];

  const allFAQs = [
    ...gettingStartedFAQs,
    ...usingTheAppFAQs,
    ...subscriptionFAQs,
    ...troubleshootingFAQs
  ];

  const filteredFAQs = searchTerm
    ? allFAQs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <Link to={createPageUrl('Welcome')} className="inline-block mb-4">
            <div className="flex items-center justify-center gap-3">
              <div className="relative w-16 h-16">
                <Zap className="absolute text-yellow-400 w-8 h-8 -top-1 -left-1 transform -rotate-12" />
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
                  <Sparkles className="w-9 h-9 text-white transform -rotate-12" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  SoonGon
                </h1>
                <p className="text-xs font-bold text-green-600">Smart Pantry AI ✨</p>
              </div>
            </div>
          </Link>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
            Help & Support Center
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Find answers to common questions and learn how to use SoonGon
          </p>
        </motion.div>

        {/* Search Bar */}
        <Card className="mb-8 border-2 border-green-200 shadow-lg">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for help... (e.g., 'how to add items', 'subscription', 'notifications')"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-green-200 focus:border-green-500 focus:ring-green-500 text-lg py-6"
              />
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {filteredFAQs && filteredFAQs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Search Results ({filteredFAQs.length})
            </h2>
            {filteredFAQs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
        )}

        {filteredFAQs && filteredFAQs.length === 0 && (
          <Card className="mb-8 border-2 border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6 text-center">
              <p className="text-gray-700">
                No results found for "{searchTerm}". Try different keywords or browse categories below.
              </p>
            </CardContent>
          </Card>
        )}

        {/* FAQ Sections */}
        {!searchTerm && (
          <>
            <Section title="Getting Started" icon={Zap}>
              {gettingStartedFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            <Section title="Using the App" icon={Camera}>
              {usingTheAppFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            <Section title="Subscription & Billing" icon={Crown}>
              {subscriptionFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            <Section title="Troubleshooting" icon={AlertCircle}>
              {troubleshootingFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>
          </>
        )}

        {/* Contact Support Card */}
        <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-xl">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl">Still Need Help?</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700">
              Can't find what you're looking for? Contact us directly:
            </p>
            <a
              href="mailto:soongonhelp@gmail.com"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all"
            >
              <Mail className="w-5 h-5 inline-block mr-2" />
              Email Support
            </a>
            <p className="text-sm text-gray-600">
              📧 soongonhelp@gmail.com<br />
              ⏱️ Response time: Within 48 hours
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 space-y-4">
          <div className="flex justify-center gap-6 flex-wrap text-sm">
            <Link to={createPageUrl('Welcome')} className="text-green-600 hover:underline font-semibold">Home</Link>
            <Link to={createPageUrl('PrivacyPolicy')} className="text-green-600 hover:underline font-semibold">Privacy Policy</Link>
            <Link to={createPageUrl('TermsOfService')} className="text-green-600 hover:underline font-semibold">Terms of Service</Link>
            <Link to={createPageUrl('RefundPolicy')} className="text-green-600 hover:underline font-semibold">Refund Policy</Link>
          </div>
          <p className="text-gray-600 text-sm">© 2025 SoonGon. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}