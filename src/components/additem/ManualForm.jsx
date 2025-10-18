import React, { useState } from "react";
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
import { t, getCategoryName, getStorageName } from "../utils/translations";

const CATEGORIES = [
  { value: "fruits", emoji: "🍎" },
  { value: "vegetables", emoji: "🥕" },
  { value: "dairy", emoji: "🥛" },
  { value: "meat", emoji: "🥩" },
  { value: "fish", emoji: "🐟" },
  { value: "bakery", emoji: "🍞" },
  { value: "pantry", emoji: "🥫" },
  { value: "snacks", emoji: "🍪" },
  { value: "beverages", emoji: "🥤" },
  { value: "frozen", emoji: "❄️" },
  { value: "condiments", emoji: "🍯" },
  { value: "herbs", emoji: "🌿" },
];

const STORAGE_LOCATIONS = [
  { value: "refrigerator", emoji: "🧊" },
  { value: "freezer", emoji: "❄️" },
  { value: "pantry", emoji: "🏠" },
  { value: "counter", emoji: "🍽️" },
  { value: "other", emoji: "📦" },
];

export default function ManualForm({ onSubmit, isLoading, initialData }) {
  const [formData, setFormData] = useState(initialData || {
    name: "",
    category: "",
    expiration_date: "",
    purchase_date: format(new Date(), "yyyy-MM-dd"),
    storage_location: "pantry",
    brand: "",
    quantity: 1,
    source: "manual"
  });
  const [customCategory, setCustomCategory] = useState("");
  const [showCustomCategory, setShowCustomCategory] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      category: showCustomCategory ? customCategory : formData.category
    };
    onSubmit(finalData);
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
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="name" className="text-lg font-semibold text-gray-700">
            {t('form.name')} *
          </Label>
          <Input
            id="name"
            placeholder="e.g., Organic Honeycrisp Apples"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
            className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="brand" className="text-lg font-semibold text-gray-700">
            {t('form.brand')} ({t('form.optional')})
          </Label>
          <Input
            id="brand"
            placeholder="e.g., Dole, Organic Valley"
            value={formData.brand}
            onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
            className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="category" className="text-lg font-semibold text-gray-700">
            {t('form.category')} *
          </Label>
          {!showCustomCategory ? (
            <Select 
              value={formData.category} 
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm">
                <SelectValue placeholder={t('form.chooseCategory')} />
              </SelectTrigger>
              <SelectContent className="max-h-80">
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value} className="text-lg p-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{cat.emoji}</span>
                      <span>{getCategoryName(cat.value)}</span>
                    </div>
                  </SelectItem>
                ))}
                <SelectItem value="custom" className="text-lg p-3 font-semibold text-emerald-700">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    <span>{t('form.customCategory')}</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <div className="space-y-2">
              <Input
                placeholder={t('form.customCategory')}
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowCustomCategory(false);
                  setCustomCategory("");
                }}
                className="text-gray-600"
              >
                {t('form.backToCategories')}
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <Label htmlFor="storage" className="text-lg font-semibold text-gray-700">
            {t('form.storage')} *
          </Label>
          <Select 
            value={formData.storage_location} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, storage_location: value }))}
          >
            <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STORAGE_LOCATIONS.map((storage) => (
                <SelectItem key={storage.value} value={storage.value} className="text-lg p-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{storage.emoji}</span>
                    <span>{getStorageName(storage.value)}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label className="text-lg font-semibold text-gray-700">{t('form.purchaseDate')}</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm"
              >
                <CalendarIcon className="mr-3 h-5 w-5" />
                {formData.purchase_date ? format(new Date(formData.purchase_date), "PPP") : t('form.pickDate')}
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

        <div className="space-y-3">
          <Label className="text-lg font-semibold text-gray-700">{t('form.expirationDate')} *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm"
              >
                <CalendarIcon className="mr-3 h-5 w-5" />
                {formData.expiration_date ? format(new Date(formData.expiration_date), "PPP") : t('form.pickExpirationDate')}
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

        <div className="space-y-3 md:col-span-2">
          <Label htmlFor="quantity" className="text-lg font-semibold text-gray-700">{t('form.quantity')}</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
            className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl text-lg p-4 shadow-sm w-32"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading || !formData.name || !formData.expiration_date || (!formData.category && !customCategory)}
        className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-6 rounded-2xl transition-all duration-300 shadow-lg text-xl"
      >
        <Save className="w-6 h-6 mr-3" />
        {isLoading ? t('common.loading') : t('button.addToPantry')}
      </Button>
    </form>
  );
}