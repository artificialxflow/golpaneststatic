/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Ad {
  id: string;
  title: string;
  type: 'estate' | 'car';
  category: string; // 'آپارتمان' | 'ویلا/خانه' | 'زمین/باغ' | 'سواری' | 'باری/سنگین' | 'موتورسیکلت'
  dealType: 'sell' | 'rent' | 'exchange'; // فروش، رهن و اجاره، معاوضه
  price: number; // قیمت کل به تومان (برای اجاره، ودیعه یا قیمت توافقی)
  mortgage?: number; // ودیعه به تومان
  rent?: number; // اجاره ماهیانه به تومان
  location: string; // محله‌های گلپایگان (مثلا: مسکن مهر، بلوار سلمان فارسی، هفده تن، خیابان مطهری، صحرای خلج)
  images: string[];
  description: string;
  attributes: {
    area?: number; // متراژ برای املاک
    rooms?: number; // تعداد اتاق برای املاک
    year?: string; // سال ساخت یا تولید (مثلا ۱۴۰۰ یا ۲۰۰۶)
    mileage?: number; // کارکرد خودرو
    color?: string; // رنگ خودرو
    fuel?: string; // نوع سوخت (بنزین، دوگانه‌سوز، دیزل)
    gearbox?: string; // گیربکس (دستی، اتوماتیک)
    engineStatus?: string; // وضعیت موتور (سالم، نیاز به تعمیر)
    chassisStatus?: string; // وضعیت شاسی خودرو
  };
  status: 'pending' | 'approved' | 'rejected' | 'sold' | 'expired';
  sellerName: string;
  createdAt: string;
  views: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ChatRoom {
  id: string;
  adId: string | null;
  adTitle: string;
  adImage: string;
  buyerName: string;
  messages: ChatMessage[];
  lastMessageTime: string;
  unreadCount: number;
}

export interface FilterState {
  searchQuery: string;
  type: 'all' | 'estate' | 'car';
  category: string;
  dealType: 'all' | 'sell' | 'rent' | 'exchange';
  minPrice: string;
  maxPrice: string;
  location: string;
}

export interface SiteStatistics {
  activeAds: number;
  pendingAds: number;
  soldAds: number;
  estimatedVolume: number; // تخمین کل حجم معاملات میانجی‌گری شده (تومان)
}
