
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send, Loader2, Ticket, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { InvokeLLM, SendEmail } from "@/api/integrations";
import { User } from "@/api/entities";
import { SupportTicket } from "@/api/entities";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [ticketData, setTicketData] = useState({
    subject: "",
    description: "",
    priority: "medium"
  });
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        role: "assistant",
        content: "👋 Hi! I'm your SoonGon AI assistant. I can help you with:\n\n• How to use the app\n• Subscription questions\n• Technical issues\n• Feature requests\n\nNeed urgent help? Type 'support ticket' to create a support request!"
      }]);
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      // Check if user wants to create a support ticket
      if (userMessage.toLowerCase().includes('support ticket') || 
          userMessage.toLowerCase().includes('create ticket') ||
          userMessage.toLowerCase().includes('help ticket')) {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "I'll help you create a support ticket! Please fill out the form below and our team will get back to you within 24 hours. 📝"
        }]);
        setShowTicketForm(true);
        setIsLoading(false);
        return;
      }

      const response = await InvokeLLM({
        prompt: `You are a helpful SoonGon app support assistant. Be friendly, concise, and helpful.

User question: ${userMessage}

Provide a clear, friendly answer. If the issue requires human support, suggest they create a support ticket by typing "support ticket".

Key info about SoonGon:
- AI-powered food tracking app
- Free plan: 10 items max
- Premium plans: unlimited items, AI scanning, recipe suggestions
- Subscription management in Settings
- Contact: soongonhelp@gmail.com

Keep responses under 150 words and use emojis where appropriate.`
      });

      setMessages(prev => [...prev, {
        role: "assistant",
        content: response
      }]);
    } catch (error) {
      console.error("AI Assistant error:", error);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I apologize, but I'm having trouble right now. Please email us at soongonhelp@gmail.com or type 'support ticket' to create a support request. 🙏"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitTicket = async () => {
    if (!ticketData.subject.trim() || !ticketData.description.trim()) {
      alert("Please fill in both subject and description.");
      return;
    }

    setIsLoading(true);
    try {
      const user = await User.me();
      const ticketNumber = `TKT-${Date.now().toString().slice(-8)}`;
      
      // Create ticket in database
      await SupportTicket.create({
        subject: ticketData.subject,
        description: ticketData.description,
        priority: ticketData.priority,
        user_email: user.email,
        user_name: user.full_name,
        subscription_plan: user.subscription_plan || 'free',
        ticket_number: ticketNumber,
        status: 'open'
      });

      // Send confirmation email to user
      try {
        await SendEmail({
          from_name: "SoonGon Support",
          to: user.email,
          subject: `Support Ticket Created: ${ticketData.subject}`,
          body: `Hi ${user.full_name},

Your support ticket has been received! 🎫

Ticket ID: ${ticketNumber}
Subject: ${ticketData.subject}
Priority: ${ticketData.priority.toUpperCase()}

Your request:
"${ticketData.description}"

Our team will review your request and respond within 24 hours to ${user.email}.

For urgent matters, email us at: soongonhelp@gmail.com

Best regards,
SoonGon Support Team 💚`
        });
      } catch (emailError) {
        console.error("Failed to send confirmation email:", emailError);
        // Continue anyway - ticket was created
      }

      setMessages(prev => [...prev, {
        role: "assistant",
        content: `✅ Support ticket created successfully!\n\nTicket ID: ${ticketNumber}\nPriority: ${ticketData.priority.toUpperCase()}\n\nOur team will respond to ${user.email} within 24 hours. For urgent issues, email soongonhelp@gmail.com 📧`
      }]);

      setShowTicketForm(false);
      setTicketData({ subject: "", description: "", priority: "medium" });
    } catch (error) {
      console.error("Failed to create ticket:", error);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, I couldn't create the ticket. Please email us directly at soongonhelp@gmail.com 🙏"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-24 md:bottom-4 right-4 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-2xl"
            >
              <MessageCircle className="w-7 h-7 text-white" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 md:bottom-4 right-4 w-96 max-w-[calc(100vw-2rem)] z-50"
          >
            <Card className="border-2 border-green-200 shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-white" />
                  <h3 className="font-bold text-white">AI Assistant</h3>
                  <Badge className="bg-white/20 text-white border-none">Online</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {showTicketForm ? (
                <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                  <div className="flex items-center gap-2 mb-4">
                    <Ticket className="w-5 h-5 text-green-600" />
                    <h4 className="font-bold text-lg">Create Support Ticket</h4>
                  </div>

                  <div>
                    <Label>Subject *</Label>
                    <Input
                      value={ticketData.subject}
                      onChange={(e) => setTicketData({ ...ticketData, subject: e.target.value })}
                      placeholder="Brief description of your issue"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Priority</Label>
                    <select
                      value={ticketData.priority}
                      onChange={(e) => setTicketData({ ...ticketData, priority: e.target.value })}
                      className="w-full mt-1 p-2 border rounded-md"
                    >
                      <option value="low">Low - General question</option>
                      <option value="medium">Medium - Need help soon</option>
                      <option value="high">High - Urgent issue</option>
                    </select>
                  </div>

                  <div>
                    <Label>Description *</Label>
                    <Textarea
                      value={ticketData.description}
                      onChange={(e) => setTicketData({ ...ticketData, description: e.target.value })}
                      placeholder="Please describe your issue in detail..."
                      className="mt-1 h-32"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => setShowTicketForm(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSubmitTicket}
                      disabled={isLoading}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="w-4 h-4 mr-2" />
                          Submit Ticket
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="h-96 overflow-y-auto p-4 space-y-3">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-2xl ${
                            msg.role === "user"
                              ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-2xl">
                          <Loader2 className="w-5 h-5 animate-spin text-green-600" />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="p-4 border-t">
                    <div className="flex gap-2">
                      <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="Type your message..."
                        disabled={isLoading}
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={isLoading || !input.trim()}
                        className="bg-gradient-to-r from-green-600 to-emerald-600"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
