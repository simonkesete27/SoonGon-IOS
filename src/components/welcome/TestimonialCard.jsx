import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function TestimonialCard({ text, author, role }) {
  return (
    <Card className="bg-white p-8 rounded-2xl shadow-lg border-emerald-100 transform hover:-translate-y-2 transition-transform duration-300">
      <CardContent className="p-0">
        <div className="flex gap-1 text-yellow-400 mb-4">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
        </div>
        <p className="text-gray-700 mb-6 italic">"{text}"</p>
        <div>
          <p className="font-bold text-emerald-800">{author}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}