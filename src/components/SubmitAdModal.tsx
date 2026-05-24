/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Building2, Car, Sparkles, CheckCircle, UploadCloud } from 'lucide-react';
import { Ad } from '../types';
import { GOLPA_NEIGHBORHOODS, ESTATE_CATEGORIES, CAR_CATEGORIES } from '../data';

interface SubmitAdModalProps {
  onClose: () => void;
  onSubmit: (ad: Ad) => void;
}

export default function SubmitAdModal({ onClose, onSubmit }: SubmitAdModalProps) {
  const [type, setType] = useState<'estate' | 'car'>('estate');
  const [category, setCategory] = useState('');
  const [dealType, setDealType] = useState<'sell' | 'rent' | 'exchange'>('sell');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState(GOLPA_NEIGHBORHOODS[1]); // Default to first proper neighborhood
  const [price, setPrice] = useState('');
  const [mortgage, setMortgage] = useState('');
  const [rent, setRent] = useState('');
  
  // Real Estate attributes
  const [area, setArea] = useState('');
  const [rooms, setRooms] = useState('');
  const [estateYear, setEstateYear] = useState('');

  // Car attributes
  const [carYear, setCarYear] = useState('');
  const [mileage, setMileage] = useState('');
  const [color, setColor] = useState('');
  const [fuel, setFuel] = useState('بنزین');
  const [gearbox, setGearbox] = useState('دستی');

  // Common
  const [description, setDescription] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  
  // Simulated uploaded images list
  const [uploadedUrl, setUploadedUrl] = useState('');

  // System success modal
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Auto pick beautiful matching Unsplash photo
  const getSimulatedImage = () => {
    if (uploadedUrl.trim()) return [uploadedUrl];
    if (type === 'estate') {
      if (category.includes('باغ')) {
        return ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'];
      }
      return ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'];
    } else {
      if (category.includes('موتور')) {
        return ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80'];
      }
      return ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80'];
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    // Field Validations
    if (!title.trim() || title.length < 5) {
      setErrorText('عنوان آگهی باید حداقل ۵ حرف فرار بگیرد.');
      return;
    }
    if (!description.trim() || description.length < 15) {
      setErrorText('توضیحات آگهی نامشخص است؛ لطفاً جزئیات بیشتری (حداقل ۱۵ کاراکتر) ذکر کنید.');
      return;
    }
    if (!sellerName.trim()) {
      setErrorText('نام فرستنده آگهی نمی‌تواند خالی باشد.');
      return;
    }
    if (!sellerPhone.trim() || !/^09\d{9}$/.test(sellerPhone.trim())) {
      setErrorText('تلفن معتبر ۱۱ رقمی همراه فروشنده (شروع‌شونده با ۰۹) الزامی است.');
      return;
    }

    const categoriesList = type === 'estate' ? ESTATE_CATEGORIES : CAR_CATEGORIES;
    const finalCategory = category || categoriesList[1]; // fallback

    // Map attributes
    const attributesMap: Record<string, any> = {};
    if (type === 'estate') {
      attributesMap.area = Number(area) || 90;
      if (rooms) attributesMap.rooms = Number(rooms);
      attributesMap.year = estateYear || '۱۴۰۰';
    } else {
      attributesMap.year = carYear || '۱۴۰۰';
      attributesMap.mileage = mileage === '' ? 0 : Number(mileage);
      attributesMap.color = color || 'سفید';
      attributesMap.fuel = fuel;
      attributesMap.gearbox = gearbox;
      attributesMap.engineStatus = 'سالم تمیز';
      attributesMap.chassisStatus = 'سالم بی‌رنگ';
    }

    const priceNum = Number(price) || 0;
    const mortgageNum = Number(mortgage) || 0;
    const rentNum = Number(rent) || 0;

    const newAd: Ad = {
      id: `ad-${type}-${Date.now()}`,
      title,
      type,
      category: finalCategory,
      dealType,
      price: dealType === 'rent' ? mortgageNum : priceNum,
      mortgage: dealType === 'rent' ? mortgageNum : undefined,
      rent: dealType === 'rent' ? rentNum : undefined,
      location,
      images: getSimulatedImage(),
      description,
      attributes: attributesMap,
      status: 'pending', // Starts pending admin review
      sellerName,
      createdAt: new Date().toISOString(),
      views: 0
    };

    onSubmit(newAd);
    setShowSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs select-none">
      
      {!showSuccess ? (
        <div 
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white neo-border rounded-2xl neo-shadow-lg flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-white border-b-3 border-slate-900">
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
              سامانه رایگان درج آگهی ملکی و خودرو گلپا-نست
            </h2>
            <button
              onClick={onClose}
              id="close_submit_modal_btn"
              className="p-1 px-2.5 rounded-md border-2 border-slate-900 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-all"
            >
              انصراف
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="p-6 space-y-5 overflow-y-auto">
            {errorText && (
              <div className="p-3 bg-rose-50 border-2 border-rose-500 rounded-lg text-xs font-black text-rose-800 text-right">
                ⚠️ خطا در ثبت: {errorText}
              </div>
            )}

            {/* Step 1: Type Selection */}
            <div>
              <label className="block text-xs font-black text-slate-800 mb-2">نوع آگهی‌نامه:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setType('estate');
                    setCategory('');
                  }}
                  className={`p-3.5 rounded-xl border-2 font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    type === 'estate'
                      ? 'bg-amber-100 border-slate-900 shadow-sm ring-1 ring-amber-450'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-[#F59E0B]" />
                  📝 ملک و آپارتمان (گلپایگان)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType('car');
                    setCategory('');
                  }}
                  className={`p-3.5 rounded-xl border-2 font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    type === 'car'
                      ? 'bg-blue-50 border-slate-900 shadow-sm ring-1 ring-blue-450'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <Car className="w-5 h-5 text-blue-500" />
                  🚗 خودرو و موتورسیکلت (گلپایگان)
                </button>
              </div>
            </div>

            {/* Split layout: Category & DealType */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1.5">دسته‌بندی مربوطه:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full neo-border rounded-lg bg-slate-50 p-2 text-xs font-bold outline-none"
                >
                  {(type === 'estate' ? ESTATE_CATEGORIES : CAR_CATEGORIES).slice(1).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-800 mb-1.5">فرمت معامله:</label>
                <div className="grid grid-cols-3 gap-1 borders p-1 neo-border rounded-lg bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setDealType('sell')}
                    className={`py-1 text-[10px] font-black rounded ${dealType === 'sell' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                  >
                    فروش نقدی
                  </button>
                  <button
                    type="button"
                    disabled={type === 'car'}
                    onClick={() => setDealType('rent')}
                    className={`py-1 text-[10px] font-black rounded disabled:opacity-35 ${dealType === 'rent' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                  >
                    رهن و اجاره
                  </button>
                  <button
                    type="button"
                    onClick={() => setDealType('exchange')}
                    className={`py-1 text-[10px] font-black rounded ${dealType === 'exchange' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                  >
                    معاوضه
                  </button>
                </div>
              </div>
            </div>

            {/* Location & Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-xs font-black text-slate-800 mb-1.5">محله یا محدوده در گلپایگان:</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full neo-border rounded-lg bg-slate-50 p-2 text-xs font-bold outline-none"
                >
                  {GOLPA_NEIGHBORHOODS.slice(1).map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-1">
                <label className="block text-xs font-black text-slate-800 mb-1.5">عنوان شیوا و کوتاه آگهی:</label>
                <input
                  type="text"
                  placeholder="مثال: آپارتمان ۱۰۰ متری فاز یک مسکن مهر"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full neo-border rounded-lg bg-slate-50 p-2 text-xs font-bold outline-none"
                  required
                />
              </div>
            </div>

            {/* Financial sections */}
            <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-xl space-y-4">
              <h4 className="text-xs font-black text-slate-800 border-b pb-1">اطلاعات مالی معامله:</h4>
              
              {dealType === 'rent' ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 mb-1">اجاره ماهیانه (تومان):</label>
                    <input
                      type="number"
                      placeholder="مثال: ۳۵۰۰۰۰۰"
                      value={rent}
                      onChange={(e) => setRent(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-black outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 mb-1">ودیعه رهن مسکن (تومان):</label>
                    <input
                      type="number"
                      placeholder="مثال: ۱۵۰۰۰۰۰۰۰"
                      value={mortgage}
                      onChange={(e) => setMortgage(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-black outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 mb-1">قیمت کل پیشنهادی (تومان):</label>
                  <input
                    type="number"
                    placeholder="مثال: ۸۵۰۰۰۰۰۰۰"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full neo-border rounded-lg bg-white p-2 text-xs font-black outline-none"
                    required
                  />
                </div>
              )}
            </div>

            {/* Dynamic specs details panel */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50/50">
              <div className="col-span-3 text-xs font-extrabold text-slate-800 -mb-2">مشخصات فنی ملک یا خودروی شما:</div>
              {type === 'estate' ? (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">فضای کل (متر مربع):</label>
                    <input
                      type="number"
                      placeholder="مثال: ۱۲۰"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">تعداد اتاق:</label>
                    <input
                      type="number"
                      placeholder="مثال: ۲"
                      value={rooms}
                      onChange={(e) => setRooms(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">سال ساخت ملک:</label>
                    <input
                      type="text"
                      placeholder="مثال: ۱۳۹۸"
                      value={estateYear}
                      onChange={(e) => setEstateYear(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">سال تولید خودرو:</label>
                    <input
                      type="text"
                      placeholder="مثال: ۱۴۰۱"
                      value={carYear}
                      onChange={(e) => setCarYear(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">میزان کارکرد (کیلومتر):</label>
                    <input
                      type="number"
                      placeholder="کارکرد واقعی"
                      value={mileage}
                      onChange={(e) => setMileage(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">رنگ بدنه:</label>
                    <input
                      type="text"
                      placeholder="مثال: خاکستری متالیک"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-full neo-border rounded-lg bg-white p-2 text-xs font-bold outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Common block: Description */}
            <div>
              <label className="block text-xs font-black text-slate-800 mb-1">توضیحات جامع و تکمیلی آگهی:</label>
              <textarea
                placeholder="توضیحات مفید شامل وضعیت سند، کارکرد دقیق، معاوضه یا تخفیف‌ها..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full neo-border rounded-lg bg-slate-50 p-2.5 text-xs font-bold outline-none"
                required
              />
            </div>

            {/* Custom Drag & Drop image simulator wrapper */}
            <div>
              <label className="block text-xs font-black text-slate-800 mb-1">ارسال عکس (اختیاری):</label>
              <div className="neo-border rounded-xl p-4 bg-slate-50 border-dashed border-slate-400 border-2 text-center relative hover:bg-slate-100 transition-colors">
                <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <span className="block text-[10px] text-slate-600 font-bold mb-1">عکس‌های خود را باز کنید یا آدرس لینک عکس را پیست کنید</span>
                <input
                  type="text"
                  placeholder="آدرس اینترنتی تصویر را اینجا بنویسید..."
                  value={uploadedUrl}
                  onChange={(e) => setUploadedUrl(e.target.value)}
                  className="w-full mt-1.5 neo-border bg-white text-[10px] p-2 rounded outline-none"
                />
              </div>
            </div>

            {/* Step 3: Owner info */}
            <div className="grid grid-cols-2 gap-4 p-4 border-2 border-slate-900 rounded-xl bg-orange-50/50">
              <div className="col-span-2 text-xs font-extrabold text-orange-950 -mb-2">⚠️ اطلاعات اختصاصی صاحب آگهی (غیرقابل نمایش عمومی):</div>
              <div>
                <label className="block text-[10px] font-bold text-orange-900 mb-1">تلفن همراه فروشنده:</label>
                <input
                  type="text"
                  placeholder="مثال: 09123456789"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  className="w-full neo-border rounded-lg bg-white p-2 text-xs font-black outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-orange-900 mb-1">نام کامل فروشنده / مالک:</label>
                <input
                  type="text"
                  placeholder="مثال: علیرضا قربانی"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="w-full neo-border rounded-lg bg-white p-2 text-xs font-black outline-none"
                  required
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-slate-200 flex gap-3">
              <button
                type="submit"
                id="submit_ad_send_btn"
                className="flex-1 neo-btn cursor-pointer bg-[#F59E0B] hover:bg-amber-600 text-slate-950 py-3 rounded-xl font-extrabold text-xs text-center"
              >
                ثبت و ارسال جهت تایید ادمین
              </button>
            </div>

          </form>
        </div>
      ) : (
        /* SUCCESS DIALOGUE BANNER */
        <div className="relative w-full max-w-md bg-white neo-border rounded-2xl neo-shadow-lg p-6 text-center">
          <div className="w-16 h-16 bg-emerald-100 border-3 border-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 neo-shadow-sm">
            <CheckCircle className="w-8 h-8 text-emerald-600 stroke-[2.5]" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 mb-2">آگهی شما با موفقیت ثبت گردید!</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-bold mb-6 text-justify">
            آگهی شما تحت مشخصات ثبت شده وارد چرخه نظارت شده است. به محض بررسی و تایید توسط بازرس رسمی معامله امن گلپا-نست (معمولاً در کمتر از ۵ دقیقه)، آگهی شما فعال و نشان داده خواهد شد. همچنین اطلاعات تماس شما طبق منشور پلتفرم به خریداران ابلاغ نشده و منحصراً بر پایه کارگزار به چت پشتیبانی متصل خواهد شد.
          </p>
          <button
            onClick={onClose}
            id="success_banner_close_btn"
            className="w-full neo-btn cursor-pointer bg-[#F59E0B] text-slate-950 py-2.5 rounded-xl font-bold text-xs"
          >
            بستن و بازگشت به آگهی‌نامه‌ها
          </button>
        </div>
      )}

    </div>
  );
}
