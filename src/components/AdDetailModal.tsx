/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Building2, Car, MapPin, Eye, Calendar, Heart, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import { Ad } from '../types';
import { formatPersianNumber, formatPrice } from './AdCard';

interface AdDetailModalProps {
  ad: Ad | null;
  onClose: () => void;
  onOpenChat: (ad: Ad) => void;
  isSaved: boolean;
  onToggleSave: (adId: string) => void;
}

export default function AdDetailModal({
  ad,
  onClose,
  onOpenChat,
  isSaved,
  onToggleSave
}: AdDetailModalProps) {
  if (!ad) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Format creation date
  const formattedDate = new Date(ad.createdAt).toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs select-none">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white neo-border rounded-2xl neo-shadow-lg flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="ad_detail_modal_container"
      >
        {/* Header bar and close */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-white border-b-3 border-slate-900">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-black px-2.5 py-1 rounded-md border-2 border-slate-900 ${
              ad.type === 'estate' ? 'bg-[#F59E0B]' : 'bg-slate-700 text-white'
            }`}>
              {ad.type === 'estate' ? 'املاک گلپایگان' : 'خودرو گلپایگان'}
            </span>
            <span className="text-xs text-slate-500 font-bold">شناسه آگهی: {formatPersianNumber(ad.id.replace('ad-', 'GN-'))}</span>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Heart save */}
            <button
              onClick={() => onToggleSave(ad.id)}
              className="p-1.5 rounded-full border-2 border-slate-900 bg-[#F8FAF9] text-slate-800 hover:bg-slate-100 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-600' : 'text-slate-800'}`} />
            </button>
            {/* Direct Close */}
            <button
              onClick={onClose}
              id="close_detail_modal_btn"
              className="p-1.5 rounded-full border-2 border-slate-900 bg-slate-100 hover:bg-slate-200 text-slate-900 hover:rotate-90 transition-transform cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left/Top Section: Media gallery */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden neo-border bg-slate-100">
                <img
                  src={ad.images[activeImageIndex] || 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80'}
                  alt={ad.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnails list */}
              {ad.images.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {ad.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 aspect-video rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                        activeImageIndex === idx 
                          ? 'border-emerald-600 ring-2 ring-emerald-500/25 scale-95' 
                          : 'border-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Intermediary notification Banner */}
              <div className="neo-border rounded-xl bg-amber-50 p-4 border-amber-300 shadow-sm flex flex-col gap-2">
                <div className="flex items-center gap-2 font-black text-xs text-amber-800">
                  <ShieldCheck className="w-4.5 h-4.5 text-amber-600 stroke-[2.5]" />
                  <span>خط مشی معامله امن و واسطه‌گری گلپا-نست</span>
                </div>
                <p className="text-[11px] leading-relaxed text-amber-900 font-bold">
                  کاربر گرامی، جهت صیانت از سلامت معامله و حذف دلالان، اطلاعات تماس مستقیم فروشنده پنهان گردیده است. خرید، قیمت نهایی و هماهنگی جهت بازدید حضوری کاملاً رایگان و زیر نظر کارشناس کارگزاری گلپا-نست مستقر در شعبه گلپایگان صورت می‌گیرد.
                </p>
              </div>
            </div>

            {/* Right/Bottom Section: Details list */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h1 className="text-lg sm:text-xl font-black text-slate-900 mb-3 leading-snug">
                  {ad.title}
                </h1>

                {/* Subtitle / location / views */}
                <div className="flex flex-wrap gap-y-2 items-center text-[10px] text-slate-500 font-bold mb-4 border-b pb-4 border-slate-200">
                  <span className="flex items-center gap-1 pl-3 border-l border-slate-200">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    گلپایگان، {ad.location}
                  </span>
                  <span className="flex items-center gap-1 px-3 border-l border-slate-200">
                    <Calendar className="w-4 h-4" />
                    انتشار: {formattedDate}
                  </span>
                  <span className="flex items-center gap-1 pr-3">
                    <Eye className="w-4 h-4" />
                    {formatPersianNumber(ad.views + 12)} بازدید
                  </span>
                </div>

                {/* Financial overview */}
                <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-xl mb-5 shadow-sm">
                  {ad.dealType === 'rent' ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[#64748B] text-xs font-bold">رهن ودیعه مسکن:</span>
                        <span className="text-sm font-black text-slate-800">{formatPrice(ad.mortgage || 0)}</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-200 pt-2">
                        <span className="text-[#64748B] text-xs font-bold">اجاره ماهیانه:</span>
                        <span className="text-base font-black text-emerald-700">{formatPrice(ad.rent || 0)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B] text-xs font-semibold">
                        {ad.dealType === 'exchange' ? 'پیشنهاد معاوضه با:' : 'قیمت کل نقدی:'}
                      </span>
                      <span className="text-base font-black text-emerald-700">
                        {formatPrice(ad.price)}
                      </span>
                    </div>
                  )}
                  {ad.price > 0 && ad.dealType !== 'rent' && (
                    <div className="text-[10px] text-slate-400 font-semibold text-left mt-1.5">
                      (معادل {formatPersianNumber(Math.round(ad.price / 10))} ریال)
                    </div>
                  )}
                </div>

                {/* Specs sheets bento */}
                <div className="mb-5">
                  <h3 className="font-extrabold text-xs text-slate-800 mb-2.5">مشخصات فنی و ثبتی:</h3>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-700">
                    
                    {ad.type === 'estate' ? (
                      <>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">متراژ زمین/بنا:</span>
                          <span className="text-slate-850 font-black">{formatPersianNumber(ad.attributes.area || '—')} متر</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">اتاق خواب:</span>
                          <span className="text-slate-850 font-black">{formatPersianNumber(ad.attributes.rooms || '—')} خوابه</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">سال ساخت ملک:</span>
                          <span className="text-slate-850 font-black">{formatPersianNumber(ad.attributes.year || '—')}</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">محدوده شهری:</span>
                          <span className="text-[#059669] font-black">{ad.location}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">سال تولید:</span>
                          <span className="text-slate-850 font-black">{formatPersianNumber(ad.attributes.year || '—')}</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">کارکرد خودرو:</span>
                          <span className="text-slate-850 font-black">
                            {ad.attributes.mileage === 0 ? 'صفر کیلومتر' : `${formatPersianNumber(ad.attributes.mileage?.toLocaleString('fa-IR') || '—')} کیلومتر`}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">رنگ بدنه:</span>
                          <span className="text-slate-850 font-black">{ad.attributes.color || '—'}</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">سوخت / گیربکس:</span>
                          <span className="text-slate-850 font-black">{ad.attributes.fuel || '—'} / {ad.attributes.gearbox || '—'}</span>
                        </div>
                        <div className="flex items-center justify-between col-span-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-400">وضعیت شاسی و موتور:</span>
                          <span className="text-slate-800 font-extrabold text-[10px]">
                            موتور: {ad.attributes.engineStatus || '—'} | شاسی: {ad.attributes.chassisStatus || '—'}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Description details */}
                <div className="mb-6">
                  <h3 className="font-extrabold text-xs text-slate-800 mb-2">توضیحات تکمیلی آگهی‌دهنده:</h3>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed bg-slate-50 border border-slate-200 p-4 rounded-xl text-justify max-h-40 overflow-y-auto">
                    {ad.description}
                  </p>
                </div>
              </div>

              {/* Direct active buttons footer inside modal */}
              <div className="flex gap-2 border-t pt-4 border-slate-200">
                <button
                  onClick={() => onOpenChat(ad)}
                  id="direct_modal_chat_btn"
                  className="flex-1 neo-btn bg-[#F59E0B] hover:bg-amber-600 cursor-pointer text-slate-950 py-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4.5 h-4.5" />
                  <span>ارتباط مستقیم آنلاین با کارشناس گلپا-نست</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
