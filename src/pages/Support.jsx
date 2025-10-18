
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Mail, BookOpen, HelpCircle, Send, CheckCircle } from 'lucide-react';
import { SendEmail } from '@/api/integrations';
import { User } from '@/api/entities';

export default function Support() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await User.me();
      setName(currentUser.display_name || currentUser.full_name);
      setEmail(currentUser.email);
    } catch (e) {
      // User not logged in
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      await SendEmail({
        to: 'soongonhelp@gmail.com', // Updated email address
        subject: `[SoonGon Support] ${subject}`,
        body: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
        `
      });
      setSent(true);
      setSubject('');
      setMessage('');
      setTimeout(() => setSent(false), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to send message. Please email us directly at soongonhelp@gmail.com'); // Updated email address
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen p-6 pb-20 md:pb-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Support & Help Center
          </h1>
          <p className="text-gray-600">We're here to help you get the most out of SoonGon</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-indigo-600" />
                Email Support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-gray-700">
                For technical issues, billing questions, or general inquiries
              </p>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold">soongonhelp@gmail.com</p> {/* Updated email address */}
                <p className="text-sm text-gray-600 mt-1">Response within 48 hours</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-gray-700">
                Learn how to use SoonGon features and get the most out of the app
              </p>
              <div className="space-y-2">
                <a href="/privacy-policy" className="block text-indigo-600 hover:underline">Privacy Policy</a>
                <a href="/terms-of-service" className="block text-indigo-600 hover:underline">Terms of Service</a>
                <a href="/refund-policy" className="block text-indigo-600 hover:underline">Refund Policy</a>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-xl mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-indigo-600" />
              Send Us a Message
            </CardTitle>
          </CardHeader>
          <CardContent>
            {sent ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-green-600 mb-2">Message Sent!</h3>
                <p className="text-gray-600">We'll get back to you within 48 hours</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Subject</label>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    placeholder="What can we help you with?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={6}
                    placeholder="Please describe your issue or question in detail..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-6 text-lg"
                >
                  {isSending ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 shadow-xl">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2">How do I cancel my subscription?</h3>
              <p className="text-gray-700">
                Go to Settings → Subscription → Cancel Subscription. You'll retain access until the end of your billing period.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Can I get a refund?</h3>
              <p className="text-gray-700">
                First-time subscribers can request a refund within 24 hours of purchase. See our <a href="/refund-policy" className="text-indigo-600 underline">Refund Policy</a> for details.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">How does AI scanning work?</h3>
              <p className="text-gray-700">
                Take a photo of your food item, and our AI will automatically detect the item name, category, and estimate the expiration date.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Is my data secure?</h3>
              <p className="text-gray-700">
                Yes! We use industry-standard encryption and security measures. See our <a href="/privacy-policy" className="text-indigo-600 underline">Privacy Policy</a> for details.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Can I use SoonGon offline?</h3>
              <p className="text-gray-700">
                Limited functionality is available offline. You can view your items, but AI features and syncing require an internet connection.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-gray-600 text-sm mt-8">
          <p>© 2025 SoonGon. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
