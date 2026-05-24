/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Building2, Car, MapPin, Eye, Heart, Calendar } from 'lucide-react';
import { Ad } from '../types';

interface AdCardProps {
  key?: any;
  ad: Ad;
  onSelect: (ad: Ad) => void;
  isSaved: boolean;
  onToggleSave: (adId: string, e?: React.MouseEvent) => void;
  onOpenChat: (ad: Ad, e?: React.MouseEvent) => void;
}

// Helpers for formatted Persian numbers and prices
export function formatPersianNumber(num: number | string): string {
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num
    .toString()
    .replace(/\d/g, (x) => farsiDigits[parseInt(x)]);
}

export function formatPrice(price: number): string {
  if (price === 0) return 'توافقی';
  return formatPersianNumber(price.toLocaleString('fa-IR')) + ' تومان';
}

export function formatPriceCompact(price: number): string {
  if (!price || price === 0) return 'توافقی';
  if (price >= 1_000_000_000) {
    const b = price / 1_000_000_000;
    return `${formatPersianNumber(Number(b.toFixed(2)))} میلیارد تومان`;
  }
  if (price >= 1_000_000) {
    const m = price / 1_000_000;
    return `${formatPersianNumber(Number(m.toFixed(0)))} میلیون تومان`;
  }
  return formatPrice(price);
}

export default function AdCard({ ad, onSelect, isSaved, onToggleSave, onOpenChat }: AdCardProps) {
  
  // Format Date to relative Persian or simple format
  const formattedDate = new Date(ad.createdAt).toLocaleDateString('fa-IR', {
    month: 'short',
    day: 'numeric'
  });

  return (
    <div 
      onClick={() => onSelect(ad)}
      className="group relative flex flex-col h-full bg-white border-3 border-slate-900 rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#0f172a] hover:shadow-[7px_7px_0px_0px_#0f172a] hover:-translate-y-1 transition-all duration-200 cursor-pointer"
      id={`ad_card_${ad.id}`}
    >
      {/* Listing image section */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 border-b-3 border-slate-900">
        <img
          src={ad.images[0] || 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80'}
          alt={ad.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Toggle Save Heart */}
        <button
          onClick={(e) => onToggleSave(ad.id, e)}
          id={`save_toggle_${ad.id}`}
          className="absolute top-3 right-3 p-1.5 rounded-full border-2 border-slate-900 bg-white text-slate-800 hover:scale-110 active:scale-95 transition-all text-rose-500 shadow-sm"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-600' : 'text-slate-800'}`} />
        </button>

        {/* Category & Type Badge */}
        <span className={`absolute bottom-3 right-3 text-2xs font-extrabold px-2.5 py-1 rounded-md border-2 border-slate-900 flex items-center gap-1 shadow-sm ${
          ad.type === 'estate' ? 'bg-[#F59E0B] text-slate-950' : 'bg-slate-700 text-white'
        }`}>
          {ad.type === 'estate' ? <Building2 className="w-3 h-3" /> : <Car className="w-3 h-3" />}
          {ad.category}
        </span>

        {/* Status Overlay Badges */}
        {ad.status !== 'approved' && (
          <span className={`absolute top-3 left-3 text-[10px] font-black px-2 py-0.5 rounded border-2 border-slate-900 shadow-sm ${
            ad.status === 'pending' ? 'bg-orange-400 text-slate-950' :
            ad.status === 'sold' ? 'bg-emerald-500 text-white' :
            'bg-slate-400 text-white'
          }`}>
            {ad.status === 'pending' ? 'در انتظار تایید ادمین' :
             ad.status === 'sold' ? 'فروخته شد (منقضی)' : 'پایان یافته'}
          </span>
        )}
      </div>

      {/* Details info section */}
      <div className="flex flex-col flex-1 p-4">
        {/* Title */}
        <h3 className="font-extrabold text-sm text-slate-900 mb-2.5 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
          {ad.title}
        </h3>

        {/* Attributes row */}
        <div className="flex flex-wrap gap-2 mb-3.5">
          {ad.type === 'estate' ? (
            <>
              {ad.attributes.area && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  {formatPersianNumber(ad.attributes.area)} متر مربع
                </span>
              )}
              {ad.attributes.rooms && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  {formatPersianNumber(ad.attributes.rooms)} خوابه
                </span>
              )}
              {ad.attributes.year && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  ساخت {formatPersianNumber(ad.attributes.year)}
                </span>
              )}
            </>
          ) : (
            <>
              {ad.attributes.year && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  مدل {formatPersianNumber(ad.attributes.year)}
                </span>
              )}
              {ad.attributes.mileage !== undefined && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  {ad.attributes.mileage === 0 ? 'صفر کیلومتر' : `${formatPersianNumber(ad.attributes.mileage.toLocaleString('fa-IR'))} کیلومتر`}
                </span>
              )}
              {ad.attributes.color && (
                <span className="text-[10px] font-bold px-2 py-0.5 border border-slate-300 rounded-md bg-slate-50 text-slate-600">
                  {ad.attributes.color}
                </span>
              )}
            </>
          )}
        </div>

        {/* Pricing details */}
        <div className="mt-auto border-t-2 border-dashed border-slate-200 pt-3 flex flex-col gap-1.5">
          {ad.dealType === 'rent' ? (
            <div className="flex flex-col gap-0.5 justify-start text-xs font-bold text-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium text-[10px]">رهن ودیعه:</span>
                <span className="text-slate-900">{formatPriceCompact(ad.mortgage || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium text-[10px]">اجاره ماهیانه:</span>
                <span className="text-emerald-700">{formatPriceCompact(ad.rent || 0)}</span>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-semibold text-[10px]">
                {ad.dealType === 'exchange' ? 'معاوضه با:' : 'قیمت کل:'}
              </span>
              <span className="text-sm font-black text-emerald-700">
                {formatPriceCompact(ad.price)}
              </span>
            </div>
          )}

          {/* Location & Relative Time & views */}
          <div className="flex items-center justify-between mt-1 text-[10px] text-slate-500 font-semibold">
            <span className="flex items-center gap-0.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {ad.location}
            </span>
            <span className="flex items-center gap-0.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-0.5 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
              <Eye className="w-3 h-3 text-slate-400" />
              {formatPersianNumber(ad.views)}
            </span>
          </div>
        </div>
      </div>

      {/* Immediate dynamic CTA button for intermediation */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex gap-2">
        <button
          onClick={(e) => onOpenChat(ad, e)}
          id={`card_chat_btn_${ad.id}`}
          className="flex-1 text-center py-2 rounded-md border-2 border-slate-900 bg-white hover:bg-[#F59E0B] select-all cursor-pointer font-extrabold text-[11px] text-slate-950 transition-colors shadow-sm"
        >
          شروع گفتگو با کارگذار آگهی
        </button>
      </div>
    </div>
  );
}
