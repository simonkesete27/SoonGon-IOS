import React from "react";
import { Input } from "@/components/ui/input";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { t, getCategoryName, getStorageName } from "../utils/translations";

export default function SearchBar({ 
  searchTerm, 
  onSearchChange, 
  categoryFilter, 
  onCategoryFilterChange,
  storageFilter,
  onStorageFilterChange,
  onClearFilters
}) {
  const hasFilters = categoryFilter || storageFilter;

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-emerald-100 shadow-lg">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          placeholder={t('search.placeholder')}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl"
        />
      </div>

      <div className="flex gap-2">
        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
          <SelectTrigger className="w-40 border-emerald-200 focus:border-emerald-500 rounded-xl">
            <SelectValue placeholder={t('search.allCategories')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={null}>{t('search.allCategories')}</SelectItem>
            <SelectItem value="fruits">🍎 {getCategoryName('fruits')}</SelectItem>
            <SelectItem value="vegetables">🥕 {getCategoryName('vegetables')}</SelectItem>
            <SelectItem value="dairy">🥛 {getCategoryName('dairy')}</SelectItem>
            <SelectItem value="meat">🥩 {getCategoryName('meat')}</SelectItem>
            <SelectItem value="fish">🐟 {getCategoryName('fish')}</SelectItem>
            <SelectItem value="bakery">🍞 {getCategoryName('bakery')}</SelectItem>
            <SelectItem value="pantry">🥫 {getCategoryName('pantry')}</SelectItem>
            <SelectItem value="snacks">🍪 {getCategoryName('snacks')}</SelectItem>
            <SelectItem value="beverages">🥤 {getCategoryName('beverages')}</SelectItem>
            <SelectItem value="frozen">❄️ {getCategoryName('frozen')}</SelectItem>
            <SelectItem value="condiments">🍯 {getCategoryName('condiments')}</SelectItem>
            <SelectItem value="herbs">🌿 {getCategoryName('herbs')}</SelectItem>
          </SelectContent>
        </Select>

        <Select value={storageFilter} onValueChange={onStorageFilterChange}>
          <SelectTrigger className="w-40 border-emerald-200 focus:border-emerald-500 rounded-xl">
            <SelectValue placeholder={t('search.allStorage')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={null}>{t('search.allStorage')}</SelectItem>
            <SelectItem value="refrigerator">🧊 {getStorageName('refrigerator')}</SelectItem>
            <SelectItem value="freezer">❄️ {getStorageName('freezer')}</SelectItem>
            <SelectItem value="pantry">🏠 {getStorageName('pantry')}</SelectItem>
            <SelectItem value="counter">🍽️ {getStorageName('counter')}</SelectItem>
            <SelectItem value="other">📦 {getStorageName('other')}</SelectItem>
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            variant="outline"
            size="icon"
            onClick={onClearFilters}
            className="border-emerald-200 hover:bg-emerald-50 rounded-xl"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}