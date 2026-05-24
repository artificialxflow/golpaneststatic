/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import AdCard from './components/AdCard';
import AdDetailModal from './components/AdDetailModal';
import ChatRoomComponent from './components/ChatRoom';
import SubmitAdModal from './components/SubmitAdModal';
import AdminDashboard from './components/AdminDashboard';
import InstallPrompt from './components/InstallPrompt';
import { Ad, ChatRoom } from './types';
import { 
  INITIAL_ADS, 
  INITIAL_CHATS, 
  GOLPA_NEIGHBORHOODS, 
  ESTATE_CATEGORIES, 
  CAR_CATEGORIES 
} from './data';
import { 
  Building2, 
  Car, 
  Sparkles, 
  ShieldAlert, 
  Heart, 
  Grid, 
  MessageCircle, 
  HelpCircle, 
  RefreshCw, 
  AlertCircle 
} from 'lucide-react';
import { formatPersianNumber, formatPriceCompact } from './components/AdCard';

export default function App() {
  
  // 1. Core Persistent Local State Layers
  const [ads, setAds] = useState<Ad[]>(() => {
    const saved = localStorage.getItem('golpa_ads');
    return saved ? JSON.parse(saved) : INITIAL_ADS;
  });

  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(() => {
    const saved = localStorage.getItem('golpa_chats');
    return saved ? JSON.parse(saved) : INITIAL_CHATS;
  });

  const [savedAdIds, setSavedAdIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('golpa_saved');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Navigation and Modal States
  const [activeTab, setActiveTab] = useState<'home' | 'categories' | 'chat' | 'admin' | 'saved'>('home');
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>('chat-general');

  // 3. Search and Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'estate' | 'car'>('all');
  const [filterCategory, setFilterCategory] = useState('همه دسته‌ها');
  const [filterDealType, setFilterDealType] = useState<'all' | 'sell' | 'rent' | 'exchange'>('all');
  const [filterLocation, setFilterLocation] = useState('همه محله‌ها');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // 4. Save persistent states inside browser LocalStorage
  useEffect(() => {
    localStorage.setItem('golpa_ads', JSON.stringify(ads));
  }, [ads]);

  useEffect(() => {
    localStorage.setItem('golpa_chats', JSON.stringify(chatRooms));
  }, [chatRooms]);

  useEffect(() => {
    localStorage.setItem('golpa_saved', JSON.stringify(savedAdIds));
  }, [savedAdIds]);

  // Compute total unread message counts for indicator badge on bottom nav
  const totalUnread = chatRooms.reduce((acc, current) => acc + current.unreadCount, 0);

  // 5. Actions: Save Bookmarks
  const handleToggleSaveAd = (adId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedAdIds(prev => 
      prev.includes(adId) ? prev.filter(id => id !== adId) : [...prev, adId]
    );
  };

  // 6. Actions: Submit Ad
  const handleAddUserSubmittedAd = (newAd: Ad) => {
    setAds(prev => [newAd, ...prev]);
    // Also append a mock general review request note to general chat so the user can easily trace
    const generalRoom = chatRooms.find(r => r.id === 'chat-general');
    if (generalRoom) {
      const updatedMessages = [
        ...generalRoom.messages,
        {
          id: `msg-submit-notif-${Date.now()}`,
          sender: 'admin' as const,
          text: `فروشگاه گرامی همکارمان آگهی جدید شما با عنوان «${newAd.title}» را دریافت کردند. به محض تایید ادمین ناظر در کاتالوگ فعال می‌شود. نگران نباشید!`,
          timestamp: new Date().toISOString()
        }
      ];
      setChatRooms(prev => prev.map(r => r.id === 'chat-general' ? { ...r, messages: updatedMessages, lastMessageTime: new Date().toISOString() } : r));
    }
  };

  // 7. Actions: Review queues (Admin actions)
  const handleApproveAd = (adId: string) => {
    setAds(prev => prev.map(a => a.id === adId ? { ...a, status: 'approved' as const } : a));
    
    // Also simulate chat notification
    const modifiedAd = ads.find(a => a.id === adId);
    if (modifiedAd) {
      // Find room or create
      const roomId = `chat-owner-${adId}`;
      const hasRoom = chatRooms.find(r => r.id === roomId);
      if (!hasRoom) {
        const newRoom: ChatRoom = {
          id: roomId,
          adId: adId,
          adTitle: modifiedAd.title,
          adImage: modifiedAd.images[0],
          buyerName: modifiedAd.sellerName,
          unreadCount: 1,
          lastMessageTime: new Date().toISOString(),
          messages: [
            {
              id: `msg-approve-${Date.now()}`,
              sender: 'admin',
              text: `تبریک! آگهی شما با عنوان «${modifiedAd.title}» مورد تایید ناظران صنف قرار گرفت و وارد چرخه نمایش پلتفرم گلپا-نست شد. جهت ویرایش یا فروش با ما در تماس باشید.`,
              timestamp: new Date().toISOString()
            }
          ]
        };
        setChatRooms(prev => [newRoom, ...prev]);
      }
    }
  };

  const handleRejectAd = (adId: string) => {
    setAds(prev => prev.filter(a => a.id !== adId));
  };

  // 8. Actions: Live Intermediation Chattering Mechanics
  const handleNavigateToChat = (ad: Ad, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    // Increment view count since it has attracted a target lead
    setAds(prev => prev.map(a => a.id === ad.id ? { ...a, views: a.views + 1 } : a));

    const existingRoomId = `chat-${ad.id}`;
    const findRoom = chatRooms.find(r => r.id === existingRoomId);

    if (!findRoom) {
      // Append a beautiful custom broker room for this ad
      const newRoom: ChatRoom = {
        id: existingRoomId,
        adId: ad.id,
        adTitle: ad.title,
        adImage: ad.images[0],
        buyerName: 'آبونمان خریدار آنلاین',
        unreadCount: 0,
        lastMessageTime: new Date().toISOString(),
        messages: [
          {
            id: `msg-welcome-${Date.now()}`,
            sender: 'admin',
            text: `سلام! در خصوص آگهی «${ad.title}» آماده هدایت شما و تنظیم جلسه بازدید حضوری در گلپایگان هستیم.`,
            timestamp: new Date().toISOString()
          }
        ]
      };
      setChatRooms(prev => [newRoom, ...prev]);
    }

    // Toggle Tab view to chats
    setActiveRoomId(existingRoomId);
    setActiveTab('chat');
    setSelectedAd(null); // Close detail modal
  };

  const handleAddMessageInRoom = (roomId: string, text: string, sender: 'user' | 'admin') => {
    setChatRooms(prev => prev.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          lastMessageTime: new Date().toISOString(),
          unreadCount: sender === 'admin' ? room.unreadCount : room.unreadCount + 1,
          messages: [
            ...room.messages,
            {
              id: `msg-tx-${Date.now()}`,
              sender,
              text,
              timestamp: new Date().toISOString()
            }
          ]
        };
      }
      return room;
    }));
  };

  const handleSendMessageFromAdmin = (roomId: string, text: string) => {
    // Send message as admin and immediately mark unread to 0
    setChatRooms(prev => prev.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          lastMessageTime: new Date().toISOString(),
          unreadCount: 0,
          messages: [
            ...room.messages,
            {
              id: `msg-admin-tx-${Date.now()}`,
              sender: 'admin',
              text,
              timestamp: new Date().toISOString()
            }
          ]
        };
      }
      return room;
    }));
  };

  // 9. Multi-Layer Filter Engine
  const filteredAds = ads.filter(ad => {
    // 9.1 Filter out non-approved ads from common public listings, but let creators see theirs, admin panel is separate
    if (ad.status !== 'approved' && activeTab !== 'admin') {
      return false;
    }

    // 9.2 Textual query lookups
    if (searchQuery.trim()) {
      const matchText = searchQuery.toLowerCase();
      const inTitle = ad.title.toLowerCase().includes(matchText);
      const inDesc = ad.description.toLowerCase().includes(matchText);
      const inLoc = ad.location.toLowerCase().includes(matchText);
      if (!inTitle && !inDesc && !inLoc) return false;
    }

    // 9.3 Type toggles (all/estate/car)
    if (filterType !== 'all' && ad.type !== filterType) {
      return false;
    }

    // 9.4 Category selection
    if (filterCategory !== 'همه دسته‌ها' && ad.category !== filterCategory) {
      return false;
    }

    // 9.5 Deal format selection
    if (filterDealType !== 'all' && ad.dealType !== filterDealType) {
      return false;
    }

    // 9.6 Neighborhood lookup
    if (filterLocation !== 'همه محله‌ها' && ad.location !== filterLocation) {
      return false;
    }

    // 9.7 Lowest Price range
    if (minPrice.trim()) {
      if (ad.price < Number(minPrice)) return false;
    }

    // 9.8 Ultimate Price range
    if (maxPrice.trim()) {
      if (ad.price > Number(maxPrice)) return false;
    }

    return true;
  });

  // Saved bookmark listings
  const bookmarkedAdsList = ads.filter(a => savedAdIds.includes(a.id) && a.status === 'approved');

  // Reset all catalog filters
  const resetAllCatalogFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterCategory('همه دسته‌ها');
    setFilterDealType('all');
    setFilterLocation('همه محله‌ها');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="flex flex-col min-h-screen pb-16 lg:pb-0">
      
      {/* 🔴 HEADER SECTION */}
      <Header
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
        onOpenSubmitAd={() => setShowSubmitModal(true)}
        activeFilterType={filterType}
        setFilterType={(type) => {
          setFilterType(type);
          setFilterCategory('همه دسته‌ها'); // Reset category nested when type shifts
          setActiveTab('home'); // Go to home feed
        }}
        onOpenAdminPanel={() => {
          if (activeTab === 'admin') {
            setActiveTab('home');
          } else {
            setActiveTab('admin');
          }
        }}
        isAdminMode={activeTab === 'admin'}
      />

      {/* 🟢 PUBLIC APP VIEWS AND LAYOUT */}
      <main className="flex-1 pb-10">

        {/* VIEW A: ADMIN CONTROL CONSOLE */}
        {activeTab === 'admin' ? (
          <AdminDashboard
            ads={ads}
            chatRooms={chatRooms}
            onApproveAd={handleApproveAd}
            onRejectAd={handleRejectAd}
            onSendMessageFromAdmin={handleSendMessageFromAdmin}
          />
        ) : activeTab === 'chat' ? (
          
          /* VIEW B: MESSAGE CENTER */
          <ChatRoomComponent
            chatRooms={chatRooms}
            activeRoomId={activeRoomId}
            setActiveRoomId={setActiveRoomId}
            onSendMessage={handleAddMessageInRoom}
            onInitializeRoom={(ad) => {
              handleNavigateToChat(ad);
              return `chat-${ad.id}`;
            }}
          />
        ) : activeTab === 'categories' ? (
          
          /* VIEW C: MOBILE CATEGORIES PAGE */
          <div className="mx-auto max-w-4xl px-4 py-8 select-none">
            <h2 className="text-base sm:text-lg font-black text-slate-805 mb-5 text-center">دسته‌بندی بازارگاه گلپا-نست</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div 
                onClick={() => {
                  setFilterType('estate');
                  setFilterCategory('all'); // match clean value
                  setActiveTab('home');
                }}
                className="p-6 bg-[#FAF9F5] border-3 border-slate-900 rounded-3xl cursor-pointer text-center hover:scale-98 transition shadow-[4px_4px_0px_0px_#0f172a]"
              >
                <div className="w-16 h-16 bg-[#F59E0B] border-3 border-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 neo-shadow-sm">
                  <Building2 className="w-8 h-8 text-slate-950" />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mb-1">املاک و مستغلات گلپایگان</h3>
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed max-w-xs mx-auto">خرید و فروش ویلا، آپارتمان نوساز، زمین‌های کشاورزی صحرای خلج و رهن مسکن مهر</p>
              </div>

              <div 
                onClick={() => {
                  setFilterType('car');
                  setFilterCategory('all'); // match clean value
                  setActiveTab('home');
                }}
                className="p-6 bg-[#EDF5FF] border-3 border-slate-900 rounded-3xl cursor-pointer text-center hover:scale-98 transition shadow-[4px_4px_0px_0px_#0f172a]"
              >
                <div className="w-16 h-16 bg-slate-700 border-3 border-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 neo-shadow-sm text-white">
                  <Car className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mb-1">خودرو و وسایط نقلیه</h3>
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed max-w-xs mx-auto">خرید پژو ۲۰۷، سمند موتور ملی، موتورسیکلت‌های کلیک تایلندی با برگه کارشناسی معتبر</p>
              </div>

            </div>
          </div>
        ) : activeTab === 'saved' ? (
          
          /* VIEW D: SAVED BOOKMARKS LISTS */
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 select-none">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <h2 className="font-black text-sm sm:text-base text-slate-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                آگهی‌های نشان‌شده شما
              </h2>
              <span className="text-[10px] bg-slate-100 border border-slate-300 font-black px-2.5 py-0.5 rounded text-slate-500">
                {formatPersianNumber(bookmarkedAdsList.length)} مورد
              </span>
            </div>

            {bookmarkedAdsList.length === 0 ? (
              <div className="text-center py-16 bg-white border-2 border-dashed border-slate-200 rounded-2xl max-w-md mx-auto">
                <Heart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-xs text-slate-800">لیست علاقه‌مندی‌ها خالی است</h3>
                <p className="text-[10px] text-slate-500 leading-normal max-w-xs mx-auto mt-1">
                  می‌توانید با ورود به صفحه اصلی، روی نشان قلب در گوشه هر کارت کلیک کنید تا آن را بدون اینترنت هم داشته باشید.
                </p>
                <button
                  onClick={() => setActiveTab('home')}
                  className="mt-4 px-4 py-1.5 bg-[#F59E0B] text-[10px] font-black border border-slate-900 rounded hover:bg-amber-600 transition-colors"
                >
                  بازگشت به لندینگ آگهی‌ها
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {bookmarkedAdsList.map((ad) => (
                  <AdCard
                    key={ad.id}
                    ad={ad}
                    onSelect={(a) => setSelectedAd(a)}
                    isSaved={savedAdIds.includes(ad.id)}
                    onToggleSave={handleToggleSaveAd}
                    onOpenChat={handleNavigateToChat}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          
          /* VIEW E: MAIN HOME PAGE AND THE PUBLIC DISPLAY GRID */
          <div className="select-none">
            
            {/* Banner/Hero greet */}
            <section className="bg-slate-900 text-white border-b-3 border-slate-900 py-10 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden select-none">
              <div className="absolute inset-0 opacity-15">
                <div className="absolute right-1/4 top-1/2 w-72 h-72 rounded-full border border-yellow-400"></div>
                <div className="absolute left-1/3 bottom-1/4 w-96 h-96 rounded-full border border-emerald-400"></div>
              </div>
              
              <div className="max-w-3xl mx-auto relative z-10">
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/20 border border-emerald-400 font-black text-emerald-300 px-3 py-1 rounded-full mb-3.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  سامانه کارگزاری امن و متمرکز گلپایگان
                </span>
                
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black mb-3">
                  معامله امن مسکن و خودرو در نگین اصفهان
                </h1>
                
                <p className="text-[10px] sm:text-xs text-slate-300 leading-relaxed font-bold max-w-xl mx-auto mb-4">
                  گلپا‌نست پلی مطمئن و بدون واسطه دلالان است؛ خریدار واقعی بدون دسترسی مستقیم به شماره موبایل، از طریق منشی کارگزاری با فروشنده هماهنگ می‌شود.
                </p>

                {/* Statistics Tags bar */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-2 text-[9px] font-extrabold text-slate-400">
                  <span className="bg-slate-800 px-3 py-1 rounded-md border border-slate-700">🏢 بیش از ۲۵۰ خانه و باغ فعال</span>
                  <span className="bg-slate-800 px-3 py-1 rounded-md border border-slate-700">🚗 تایید تشخیص رنگ تضمینی خودرو</span>
                  <span className="bg-slate-800 px-3 py-1 rounded-md border border-slate-700">🔒 تضمین ۱۰۰ درصدی امنیت ثبتی</span>
                </div>
              </div>
            </section>

            {/* Comprehensive search filtering matrix header bar */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-2">
              <div className="bg-white border-3 border-slate-900 rounded-2xl p-4 shadow-sm space-y-4">
                
                {/* Categorization & Nest toggles */}
                <div className="flex flex-col sm:flex-row flex-wrap sm:items-center justify-between gap-3 border-b pb-3 border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-900 block"></span>
                    فیلتر پیشرفته بر اساس شاخص‌ها:
                  </div>

                  {/* Sub-categories Selector based on type */}
                  <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                    {(filterType === 'estate' ? ESTATE_CATEGORIES : filterType === 'car' ? CAR_CATEGORIES : ['همه دسته‌ها']).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`text-[10px] font-black px-2.5 py-1 rounded-md transition-all cursor-pointer border ${
                          filterCategory === cat
                            ? 'bg-slate-905 bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-800'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filter Grid parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  
                  {/* Select Place neighborhood */}
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 mb-1 leading-tight">محله‌های گلپایگان:</label>
                    <select
                      value={filterLocation}
                      onChange={(e) => setFilterLocation(e.target.value)}
                      className="w-full text-2xs p-2 bg-slate-50 border-2 border-slate-900 rounded-lg font-black outline-none"
                    >
                      {GOLPA_NEIGHBORHOODS.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Select Format of trade */}
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 mb-1 leading-tight">پیکربندی معامله:</label>
                    <select
                      value={filterDealType}
                      onChange={(e) => setFilterDealType(e.target.value as any)}
                      className="w-full text-2xs p-2 bg-slate-50 border-2 border-slate-900 rounded-lg font-black outline-none"
                    >
                      <option value="all">قرارداد معامله (همه)</option>
                      <option value="sell">صرفاً فروش نقدی</option>
                      <option value="rent">رهن و اجاره مسکن</option>
                      <option value="exchange">معاوضه پایاپای</option>
                    </select>
                  </div>

                  {/* Pricing limitation A */}
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 mb-1 leading-tight">حداقل بودجه (تومان):</label>
                    <input
                      type="number"
                      placeholder="مثال: ۱۰۰۰۰۰۰۰"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full text-2xs p-2 bg-slate-50 border-2 border-slate-900 rounded-lg font-bold outline-none"
                    />
                  </div>

                  {/* Pricing limitation B */}
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 mb-1 leading-tight">خداکثر حد قیمت (تومان):</label>
                    <input
                      type="number"
                      placeholder="بیشترین حد معامله"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full text-2xs p-2 bg-slate-50 border-2 border-slate-900 rounded-lg font-bold outline-none"
                    />
                  </div>

                </div>

                {/* Help button, clear, showing results count */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[10px] font-bold border-t border-slate-100">
                  <div className="text-slate-500 flex items-center gap-1 font-black">
                    <AlertCircle className="w-4 h-4 text-slate-400" />
                    <span>تعداد {formatPersianNumber(filteredAds.length)} آگهی با معیارهای فوق مطابقت دارد.</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={resetAllCatalogFilters}
                      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-350 hover:border-slate-800 rounded font-black text-[9px] flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      بازنشانی فیلترها (ریست)
                    </button>
                    
                    <button
                      onClick={() => setFilterType('all')}
                      className={`px-3 py-1 border rounded text-[9px] font-bold transition ${filterType === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-50 hover:bg-slate-100'}`}
                    >
                      دیدن همه (بدون تفکیک)
                    </button>
                  </div>
                </div>

              </div>
            </section>

            {/* Display grid catalog view */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
              {filteredAds.length === 0 ? (
                <div className="text-center py-20 p-5 bg-white border-2 border-dashed border-slate-200 rounded-2xl max-w-md mx-auto">
                  <div className="inline-block p-1 bg-slate-100 rounded-full text-slate-400 mb-2">
                    <Grid className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 h-mb-1">موردی یافت نشد</h4>
                  <p className="text-[10px] text-slate-500 leading-normal max-w-xs mx-auto mt-1">
                    محله انتخابی یا حدود بودجه شما بسیار محدود است. فیلترها را کاهش دهید یا روی دکمه بازنشانی فیلتر ضربه بزنید.
                  </p>
                  <button
                    onClick={resetAllCatalogFilters}
                    className="mt-4 px-4 py-2 bg-[#F59E0B] hover:bg-amber-600 border border-slate-900 rounded font-bold text-[10px] transition-colors"
                  >
                    نمایش کل کاتالوگ گلپایگان
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredAds.map((ad) => (
                    <AdCard
                      key={ad.id}
                      ad={ad}
                      onSelect={(a) => setSelectedAd(a)}
                      isSaved={savedAdIds.includes(ad.id)}
                      onToggleSave={handleToggleSaveAd}
                      onOpenChat={handleNavigateToChat}
                    />
                  ))}
                </div>
              )}
            </section>

          </div>
        )}

      </main>

      {/* 🔮 FLOATING SUPPORT FAB COMPONENT (visible if not on admin screen or detail panel) */}
      {!selectedAd && activeTab !== 'admin' && activeTab !== 'chat' && (
        <button
          onClick={() => {
            setActiveRoomId('chat-general');
            setActiveTab('chat');
          }}
          id="floating_support_fab"
          className="fixed bottom-20 lg:bottom-6 left-5 z-45 neo-btn bg-[#F59E0B] hover:bg-amber-600 text-slate-950 p-3 rounded-full flex items-center justify-center cursor-pointer shadow-neo hover:shadow-sm"
          title="پشتیبانی برخط گلپا-نست"
        >
          <MessageCircle className="w-6 h-6 stroke-[2.5]" />
          <span className="max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-300 font-extrabold text-[10px] whitespace-nowrap mr-1 inline-block">چت فوری</span>
        </button>
      )}

      {/* 📱 SYSTEM STICKY MOBILE NAVIGATION COMPONENT */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'chat') {
            setActiveRoomId('chat-general');
          }
        }}
        unreadCount={totalUnread}
      />

      {/* 📦 MODAL PORTAL: SINGLE LISTING SPECIFIC DETAILS */}
      <AdDetailModal
        ad={selectedAd}
        onClose={() => setSelectedAd(null)}
        onOpenChat={handleNavigateToChat}
        isSaved={selectedAd ? savedAdIds.includes(selectedAd.id) : false}
        onToggleSave={handleToggleSaveAd}
      />

      {/* 📦 MODAL PORTAL: SELLER LISTING FORMS */}
      {showSubmitModal && (
        <SubmitAdModal
          onClose={() => setShowSubmitModal(false)}
          onSubmit={(newAd) => {
            handleAddUserSubmittedAd(newAd);
            // Hide submit form after submit, standard flow handles success banner inside
          }}
        />
      )}

      {/* 📱 PROGRESSIVE WEB APP INSTALL DIALOG */}
      <InstallPrompt />

    </div>
  );
}
