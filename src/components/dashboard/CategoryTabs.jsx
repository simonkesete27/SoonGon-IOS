import React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Apple, Clock, Camera, Grid3X3 } from "lucide-react";

export default function CategoryTabs({ activeCategory, onCategoryChange, itemCounts }) {
  return (
    <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full">
      <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-emerald-100">
        <TabsTrigger 
          value="all" 
          className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300"
        >
          <Grid3X3 className="w-4 h-4" />
          <span className="hidden sm:inline font-medium">All Items</span>
          <span className="sm:hidden font-medium">All</span>
          <Badge variant="secondary" className="ml-1 bg-emerald-100 text-emerald-700 text-xs">
            {itemCounts.all || 0}
          </Badge>
        </TabsTrigger>
        
        <TabsTrigger 
          value="expiring" 
          className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white transition-all duration-300"
        >
          <Clock className="w-4 h-4" />
          <span className="hidden sm:inline font-medium">Expiring</span>
          <span className="sm:hidden font-medium">Soon</span>
          <Badge variant="secondary" className="ml-1 bg-orange-100 text-orange-700 text-xs">
            {itemCounts.expiring || 0}
          </Badge>
        </TabsTrigger>
        
        <TabsTrigger 
          value="scanned" 
          className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300"
        >
          <Camera className="w-4 h-4" />
          <span className="hidden sm:inline font-medium">Scanned</span>
          <Badge variant="secondary" className="ml-1 bg-blue-100 text-blue-700 text-xs">
            {itemCounts.scanned || 0}
          </Badge>
        </TabsTrigger>
        
        <TabsTrigger 
          value="fresh" 
          className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white transition-all duration-300"
        >
          <Apple className="w-4 h-4" />
          <span className="hidden sm:inline font-medium">Fresh</span>
          <Badge variant="secondary" className="ml-1 bg-green-100 text-green-700 text-xs">
            {itemCounts.fresh || 0}
          </Badge>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}