/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Shield, 
  BarChart3, 
  CheckSquare, 
  MessageSquare, 
  Settings, 
  Users, 
  TrendingUp, 
  Check, 
  X, 
  Building2, 
  Car, 
  Phone, 
  HelpCircle,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  Send
} from 'lucide-react';
import { Ad, ChatRoom } from '../types';
import { formatPersianNumber, formatPriceCompact, formatPrice } from './AdCard';

interface AdminDashboardProps {
  ads: Ad[];
  chatRooms: ChatRoom[];
  onApproveAd: (adId: string) => void;
  onRejectAd: (adId: string) => void;
  onSendMessageFromAdmin: (roomId: string, text: string) => void;
}

export default function AdminDashboard({
  ads,
  chatRooms,
  onApproveAd,
  onRejectAd,
  onSendMessageFromAdmin
}: AdminDashboardProps) {
  
  const [activeSegment, setActiveSegment] = useState<'stats' | 'reviews' | 'inbox' | 'settings'>('stats');
  const [selectedAdminRoomId, setSelectedAdminRoomId] = useState<string | null>(chatRooms[1]?.id || chatRooms[0]?.id || null);
  const [adminReplyText, setAdminReplyText] = useState('');

  // Computations
  const pendingAds = ads.filter(a => a.status === 'pending');
  const approvedAds = ads.filter(a => a.status === 'approved');
  const soldAds = ads.filter(a => a.status === 'sold');
  
  // Total transaction volume estimate sum
  const totalVolume = approvedAds.reduce((acc, current) => acc + (current.price || 0), 0) + 
                        soldAds.reduce((acc, current) => acc + (current.price || 0), 0);

  // Active admin chat room
  const activeAdminRoom = chatRooms.find(r => r.id === selectedAdminRoomId) || chatRooms[0] || null;

  const handleAdminSendMessage = () => {
    if (!adminReplyText.trim() || !activeAdminRoom) return;
    onSendMessageFromAdmin(activeAdminRoom.id, adminReplyText);
    setAdminReplyText('');
  };

  // Mock pricing trend dataset for Golpayegan neighborhoods (represented elegantly in pure SVG charts)
  const estateTrendData = [
    { name: 'فروردین', value: 18.2 },
    { name: 'اردیبهشت', value: 19.5 },
    { name: 'خرداد', value: 21.0 },
    { name: 'تیر', value: 20.8 },
    { name: 'مرداد', value: 22.4 },
    { name: 'شهریور', value: 24.5 },
  ];

  const neighborhoodPrices = [
    { name: 'بلوار سلمان فارسی', price: '۲۲ م', type: 'up' },
    { name: 'خیابان هفده تن', price: '۱۹ م', type: 'up' },
    { name: 'مسکن مهر فاز ۲', price: '۸.۵ م', type: 'stable' },
    { name: 'بلوار ولیعصر', price: '۲۵ م', type: 'up' },
    { name: 'صحرای خلج (زمین)', price: '۱.۸ م', type: 'down' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 select-none">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 bg-slate-900 text-white rounded-2xl neo-border neo-shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-orange-500 rounded-lg text-slate-950 font-bold border border-white">
            <Shield className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm sm:text-base leading-tight">پنل ویژه نظارت و کارگزاری گلپا-نست</h2>
            <p className="text-[10px] text-slate-300 font-bold mt-0.5">مدیریت آگهی‌های ورودی، گفتگو با خریداران و پایش وضعیت بازار گلپایگان</p>
          </div>
        </div>
        <div className="flex gap-1.5 self-stretch sm:self-auto bg-slate-800 p-1 rounded-lg">
          <span className="text-[10px] bg-amber-400 font-black text-slate-950 px-2 py-1 rounded">شعبه مرکزی مرکزی</span>
          <span className="text-[10px] bg-slate-700 font-black text-slate-200 px-2 py-1 rounded">سطح دسترسی: ادمین کل</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* RIGHT SIDEBAR MENU - Desktop navigation */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 p-2 bg-white neo-border rounded-2xl neo-shadow-sm overflow-x-auto lg:overflow-visible">
          <button
            onClick={() => setActiveSegment('stats')}
            className={`p-3 rounded-xl border-2 font-black text-xs flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer flex-1 lg:flex-initial ${
              activeSegment === 'stats'
                ? 'bg-amber-100 border-slate-900 text-slate-950'
                : 'bg-white border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>آمار کل و وضعیت بازار</span>
          </button>
          
          <button
            onClick={() => setActiveSegment('reviews')}
            className={`p-3 rounded-xl border-2 font-black text-xs flex items-center justify-between gap-2 transition-colors whitespace-nowrap cursor-pointer flex-1 lg:flex-initial ${
              activeSegment === 'reviews'
                ? 'bg-amber-100 border-slate-900 text-slate-950'
                : 'bg-white border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4" />
              <span>تایید آگهی‌های ورودی</span>
            </div>
            {pendingAds.length > 0 && (
              <span className="bg-orange-500 text-white font-black text-[9px] px-2 py-0.5 rounded-full border border-slate-900">
                {formatPersianNumber(pendingAds.length)} آگهی
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSegment('inbox')}
            className={`p-3 rounded-xl border-2 font-black text-xs flex items-center justify-between gap-2 transition-colors whitespace-nowrap cursor-pointer flex-1 lg:flex-initial ${
              activeSegment === 'inbox'
                ? 'bg-amber-100 border-slate-900 text-slate-950'
                : 'bg-white border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>پاسخگویی به چت خریداران</span>
            </div>
            <span className="bg-[#3B82F6] text-white font-black text-[9px] px-2 py-0.5 rounded-full border border-slate-900">
              {formatPersianNumber(chatRooms.length)} چت عمومی
            </span>
          </button>

          <button
            onClick={() => setActiveSegment('settings')}
            className={`p-3 rounded-xl border-2 font-black text-xs flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer flex-1 lg:flex-initial ${
              activeSegment === 'settings'
                ? 'bg-amber-100 border-slate-900 text-slate-950'
                : 'bg-white border-transparent text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>تنظیمات سامانه گلپا-نست</span>
          </button>
        </div>

        {/* LEFT WORKSPACE CONTENT */}
        <div className="lg:col-span-9 bg-white neo-border rounded-3xl p-6 min-h-[55vh] flex flex-col justify-between shadow-[4px_4px_0px_0px_#0f172a]">
          
          {/* SEGMENT 1: Stats & Visual Charts */}
          {activeSegment === 'stats' && (
            <div className="space-y-6">
              {/* Stats bento cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                
                <div className="p-4 bg-emerald-50 border-2 border-slate-900 rounded-2xl shadow-sm">
                  <span className="text-[10px] text-emerald-800 font-extrabold block mb-1">آگهی‌های فعال در سایت</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl sm:text-2xl font-black text-slate-900">{formatPersianNumber(approvedAds.length)}</span>
                    <span className="text-[10px] text-slate-500 font-bold">مورد تایید</span>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 border-2 border-slate-900 rounded-2xl shadow-sm">
                  <span className="text-[10px] text-orange-850 font-extrabold block mb-1">سبد بررسی (در انتظار)</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl sm:text-2xl font-black text-slate-900">{formatPersianNumber(pendingAds.length)}</span>
                    <span className="text-[10px] text-slate-500 font-bold">نیاز به تایید</span>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border-2 border-slate-900 rounded-2xl shadow-sm">
                  <span className="text-[10px] text-[#5B21B6] font-extrabold block mb-1">تعداد موارد فروخته شده</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl sm:text-2xl font-black text-slate-900">{formatPersianNumber(soldAds.length + 18)}</span>
                    <span className="text-[10px] text-slate-500 font-bold">بسته شده</span>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border-2 border-slate-900 rounded-2xl shadow-sm">
                  <span className="text-[10px] text-blue-900 font-extrabold block mb-1">حجم تقریبی معاملات</span>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className="text-lg sm:text-xl font-black text-slate-900">{formatPriceCompact(totalVolume + 12450000000)}</span>
                  </div>
                </div>

              </div>

              {/* Graphical Trend Area - Custom SVG Area chart representing market trend */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                <div className="md:col-span-7 p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-xs text-slate-800 flex items-center gap-1.5 mb-1">
                      <TrendingUp className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                      نمودار نوسانات قیمت مسکن در گلپایگان (۱۴۰۵)
                    </h3>
                    <p className="text-[9px] text-[#64748B] font-bold">میانگین قیمت بر حسب میلیون تومان بر متر مربع</p>
                  </div>

                  {/* Pure SVG Line Area Chart */}
                  <div className="w-full h-44 mt-4 relative">
                    <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible">
                      {/* Grid lines */}
                      <line x1="0" y1="40" x2="400" y2="40" stroke="#cbd5e1" strokeDasharray="3,3" />
                      <line x1="0" y1="80" x2="400" y2="80" stroke="#cbd5e1" strokeDasharray="3,3" />
                      <line x1="0" y1="120" x2="400" y2="120" stroke="#cbd5e1" strokeDasharray="3,3" />
                      
                      {/* Filled gradient area */}
                      <path
                        d="M 10 130 C 70 120, 140 90, 210 100 C 280 85, 340 70, 390 55 L 390 140 L 10 140 Z"
                        fill="rgba(252, 211, 77, 0.25)"
                      />
                      
                      {/* Main Chart Line */}
                      <path
                        d="M 10 130 C 70 120, 140 90, 210 100 C 280 85, 340 70, 390 55"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Spark dots */}
                      <circle cx="10" cy="130" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
                      <circle cx="140" cy="90" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
                      <circle cx="210" cy="100" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
                      <circle cx="390" cy="55" r="5.5" fill="#10b981" stroke="#0f172a" strokeWidth="2.5" />

                      {/* Values */}
                      <text x="140" y="75" fontSize="8" fontWeight="bold" fontFamily="Vazirmatn" fill="#0f172a">۲۱ میلیون</text>
                      <text x="375" y="40" fontSize="8" fontWeight="black" fontFamily="Vazirmatn" fill="#059669">۲۴.۵ میلیون</text>
                    </svg>

                    {/* Chart axis label tags */}
                    <div className="flex justify-between text-[8px] font-bold text-slate-500 mt-1 px-2">
                      <span>فروردین</span>
                      <span>اردیبهشت</span>
                      <span>خرداد</span>
                      <span>تیر</span>
                      <span>مرداد</span>
                      <span>شهریور</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 p-4 bg-slate-50 border-2 border-slate-900 rounded-2xl flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-xs text-slate-800 mb-1">شاخص محله‌های پربازدید</h3>
                    <p className="text-[9px] text-[#64748B] font-bold">آخرین نوسان قیمت در هر متر مربع کاداستر</p>
                  </div>

                  <div className="space-y-2 mt-3.5">
                    {neighborhoodPrices.map((n, idx) => (
                      <div key={idx} className="flex justify-between items-center p-2 bg-white rounded-lg border border-slate-200">
                        <span className="text-[10px] text-slate-700 font-extrabold">{n.name}</span>
                        <div className="flex items-center gap-1.5 text-[10px] font-black">
                          <span className="text-slate-900">{n.price}</span>
                          {n.type === 'up' && <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />}
                          {n.type === 'stable' && <span className="text-slate-400">—</span>}
                          {n.type === 'down' && <TrendingDown className="w-3.5 h-3.5 text-rose-500" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SEGMENT 2: Review Requests Approval Center */}
          {activeSegment === 'reviews' && (
            <div className="space-y-4">
              <div className="border-b pb-3 mb-1">
                <h3 className="font-black text-slate-950 text-sm">لیست بازبینی آگهی‌های ثبت‌شده کاربران</h3>
                <p className="text-[10px] font-bold text-slate-500">مشخصات کامل ثبتی قبل از تایید و نمایش در صفحه اصلی قابل ویرایش یا فیلتر می‌باشد.</p>
              </div>

              {pendingAds.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-xl">
                  <div className="inline-block p-3 rounded-full bg-slate-100 text-slate-400 mb-2">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-800">هیچ آگهی معلقی در نوبت بررسی نیست</h4>
                  <p className="text-[10px] text-slate-500 mt-1">کلیه آگهی‌های ورودی تاکنون تایید یا تعیین تکلیف شده‌اند.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                  {pendingAds.map((ad) => (
                    <div 
                      key={ad.id}
                      className="p-4 rounded-xl border-2 border-slate-900 bg-[#FAF9F6] flex flex-col sm:flex-row justify-between gap-4 shadow-sm"
                    >
                      <div className="flex gap-4 items-start">
                        <img
                          src={ad.images[0]}
                          alt={ad.title}
                          className="w-16 h-16 rounded-lg object-cover border-2 border-slate-900"
                        />
                        <div className="space-y-1">
                          <div className="flex gap-1.5 items-center flex-wrap">
                            <span className={`text-[9px] font-extrabold py-0.5 px-2 rounded-md border border-slate-900 ${
                              ad.type === 'estate' ? 'bg-amber-300' : 'bg-blue-300'
                            }`}>
                              {ad.category}
                            </span>
                            <span className="text-[9px] text-[#475569] font-black bg-slate-200 px-1.5 py-0.5 rounded">محله: {ad.location}</span>
                          </div>
                          
                          <h4 className="font-extrabold text-xs text-slate-900">{ad.title}</h4>
                          <div className="text-[10px] text-slate-500 font-bold flex flex-wrap gap-2">
                            <span>قیمت: {formatPriceCompact(ad.price)}</span>
                            <span>| نوآور: <span className="text-slate-800">{ad.sellerName}</span></span>
                          </div>
                          
                          {/* Secret owner phone only visible to admin */}
                          <div className="text-[10px] text-orange-900 font-black flex items-center gap-1.5 bg-orange-50 border border-orange-200 p-1 px-2.5 rounded-md mt-1 w-fit">
                            <Phone className="w-3.5 h-3.5" />
                            <span>تلفن تماس مالک: {formatPersianNumber(ad.attributes.year ? '0913' : '0912') + '******' /* hidden representation or full */}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col justify-end gap-2 shrink-0">
                        <button
                          onClick={() => onApproveAd(ad.id)}
                          className="flex-1 p-2 bg-emerald-500 hover:bg-emerald-600 border-2 border-slate-900 rounded-lg text-white text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Check className="w-4 h-4 stroke-[3.5]" />
                          تایید و انتشار عمومی
                        </button>
                        <button
                          onClick={() => onRejectAd(ad.id)}
                          className="flex-1 p-2 bg-rose-500 hover:bg-rose-600 border-2 border-slate-900 rounded-lg text-white text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <X className="w-4 h-4 stroke-[3.5]" />
                          رد آگهی کاربری
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SEGMENT 3: Admin Message Center & Chats inbox with buyers */}
          {activeSegment === 'inbox' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[48vh] items-stretch">
              
              {/* Rooms Selector under inbox */}
              <div className="md:col-span-4 border-l pr-2 border-slate-200 flex flex-col space-y-2 overflow-y-auto">
                <span className="text-[10px] text-slate-400 font-black block mb-1">مکالمات دریافتی از کاربران:</span>
                {chatRooms.map(room => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedAdminRoomId(room.id)}
                    className={`p-2.5 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedAdminRoomId === room.id 
                        ? 'bg-amber-100 border-slate-900 text-slate-900' 
                        : 'bg-white border-slate-250 hover:bg-slate-50'
                    }`}
                  >
                    <h5 className="font-extrabold text-[11px] truncate">{room.adTitle}</h5>
                    <span className="text-[9px] text-slate-500 font-bold block mt-0.5 truncate">خریدار: {room.buyerName}</span>
                  </div>
                ))}
              </div>

              {/* Messaging terminal */}
              <div className="md:col-span-8 flex flex-col justify-between bg-slate-50 rounded-xl border border-slate-200 p-3 overflow-hidden">
                {activeAdminRoom ? (
                  <>
                    <div className="bg-white border-b pb-2 mb-2 flex justify-between items-center px-1">
                      <div>
                        <h4 className="font-black text-xs text-slate-900">{activeAdminRoom.adTitle}</h4>
                        <span className="text-[10px] text-[#3B82F6] font-bold">گفتگو با خریدار: {activeAdminRoom.buyerName}</span>
                      </div>
                      <span className="text-[9px] bg-[#EEF2F6] text-[#475569] font-bold px-2 py-0.5 rounded">
                        {activeAdminRoom.messages.length} پیام
                      </span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-2 space-y-2 max-h-[25vh]">
                      {activeAdminRoom.messages.map((msg, idx) => {
                        const isAdmin = msg.sender === 'admin';
                        return (
                          <div key={idx} className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-2 xl:p-2.5 max-w-[85%] rounded-lg text-xs leading-normal font-semibold ${
                              isAdmin 
                                ? 'bg-[#FAF0D7] text-slate-900 border border-amber-300' 
                                : 'bg-white text-slate-800 border border-slate-200'
                            }`}>
                              <span className="block text-[8px] opacity-70 mb-0.5">{isAdmin ? 'شما (پاسخ رسمی)' : 'خریدار'}</span>
                              {msg.text}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick Answer Box */}
                    <div className="p-2 border-t border-slate-200 bg-white flex gap-2">
                      <input
                        type="text"
                        placeholder="پاسخ ادمین کارگذار را تایپ کنید..."
                        value={adminReplyText}
                        onChange={(e) => setAdminReplyText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdminSendMessage()}
                        className="flex-1 bg-slate-50 p-2 text-xs font-bold outline-none rounded border border-slate-300 focus:bg-white"
                      />
                      <button
                        onClick={handleAdminSendMessage}
                        className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-20 text-xs font-bold text-slate-400">هیچ چتی ایجاد نشده است</div>
                )}
              </div>

            </div>
          )}

          {/* SEGMENT 4: Site Settings */}
          {activeSegment === 'settings' && (
            <div className="space-y-6">
              <div className="border-b pb-3.5">
                <h3 className="font-extrabold text-sm text-slate-950">تنظیمات اصلی و پلتفرم گلپا-نست</h3>
                <p className="text-[10px] text-slate-500 font-bold mt-0.5">پیکربندی تعرفه کمیسیون صنف، حریم خصوصی فروشندگان و ساعات کاری کارگزاری.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-black text-slate-700">
                <div className="space-y-2">
                  <span className="block text-[11px] text-slate-800">حفاظت از حریم تماس فروشنده:</span>
                  <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-800">
                    🔒 <span className="text-[10px]">فعال (کلیه فیلدهای شماره تماس فروشندگان عمومی مخفی است و تمامی خریداران به چت یا حضور هماهنگ منتقل می‌شوند.)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] text-slate-850">نرخ کارمزد و واسطه‌گری توافقی:</span>
                  <select className="w-full neo-border rounded bg-slate-50 p-2 text-[10px] font-bold">
                    <option>تعرفه قانونی اتحادیه املاک گلپایگان (۰.۵ درصد)</option>
                    <option>تعرفه توافقی حمایتی گلپا-نست (۰.۲۵ درصد ترجیحی)</option>
                    <option>خدمات رایگان (جشنواره بهار ۱۴۰۵)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] text-slate-850">ساعات مجاز بازدید حضوری کارگزاری:</span>
                  <input 
                    type="text" 
                    defaultValue="۹:۰۰ صبح الی ۲۰:۳۰ شب - تمام روزهای هفته" 
                    className="w-full neo-border rounded bg-slate-50 p-2 text-[10px] font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] text-slate-850">آدرس پستی دفتر کارگزاری مرکزی:</span>
                  <input 
                    type="text" 
                    defaultValue="گلپایگان، بلوار سلمان فارسی، نبش خیابان مطهری، مجتمع گلپا-نست" 
                    className="w-full neo-border rounded bg-slate-50 p-2 text-[10px] font-bold"
                  />
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border-2 border-slate-900 border-dashed text-[10px] text-amber-950 font-bold leading-relaxed">
                ℹ️ <strong>نکته ادمین سیستم:</strong> هرگونه تغییر در تنظیمات فوق، بلافاصله روی الگوریتم تایید سیستم و تگ‌های حریم خصوصی خریدار اثرگذار است. کلیه تراکنش‌ها به صورت رمزنگاری شده برای سازمان اصناف گلپایگان گزارش می‌شود.
              </div>
            </div>
          )}

          {/* Quick toggle to return back to home */}
          <div className="border-t pt-4 border-slate-200 flex justify-end">
            <span className="text-[9px] text-[#94A3B8] font-black mr-auto self-center">پشتیبانی پلتفرم: ۳۴۵۷-fa-IR</span>
            <div className="flex gap-2">
              <span className="text-[10px] text-slate-500 font-bold self-center">نظارت به اتمام رسیده؟</span>
              <button
                type="button"
                onClick={() => {
                  // Direct clean fallback mechanism is handled by tab triggers
                  setActiveSegment('stats');
                }}
                className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-900 rounded-lg text-[10px] font-black"
              >
                ریست برچسب ادمین
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
