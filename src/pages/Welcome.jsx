
import React, { useState, useEffect } from 'react';
import { User } from '@/api/entities';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Sparkles,
  Camera,
  Bell,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  CheckCircle,
  ArrowRight,
  UserPlus
} from 'lucide-react'; // Removed LogIn icon as it's no longer directly used for 'Sign In'
import { motion } from 'framer-motion';
import TestimonialCard from '../components/welcome/TestimonialCard';

export default function Welcome() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      setIsCheckingAuth(false);
    } catch (e) {
      // User not logged in, that's fine for the Welcome page
      setUser(null);
      setIsCheckingAuth(false);
    }
  };

  // Removed handleLogin as we now redirect to Auth page instead of direct login

  const handleGetStarted = () => {
    // ALWAYS go to Dashboard - let Dashboard handle auth prompts when they use features
    navigate(createPageUrl('Dashboard'));
  };

  const features = [
    {
      icon: Camera,
      title: "AI Photo Scanning",
      description: "Just snap a photo and our AI instantly identifies your food items, expiration dates, and more.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Get timely alerts before your food expires. Never waste money on spoiled groceries again.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Sparkles,
      title: "AI Recipe Magic",
      description: "Turn expiring items into delicious meals! Our AI suggests recipes based on what's in your pantry.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Save Money",
      description: "Track your savings and reduce food waste by up to 40%. Good for your wallet and the planet!",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is encrypted and secure. We never sell your information to third parties.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: Globe,
      title: "Multi-Language",
      description: "Available in 10+ languages with localized currency support for a seamless experience.",
      gradient: "from-teal-500 to-blue-500"
    }
  ];

  const testimonials = [
    {
      text: "SoonGon has completely changed how I manage my kitchen. I've saved over $200 in just 2 months!",
      author: "Sarah M.",
      role: "Busy Mom of 3"
    },
    {
      text: "The AI photo scanning is incredible. I just take a picture and it knows exactly what I bought and when it expires.",
      author: "James K.",
      role: "Tech Professional"
    },
    {
      text: "I love the recipe suggestions! It helps me use up food before it goes bad and I've discovered so many new meals.",
      author: "Maria G.",
      role: "Food Enthusiast"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Top Navigation Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-green-100 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Zap className="absolute text-yellow-400 w-5 h-5 -top-1 -left-1 transform -rotate-12" />
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-12">
                  <Sparkles className="w-6 h-6 text-white transform -rotate-12" />
                </div>
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  SoonGon
                </h2>
                <p className="text-[8px] md:text-xs font-bold text-green-600">Smart Pantry AI ✨</p>
              </div>
            </div>

            {/* Auth Buttons */}
            {!isCheckingAuth && (
              <div className="flex items-center gap-3">
                {user ? (
                  <Button
                    onClick={() => navigate(createPageUrl('Dashboard'))}
                    className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={() => navigate(createPageUrl('Dashboard'))}
                      variant="outline"
                      className="border-2 border-green-300 text-green-700 hover:bg-green-50 font-bold px-3 md:px-6 py-2 md:py-3 rounded-xl hidden sm:flex items-center"
                    >
                      Try Free
                    </Button>
                    <Button
                      onClick={() => navigate(createPageUrl('Dashboard'))}
                      className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Get Started Free
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Add padding to account for fixed header */}
      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-teal-400 to-cyan-600 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="inline-block mb-6"
              >
                <Sparkles className="w-16 h-16 md:w-24 md:h-24 text-green-600" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
                Never Waste Food Again
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold">
                The AI-powered smart pantry that saves you money, reduces waste, and makes cooking easier
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={handleGetStarted}
                  size="lg"
                  className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white text-xl px-12 py-8 rounded-2xl shadow-2xl font-black"
                >
                  <Sparkles className="w-6 h-6 mr-3" />
                  {user ? 'Go to Dashboard' : 'Get Started Free'}
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </div>

              <p className="mt-6 text-sm text-gray-600">
                ✨ No credit card required • 📱 Works on all devices • 🔒 Your data is secure
              </p>
            </motion.div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  >
                    <Card className="border-2 border-gray-200 hover:border-green-300 transition-all shadow-lg hover:shadow-2xl bg-white h-full">
                      <CardContent className="p-6">
                        <div className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Start saving money and reducing waste in 3 simple steps
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: 1, title: "Scan or Add Items", description: "Take a photo or manually add food items to your smart pantry", icon: Camera },
                { step: 2, title: "Track Expiration", description: "SoonGon automatically tracks when items expire and sends you alerts", icon: Bell },
                { step: 3, title: "Get Recipes", description: "Receive AI-generated recipe suggestions to use up expiring items", icon: Sparkles }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="relative"
                  >
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border-2 border-green-200 hover:border-green-400 transition-all shadow-lg hover:shadow-2xl h-full">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                        <span className="text-3xl font-black text-white">{item.step}</span>
                      </div>
                      <Icon className="w-12 h-12 text-green-600 mb-4" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                      <CheckCircle className="w-8 h-8 text-green-500 absolute top-4 right-4" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
                Loved by Thousands
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                See what our users are saying about SoonGon
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TestimonialCard {...testimonial} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Stop Wasting Food?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of users saving money and reducing waste with SoonGon's AI-powered smart pantry
              </p>
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-white text-green-700 hover:bg-gray-100 text-xl px-12 py-8 rounded-2xl shadow-2xl font-black"
              >
                <Sparkles className="w-6 h-6 mr-3" />
                Try SoonGon Free Now
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
              <p className="mt-6 text-sm text-white/80">
                No sign up required to try • Sign up anytime to save your data
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">SoonGon</h3>
                <p className="text-gray-400 text-sm">
                  AI-powered smart pantry management to reduce food waste and save money
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href={createPageUrl('Pricing')} className="hover:text-white">Pricing</a></li>
                  <li><a href={createPageUrl('PublicHelpCenter')} className="hover:text-white">Help Center</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href={createPageUrl('PrivacyPolicy')} className="hover:text-white">Privacy Policy</a></li>
                  <li><a href={createPageUrl('TermsOfService')} className="hover:text-white">Terms of Service</a></li>
                  <li><a href={createPageUrl('RefundPolicy')} className="hover:text-white">Refund Policy</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="mailto:soongonhelp@gmail.com" className="hover:text-white">soongonhelp@gmail.com</a></li>
                  <li><a href={createPageUrl('Support')} className="hover:text-white">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
              <p>© 2025 SoonGon. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
