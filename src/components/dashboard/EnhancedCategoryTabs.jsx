import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { 
  Grid3X3, AlertTriangle, Camera, CheckCircle2
} from "lucide-react";
import { t } from "../utils/translations";

const categoryData = {
  all: {
    icon: Grid3X3,
    gradient: "from-slate-500 to-gray-600",
    bgImage: "🏠",
  },
  expiring: {
    icon: AlertTriangle,
    gradient: "from-orange-500 to-red-500",
    bgImage: "⏰",
  },
  scanned: {
    icon: Camera,
    gradient: "from-blue-500 to-purple-600",
    bgImage: "🤖",
  },
  fresh: {
    icon: CheckCircle2,
    gradient: "from-green-500 to-emerald-600",
    bgImage: "✨",
  }
};

export default function EnhancedCategoryTabs({ activeCategory, onCategoryChange, itemCounts }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {Object.entries(categoryData).map(([key, category]) => {
          const Icon = category.icon;
          const isActive = activeCategory === key;
          const count = itemCounts[key] || 0;
          
          return (
            <motion.button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`relative overflow-hidden rounded-2xl p-4 md:p-6 transition-all duration-500 transform hover:scale-105 ${
                isActive 
                  ? 'shadow-2xl ring-4 ring-emerald-200' 
                  : 'shadow-lg hover:shadow-xl bg-white/80 backdrop-blur-sm'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} ${
                isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-10'
              } transition-opacity duration-300`} />
              
              <div className="absolute top-2 right-2 text-3xl md:text-4xl opacity-20">
                {category.bgImage}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center ${
                    isActive 
                      ? 'bg-white/20 backdrop-blur-sm' 
                      : `bg-gradient-to-br ${category.gradient} shadow-lg`
                  } transition-all duration-300`}>
                    <Icon className={`w-5 h-5 md:w-6 md:h-6 ${isActive ? 'text-white' : 'text-white'}`} />
                  </div>
                  
                  <Badge className={`${
                    isActive 
                      ? 'bg-white/20 text-white backdrop-blur-sm' 
                      : 'bg-gray-100 text-gray-700'
                  } text-base md:text-lg font-bold px-2.5 md:px-3 py-1 transition-all duration-300`}>
                    {count}
                  </Badge>
                </div>
                
                <h3 className={`font-bold text-sm md:text-base ${
                  isActive ? 'text-white' : 'text-gray-800'
                } transition-colors duration-300 text-left`}>
                  {t(`category.${key}`)}
                </h3>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}