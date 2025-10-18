import React from "react";
import { format, differenceInDays, parseISO } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  MapPin, 
  Package, 
  MoreVertical,
  Check,
  AlertTriangle,
  Clock
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { t, getCategoryName, getStorageName } from "../utils/translations";

const categoryIcons = {
  fruits: "🍎",
  vegetables: "🥕",
  dairy: "🥛",
  meat: "🥩",
  fish: "🐟",
  bakery: "🍞",
  pantry: "🥫",
  snacks: "🍪",
  beverages: "🥤",
  frozen: "❄️",
  condiments: "🍯",
  herbs: "🌿",
  other: "📦"
};

const storageColors = {
  refrigerator: "bg-blue-100 text-blue-800",
  freezer: "bg-cyan-100 text-cyan-800",
  pantry: "bg-amber-100 text-amber-800",
  counter: "bg-green-100 text-green-800",
  other: "bg-gray-100 text-gray-800"
};

const ItemCard = React.memo(({ item, onMarkConsumed, onEdit, onDelete, currentUser }) => {
  const today = new Date();
  const expirationDate = parseISO(item.expiration_date);
  const daysUntilExpiration = differenceInDays(expirationDate, today);
  
  const getExpirationStatus = () => {
    if (daysUntilExpiration < 0) return { status: 'expired', color: 'bg-red-500', textColor: 'text-red-700' };
    if (daysUntilExpiration <= 3) return { status: 'expiring', color: 'bg-orange-500', textColor: 'text-orange-700' };
    if (daysUntilExpiration <= 7) return { status: 'warning', color: 'bg-yellow-500', textColor: 'text-yellow-700' };
    return { status: 'fresh', color: 'bg-emerald-500', textColor: 'text-emerald-700' };
  };

  const expirationInfo = getExpirationStatus();

  const getExpirationText = () => {
    if (daysUntilExpiration < 0) return `${t('item.expired')} ${Math.abs(daysUntilExpiration)} ${t('item.daysAgo')}`;
    if (daysUntilExpiration === 0) return t('item.expiresToday');
    if (daysUntilExpiration === 1) return t('item.expiresTomorrow');
    return `${daysUntilExpiration} ${t('item.expiresIn')}`;
  };

  const getExpirationIcon = () => {
    if (daysUntilExpiration < 0) return <AlertTriangle className="w-4 h-4" />;
    if (daysUntilExpiration <= 3) return <Clock className="w-4 h-4" />;
    return <Check className="w-4 h-4" />;
  };

  const OWNER_EMAIL = 'simonkesete27@gmail.com';
  const canEdit = currentUser && (item.created_by === currentUser.email || currentUser.email === OWNER_EMAIL);

  return (
    <div className={`relative ${item.is_consumed ? 'opacity-60' : ''}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 bg-white">
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="text-2xl">{categoryIcons[item.category] || categoryIcons.other}</div>
              <div>
                <h3 className={`font-semibold text-gray-900 ${item.is_consumed ? 'line-through' : ''}`}>
                  {item.name}
                </h3>
                {item.brand && (
                  <p className="text-sm text-gray-500">{item.brand}</p>
                )}
                {currentUser && currentUser.email === OWNER_EMAIL && item.created_by !== OWNER_EMAIL && (
                  <p className="text-xs text-purple-600 font-semibold mt-1">
                    👤 {item.created_by}
                  </p>
                )}
              </div>
            </div>
            {canEdit && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onMarkConsumed(item)}>
                    <Check className="w-4 h-4 mr-2" />
                    {item.is_consumed ? t('item.markUnconsumed') : t('item.markConsumed')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(item)}>
                    {t('item.editItem')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDelete(item)} className="text-red-600">
                    {t('item.deleteItem')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-lg mb-3 ${
            expirationInfo.status === 'expired' ? 'bg-red-50' :
            expirationInfo.status === 'expiring' ? 'bg-orange-50' :
            expirationInfo.status === 'warning' ? 'bg-yellow-50' : 'bg-emerald-50'
          }`}>
            <div className={`w-2 h-2 rounded-full ${expirationInfo.color}`} />
            <span className={`text-sm font-medium ${expirationInfo.textColor}`}>
              {getExpirationText()}
            </span>
            {getExpirationIcon()}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>{t('item.expires')}: {format(expirationDate, "MMM d, yyyy")}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-gray-400" />
              <Badge className={`${storageColors[item.storage_location]} text-xs`}>
                {getStorageName(item.storage_location)}
              </Badge>
            </div>

            {item.quantity > 1 && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Package className="w-4 h-4" />
                <span>{t('item.quantity')}: {item.quantity}</span>
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100">
            <Badge variant="outline" className="text-xs">
              {item.source === 'barcode' ? '📱 ' + t('item.scanned') :
               item.source === 'photo' ? '📷 ' + t('item.photo') :
               item.source === 'voice' ? '🎤 ' + t('item.voice') : '✋ ' + t('item.manual')}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

ItemCard.displayName = 'ItemCard';

export default ItemCard;