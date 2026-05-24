/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ad, ChatRoom } from './types';

export const GOLPA_NEIGHBORHOODS = [
  'همه محله‌ها',
  'مسکن مهر',
  'بلوار سلمان فارسی',
  'خیابان هفده تن',
  'میدان بسیج',
  'بلوار ولیعصر',
  'خیابان آیت‌الله گلپایگانی',
  'محله بابا عبدالله',
  'بلوار آیت‌الله خوانساری',
  'خیابان مطهری',
  'صحرای خلج'
];

export const ESTATE_CATEGORIES = [
  'همه دسته‌ها',
  'آپارتمان',
  'ویلا و خانه حیاط‌دار',
  'زمین و باغ',
  'تجاری و مغازه'
];

export const CAR_CATEGORIES = [
  'همه دسته‌ها',
  'سواری و هاچ‌بک',
  'باری و شاسی‌بلند',
  'کلاسیک و کلکسیونی',
  'موتورسیکلت'
];

export const INITIAL_ADS: Ad[] = [
  {
    id: 'ad-estate-1',
    title: 'آپارتمان خوش‌نقشه تک‌واحدی ۱۱۰ متری',
    type: 'estate',
    category: 'آپارتمان',
    dealType: 'sell',
    price: 2450000000, // ۲.۴۵ میلیارد تومان
    location: 'بلوار سلمان فارسی',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'یک واحد آپارتمان مدرن و تک‌واحدی در بهترین فرعی بلوار سلمان فارسی گلپایگان. طبقه دوم با نورگیر عالی شمال و جنوب، پذیرایی پرده‌خور، کابینت ممبران درجه یک، شیرآلات برند، دارای پارکینگ سندی غیرمزاحم و انباری عریض. دسترسی عالی به مراکز خرید و مرکز شهر دارد. معامله کاملاً زیر نظر کارشناسان گلپا-نست انجام می‌گیرد.',
    attributes: {
      area: 110,
      rooms: 2,
      year: '۱۳۹۹'
    },
    status: 'approved',
    sellerName: 'جواد علیشاهی',
    createdAt: '2026-05-23T10:30:00Z',
    views: 124
  },
  {
    id: 'ad-estate-2',
    title: 'رهن و اجاره آپارتمان مسکن مهر فاز ۲',
    type: 'estate',
    category: 'آپارتمان',
    dealType: 'rent',
    price: 150000000, // ودیعه ۱۵۰ میلیون
    mortgage: 150000000,
    rent: 3500000, // اجاره ۳.۵ میلیون
    location: 'مسکن مهر',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'آپارتمان ۸۵ متری خوش‌ساخت در فاز دو مسکن مهر گلپایگان. فول امکانات شامل آشپزخانه ام‌دی‌اف، پکیج و رادیاتور نصب‌شده، کمد دیواری‌های جادار در هر دو اتاق، تراس رو به دشت با چشم‌انداز عالی. ساختمان مجهز به آسانسور فعال و مدیریت قوی است. آماده تحویل فوری جهت خانواده.',
    attributes: {
      area: 85,
      rooms: 2,
      year: '۱۳۹۷'
    },
    status: 'approved',
    sellerName: 'مرتضی توسلی',
    createdAt: '2026-05-24T08:15:00Z',
    views: 89
  },
  {
    id: 'ad-estate-3',
    title: 'باغ میوه ثمری ۲ ساله با چاه آب اختصاصی',
    type: 'estate',
    category: 'زمین و باغ',
    dealType: 'sell',
    price: 1150000000, // ۱.۱۵ میلیارد تومان
    location: 'صحرای خلج',
    images: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1444852538915-ac4026c8d986?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'باغ میوه با مساحت ۱۰۰۰ متر مربع در منطقه حاصل‌خیز صحرای خلج گلپایگان. دارای حدود ۸۰ اصله درخت بارده (هلو، زردآلو، سیب گلاب و گردو)، فنس‌کشی شده با گیت ورودی مستحکم، سهمیه آب دائم از چاه عمیق مجوزدار و استخر مشترک ذخیره آب. دارای سند تک‌برگ محضری با استعلام رسمی.',
    attributes: {
      area: 1000,
      year: '۱۳۹۸'
    },
    status: 'approved',
    sellerName: 'حاج اسدالله صمیمی',
    createdAt: '2026-05-22T14:45:00Z',
    views: 212
  },
  {
    id: 'ad-estate-4',
    title: 'خانه ویلایی حیاط‌دار کلنگی خیابان هفده تن',
    type: 'estate',
    category: 'ویلا و خانه حیاط‌دار',
    dealType: 'sell',
    price: 4900000000, // ۴.۹ میلیارد
    location: 'خیابان هفده تن',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'ملک ویلایی به متراژ ۲۲۰ متر با بنای قدیمی قابل سکونت در یکی از بهترین بن‌بست‌های خیابان هفده تن. عرض ملک ۱۱ متر، موقعیت جنوبی با حیاطی باصفا و درختان انگور قدیمی. بسیار مناسب برای ساخت آپارتمان ۳ طبقه روی پیلوت یا بازسازی و سکونت دنج و آرام.',
    attributes: {
      area: 220,
      rooms: 3,
      year: '۱۳۷۵'
    },
    status: 'approved',
    sellerName: 'خانواده طاهری',
    createdAt: '2026-05-21T09:00:00Z',
    views: 310
  },
  {
    id: 'ad-car-1',
    title: 'پژو ۲۰۷i اتوماتیک MC مدل ۱۴۰۱ بی‌رنگ',
    type: 'car',
    category: 'سواری و هاچ‌بک',
    dealType: 'sell',
    price: 810000000, // ۸۱۰ میلیون
    location: 'بلوار ولیعصر',
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'پژو ۲۰۷ اتوماتیک سقف قرمز (MC) بسیار تمیز و کم‌کارکرد در حد صفر. بدنه کاملاً بدون رنگ، شاسی‌ها سالم و پلمپ به شرط کارشناسی رسمی گلپا-نست. زاپاس استفاده نشده، سنسور دنده عقب، مانیتور لمسی بزرگ، بیمه شخص ثالث ۱۰ ماه دارد و تمام سرویس‌ها در نمایندگی مجاز به موقع انجام شده است.',
    attributes: {
      year: '۱۴۰۱',
      mileage: 32000,
      color: 'سفید-قرمز',
      fuel: 'بنزین',
      gearbox: 'اتوماتیک',
      engineStatus: 'سالم',
      chassisStatus: 'پلمپ'
    },
    status: 'approved',
    sellerName: 'امیرعباس اکبری',
    createdAt: '2026-05-24T12:00:00Z',
    views: 184
  },
  {
    id: 'ad-car-2',
    title: 'سمند LX EF7 دوگانه‌سوز کارخانه مدل ۱۳۹۶',
    type: 'car',
    category: 'سواری و هاچ‌بک',
    dealType: 'sell',
    price: 435000000, // ۴۳۵ میلیون
    location: 'خیابان مطهری',
    images: [
      'https://images.unsplash.com/photo-1552519155-53c8430a1681?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'سمند موتور ملی EF7 پایه گازسوز کارخانه با مخزن بزرگ. کاملاً خانگی، فنی فوق‌العاده سالم و کم‌صدا، واشر سرسیلندر تازه تعویض و تقویت شده. یک گلگیر عقب رنگ‌شدگی سطحی دارد، مابقی ماشین بیرنگ و بدون آفتاب‌سوختگی است. داخل کابین مرتب و بدون کوچکترین صدای اضافه. معاینه فنی گاز و بنزین هر دو فعال هستند.',
    attributes: {
      year: '۱۳۹۶',
      mileage: 165000,
      color: 'خاکستری متالیک',
      fuel: 'دوگانه‌سوز',
      gearbox: 'دستی',
      engineStatus: 'سالم و پلمپ',
      chassisStatus: 'سالم بدون ضربه'
    },
    status: 'approved',
    sellerName: 'مهرداد غفاری',
    createdAt: '2026-05-23T16:20:00Z',
    views: 142
  },
  {
    id: 'ad-car-3',
    title: 'موتورسیکلت هوندا کلیک ۱۵۰i تایلندی اصل',
    type: 'car',
    category: 'موتورسیکلت',
    dealType: 'sell',
    price: 185000000, // ۱۸۵ میلیون
    location: 'میدان بسیج',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'موتورسیکلت اسکوتر هوندا کلیک تایلندی مدل ۱۳۹۸ بسیار تمیز و بدون هیچ زمین‌خوردگی یا خط و خش. جفت ریموت کی‌لس فعال، سنسور جک، کلیه سرویس‌ها اعم از تعویض روغن گیربکس و تسمه به تازگی از برند اصلی هوندا در نمایندگی معتبر گلپایگان تعویض گردیده است. سند آماده انتقال.',
    attributes: {
      year: '۱۳۹۸',
      mileage: 18000,
      color: 'سرمه‌ای مات',
      fuel: 'بنزین',
      gearbox: 'اتوماتیک',
      engineStatus: 'سالم و بی‌نقص'
    },
    status: 'approved',
    sellerName: 'رضا منتظری',
    createdAt: '2026-05-24T11:40:00Z',
    views: 75
  },
  {
    id: 'ad-pending-1',
    title: 'باغچه قدیمی دنج ۶۰۰ متری هفده تن جنوبی',
    type: 'estate',
    category: 'زمین و باغ',
    dealType: 'sell',
    price: 1850000000,
    location: 'خیابان هفده تن',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'باغچه نقلی دنج و زیبا در انتهای خیابان هفده تن جنوبی. دارای درختان قدیمی بادام، سنجد و شاه‌توت، فنس‌کشی سبک فلزی، سهمیه آب جوی ملکی. بسیار عالی برای تفریحات آخر هفته خانواده‌های گلپایگانی در محیطی کاملاً دنج و امن.',
    attributes: {
      area: 600,
      year: '۱۳۹۵'
    },
    status: 'pending',
    sellerName: 'عباسقلی بخشی',
    createdAt: '2026-05-24T14:10:00Z',
    views: 3
  }
];

export const INITIAL_CHATS: ChatRoom[] = [
  {
    id: 'chat-general',
    adId: null,
    adTitle: 'پشتیبانی عمومی و کارگزاری گلپا-نست',
    adImage: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=150&q=80',
    buyerName: 'پشتیبانی مرکزی',
    messages: [
      {
        id: 'msg-1',
        sender: 'admin',
        text: 'سلام! به سامانه واسطه‌گری امن گلپا-نست خوش آمدید. گلپا-نست واسط رسمی شما در معامله امن املاک و خودرو در شهر گلپایگان است.',
        timestamp: '2026-05-24T10:00:00Z'
      },
      {
        id: 'msg-2',
        sender: 'user',
        text: 'سلام خسته نباشید. میخواستم بدونم چطور میتونم از املاک گلپایگان بازدید حضوری داشته باشم؟',
        timestamp: '2026-05-24T10:05:00Z'
      },
      {
        id: 'msg-3',
        sender: 'admin',
        text: 'کافیه روی آگهی موردنظرتون ضربه بزنید و دکمه «ارتباط با واحد فروش» را لمس کنید. کارشناسان ما هماهنگی‌های لازم جهت بازدید حضوری را در اسرع وقت انجام میدهند و تا مرحله عقد قرارداد در کنارتان هستند.',
        timestamp: '2026-05-24T10:08:00Z'
      }
    ],
    lastMessageTime: '2026-05-24T10:08:00Z',
    unreadCount: 0
  },
  {
    id: 'chat-estate-1',
    adId: 'ad-estate-1',
    adTitle: 'آپارتمان خوش‌نقشه تک‌واحدی ۱۱۰ متری',
    adImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=150&q=80',
    buyerName: 'امین جمالی (کاربر)',
    messages: [
      {
        id: 'msg-estate-1',
        sender: 'admin',
        text: 'با سلام، در خصوص آگهی «آپارتمان خوش‌نقشه تک‌واحدی ۱۱۰ متری در بلوار سلمان فارسی» چطور می‌توانم راهنمایی‌تان کنم؟ مایل به رزرو نوبت بازدید هستید؟',
        timestamp: '2026-05-24T13:40:00Z'
      },
      {
        id: 'msg-estate-2',
        sender: 'user',
        text: 'سلام تخفیف پای معامله هم داره؟ سندش هنوز آزاد هست؟',
        timestamp: '2026-05-24T13:45:00Z'
      },
      {
        id: 'msg-estate-3',
        sender: 'admin',
        text: 'بله، فروشنده مقداری انعطاف برای تخفیف جزئی پای قرارداد دارد. سند تک‌برگ کاملاً آزاد و آماده انتقال است. ثبت قرارداد با ایمن‌ترین کد رهگیری املاک از کارگزار اصلی صادر می‌شود.',
        timestamp: '2026-05-24T13:50:00Z'
      }
    ],
    lastMessageTime: '2026-05-24T13:50:00Z',
    unreadCount: 1
  }
];
