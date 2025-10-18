
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Save, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const CATEGORIES = [
  { value: "fruits", label: "🍎 Fruits", emoji: "🍎" },
  { value: "vegetables", label: "🥕 Vegetables", emoji: "🥕" },
  { value: "dairy & eggs", label: "🥛 Dairy & Eggs", emoji: "🥛" },
  { value: "meat & poultry", label: "🥩 Meat & Poultry", emoji: "🥩" },
  { value: "fish & seafood", label: "🐟 Fish & Seafood", emoji: "🐟" },
  { value: "bakery & bread", label: "🍞 Bakery & Bread", emoji: "🍞" },
  { value: "pantry staples", label: "🥫 Pantry Staples", emoji: "🥫" },
  { value: "snacks", label: "🍪 Snacks", emoji: "🍪" },
  { value: "beverages", label: "🥤 Beverages", emoji: "🥤" },
  { value: "frozen foods", label: "❄️ Frozen Foods", emoji: "❄️" },
  { value: "condiments & sauces", label: "🍯 Condiments & Sauces", emoji: "🍯" },
  { value: "herbs & spices", label: "🌿 Herbs & Spices", emoji: "🌿" },
];

export default function EditItemDialog({ item, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    expiration_date: "",
    purchase_date: "",
    storage_location: "pantry",
    brand: "",
    quantity: 1
  });
  const [customCategory, setCustomCategory] = useState("");
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        category: item.category || "",
        expiration_date: item.expiration_date || "",
        purchase_date: item.purchase_date || format(new Date(), "yyyy-MM-dd"),
        storage_location: item.storage_location || "pantry",
        brand: item.brand || "",
        quantity: item.quantity || 1
      });
      
      // Check if it's a custom category
      const isKnownCategory = CATEGORIES.some(cat => cat.value === item.category);
      if (!isKnownCategory && item.category) {
        setShowCustomCategory(true);
        setCustomCategory(item.category);
      }
    }
  }, [item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    const finalData = {
      ...formData,
      category: showCustomCategory ? customCategory : formData.category
    };
    
    // If item has no ID, it's a new item
    if (item && !item.id) {
      await onSave(null, finalData);
    } else {
      await onSave(item.id, finalData);
    }
    
    setIsSaving(false);
    onClose();
  };

  const handleDateSelect = (date, field) => {
    if (date) {
      setFormData(prev => ({
        ...prev,
        [field]: format(date, "yyyy-MM-dd")
      }));
    }
  };

  const handleCategoryChange = (value) => {
    if (value === "custom") {
      setShowCustomCategory(true);
      setFormData(prev => ({ ...prev, category: "" }));
    } else {
      setShowCustomCategory(false);
      setFormData(prev => ({ ...prev, category: value }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ✏️ Edit Food Item
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="edit-name" className="text-base font-semibold">Food Item Name *</Label>
              <Input
                id="edit-name"
                placeholder="e.g., Organic Honeycrisp Apples"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
                className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-brand" className="text-base font-semibold">Brand (Optional)</Label>
              <Input
                id="edit-brand"
                placeholder="e.g., Dole, Organic Valley"
                value={formData.brand}
                onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-category" className="text-base font-semibold">Category *</Label>
              {!showCustomCategory ? (
                <Select 
                  value={formData.category} 
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl">
                    <SelectValue placeholder="Choose a category..." />
                  </SelectTrigger>
                  <SelectContent className="max-h-80">
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{cat.emoji}</span>
                          <span>{cat.label.replace(/🎯|🍎|🥕|🥛|🥩|🐟|🍞|🥫|🍪|🥤|❄️|🍯|🌿/g, '').trim()}</span>
                        </div>
                      </SelectItem>
                    ))}
                    <SelectItem value="custom">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Create Custom Category</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="space-y-2">
                  <Input
                    placeholder="Enter your custom category..."
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowCustomCategory(false);
                      setCustomCategory("");
                    }}
                  >
                    Back to Categories
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Storage Location *</Label>
              <Select 
                value={formData.storage_location} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, storage_location: value }))}
              >
                <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="refrigerator">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🧊</span>
                      <span>Refrigerator</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="freezer">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">❄️</span>
                      <span>Freezer</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="pantry">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🏠</span>
                      <span>Pantry</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="counter">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🍽️</span>
                      <span>Counter</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="other">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📦</span>
                      <span>Other</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Purchase Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal border-2 border-emerald-200 focus:border-emerald-500 rounded-xl"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.purchase_date ? format(new Date(formData.purchase_date), "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.purchase_date ? new Date(formData.purchase_date) : undefined}
                    onSelect={(date) => handleDateSelect(date, "purchase_date")}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Expiration Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal border-2 border-emerald-200 focus:border-emerald-500 rounded-xl"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.expiration_date ? format(new Date(formData.expiration_date), "PPP") : "Pick expiration date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.expiration_date ? new Date(formData.expiration_date) : undefined}
                    onSelect={(date) => handleDateSelect(date, "expiration_date")}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-quantity" className="text-base font-semibold">Quantity</Label>
              <Input
                id="edit-quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
                className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl w-32"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 hover:bg-gray-50 rounded-xl py-6"
            >
              Cancel
            </Button>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
              <Button
                type="submit"
                disabled={isSaving || !formData.name || !formData.expiration_date || (!formData.category && !customCategory)}
                className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-bold py-6 rounded-xl transition-all duration-300 shadow-lg"
              >
                <Save className="w-5 h-5 mr-2" />
                {isSaving ? "Saving Changes..." : "Save Changes"}
              </Button>
            </motion.div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
