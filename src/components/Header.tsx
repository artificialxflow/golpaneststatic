/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, PlusCircle, Building2, Car, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onOpenSubmitAd: () => void;
  activeFilterType: 'all' | 'estate' | 'car';
  setFilterType: (type: 'all' | 'estate' | 'car') => void;
  onOpenAdminPanel: () => void;
  isAdminMode: boolean;
}

export default function Header({
  onSearchChange,
  searchQuery,
  onOpenSubmitAd,
  activeFilterType,
  setFilterType,
  onOpenAdminPanel,
  isAdminMode
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b-3 border-slate-900 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div 
              onClick={() => setFilterType('all')} 
              className="neo-border bg-[#F59E0B] px-3 py-1 cursor-pointer rounded-lg neo-shadow-sm active:scale-95 transition-transform flex items-center gap-1.5"
              id="header_logo_container"
            >
              <div className="flex -space-x-1 space-x-reverse items-center justify-center font-bold bg-[#0F172A] text-[#F59E0B] w-7 h-7 rounded-md text-xs border border-amber-500">
                <span>گل</span>
              </div>
              <span className="font-extrabold text-[#0F172A] tracking-tight text-lg selection:bg-slate-900 select-none">
                گلپـا‌<span className="text-amber-800">نِست</span>
              </span>
            </div>
            
            {/* Tagline on desktop */}
            <span className="hidden md:inline-block text-xs font-semibold px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-slate-500">
              کارگزاری امن مسکن و خودرو
            </span>
          </div>

          {/* Core Search box */}
          <div className="flex-1 max-w-md relative">
            <div className="relative">
              <input
                id="header_search_input"
                type="text"
                placeholder="جستجو در بین املاک و خودروهای گلپایگان..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full neo-border rounded-lg bg-slate-50 py-2 pr-11 pl-4 text-xs font-medium focus:bg-white focus:outline-none focus:ring-0 placeholder:text-slate-400"
              />
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            
            {/* Quick type toggle filters (desktop) */}
            <div className="hidden lg:flex items-center gap-1 border-2 border-slate-950 p-1 rounded-lg bg-slate-50">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                  activeFilterType === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                همه
              </button>
              <button
                onClick={() => setFilterType('estate')}
                className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1 transition-colors ${
                  activeFilterType === 'estate'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                املاک
              </button>
              <button
                onClick={() => setFilterType('car')}
                className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1 transition-colors ${
                  activeFilterType === 'car'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Car className="w-3.5 h-3.5" />
                خودرو
              </button>
            </div>

            {/* Admin toggle icon */}
            <button
              onClick={onOpenAdminPanel}
              id="admin_panel_toggle_btn"
              className={`p-2 rounded-lg neo-border flex items-center gap-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                isAdminMode 
                  ? 'bg-orange-500 text-white shadow-active' 
                  : 'bg-emerald-50 text-slate-800 hover:bg-emerald-100 shadow-[2px_2px_0px_0px_#0f172a]'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline">پنل نظارت ادمین</span>
            </button>

            {/* Submit Ad free */}
            <button
              onClick={onOpenSubmitAd}
              id="submit_ad_header_btn"
              className="neo-btn cursor-pointer bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 px-4 py-2 rounded-lg text-xs font-extrabold flex items-center gap-1.5"
            >
              <PlusCircle className="w-4.5 h-4.5 stroke-[2.5]" />
              <span>ثبت آگهی جدید</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
