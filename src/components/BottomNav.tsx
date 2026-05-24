/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Grid, MessageSquare, Heart, Shield } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'categories' | 'chat' | 'admin' | 'saved';
  setActiveTab: (tab: 'home' | 'categories' | 'chat' | 'admin' | 'saved') => void;
  unreadCount: number;
}

export default function BottomNav({ activeTab, setActiveTab, unreadCount }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 right-0 left-0 z-40 lg:hidden bg-white border-t-3 border-slate-900 px-4 py-1 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around h-14">
        
        {/* Home */}
        <button
          onClick={() => setActiveTab('home')}
          id="bottom_nav_home_btn"
          className={`flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-lg transition-all ${
            activeTab === 'home'
              ? 'text-slate-950 font-black'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Home className={`w-5.5 h-5.5 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          <span className="text-[10px] mt-0.5">خانه</span>
        </button>

        {/* Categories */}
        <button
          onClick={() => setActiveTab('categories')}
          id="bottom_nav_categories_btn"
          className={`flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-lg transition-all ${
            activeTab === 'categories'
              ? 'text-slate-950 font-black'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Grid className={`w-5.5 h-5.5 ${activeTab === 'categories' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          <span className="text-[10px] mt-0.5">دسته‌بندی</span>
        </button>

        {/* Chat */}
        <button
          onClick={() => setActiveTab('chat')}
          id="bottom_nav_chat_btn"
          className={`relative flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-lg transition-all ${
            activeTab === 'chat'
              ? 'text-slate-950 font-black'
              : 'text-slate-500 font-medium'
          }`}
        >
          {unreadCount > 0 && (
            <span className="absolute top-1 right-5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white border border-slate-900 animate-bounce">
              {unreadCount}
            </span>
          )}
          <MessageSquare className={`w-5.5 h-5.5 ${activeTab === 'chat' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          <span className="text-[10px] mt-0.5">گفتگو (پشتیبانی)</span>
        </button>

        {/* Saved */}
        <button
          onClick={() => setActiveTab('saved')}
          id="bottom_nav_saved_btn"
          className={`flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-lg transition-all ${
            activeTab === 'saved'
              ? 'text-slate-950 font-black'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Heart className={`w-5.5 h-5.5 ${activeTab === 'saved' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          <span className="text-[10px] mt-0.5">نشان‌ها</span>
        </button>

        {/* Admin Dashboard */}
        <button
          onClick={() => setActiveTab('admin')}
          id="bottom_nav_admin_btn"
          className={`flex flex-col items-center justify-center flex-1 py-1 px-2 rounded-lg transition-all ${
            activeTab === 'admin'
              ? 'text-slate-950 font-black'
              : 'text-slate-500 font-medium'
          }`}
        >
          <Shield className={`w-5.5 h-5.5 ${activeTab === 'admin' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          <span className="text-[10px] mt-0.5">نظارت ادمین</span>
        </button>

      </div>
    </nav>
  );
}
