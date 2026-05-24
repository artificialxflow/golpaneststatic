/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Calendar, CheckCheck, Landmark, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';
import { ChatRoom, Ad } from '../types';
import { formatPersianNumber } from './AdCard';

interface ChatRoomProps {
  chatRooms: ChatRoom[];
  activeRoomId: string | null;
  setActiveRoomId: (id: string | null) => void;
  onSendMessage: (roomId: string, text: string, sender: 'user' | 'admin') => void;
  onInitializeRoom: (ad: Ad) => string; // Returns created roomId
}

export default function ChatRoomComponent({
  chatRooms,
  activeRoomId,
  setActiveRoomId,
  onSendMessage,
  onInitializeRoom
}: ChatRoomProps) {
  
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeRoomId, chatRooms]);

  const activeRoom = chatRooms.find(r => r.id === activeRoomId) || chatRooms[0] || null;

  const handleSend = () => {
    if (!inputText.trim() || !activeRoom) return;
    const currentRoomId = activeRoom.id;
    onSendMessage(currentRoomId, inputText, 'user');
    setInputText('');

    // Simulated operator auto-reply fallback
    setTimeout(() => {
      onSendMessage(
        currentRoomId,
        'ممنون از پیام شما. کارشناسان ما پیام شما را دریافت کردند و تا دقایقی دیگر پاسختان را ارسال کرده یا مستقیماً جهت هماهنگی با شما ارتباط خواهند گرفت.',
        'admin'
      );
    }, 1500);
  };

  const handleQuickQuestion = (question: string, reply: string) => {
    if (!activeRoom) return;
    const currentRoomId = activeRoom.id;
    
    // Send user message
    onSendMessage(currentRoomId, question, 'user');

    // Send corresponding admin response
    setTimeout(() => {
      onSendMessage(currentRoomId, reply, 'admin');
    }, 1200);
  };

  // Pre-configured Persian quick inquiries
  const quickQuestions = [
    {
      q: 'کارت کارشناسی و سلامت مدارک موجوده؟ 📋',
      a: 'بله، تمامی اسناد ثبتی مسکن و تاییدیه کارشناسی تشخیص رنگ خودروها توسط مراجع کارگزاری گلپا-نست اخذ شده و کپی رسمی آن زمان هماهنگی به رویت شما میرسد.'
    },
    {
      q: 'شرایط تخفیف یا پیش‌پرداخت چیه؟ 💳',
      a: 'خریدها کلاً نقدی بوده و بخشی از قیمت با اقساط بسیار کوتاه‌مدت یا چک صیادی بنفش با حضور معتمدین بلامانع است. فروشنده همیشه درصد جزیی تخفیف برکت پای قرارداد میدهد.'
    },
    {
      q: 'امکان بازدید حضوری در کدام محله است؟ 📅',
      a: 'بازدیدهای حضوری همه‌روزه از ساعت ۹ صبح الی ۸ شب حتی در روزهای تعطیل فراهم است. بازه دلخواهتان را مشخص کنید تا لوکیشن دقیق کارگزاری در همان محله پیامک شود.'
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border-3 border-slate-900 rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_#0f172a] min-h-[70vh] lg:h-[75vh]">
        
        {/* RIGHT SIDEBAR: Chat lists */}
        <div className={`lg:col-span-4 border-l-3 border-slate-900 flex flex-col bg-slate-50 ${activeRoomId ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 bg-white border-b-2 border-slate-900 flex justify-between items-center">
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
              <MessageSquare className="w-4.5 h-4.5 text-slate-900" />
              صندوق مکالمات گلپا-نِست
            </h3>
            <span className="text-[10px] bg-slate-100 border border-slate-300 font-extrabold px-2 py-0.5 rounded text-slate-600">
              {chatRooms.length} گفتگو
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {chatRooms.map((room) => {
              const lastMsg = room.messages[room.messages.length - 1];
              const isSelected = activeRoomId === room.id;
              
              return (
                <div
                  key={room.id}
                  onClick={() => setActiveRoomId(room.id)}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-100 border-slate-900 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={room.adImage}
                      alt={room.adTitle}
                      className="w-10 h-10 object-cover rounded-lg border border-slate-900"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h4 className="font-black text-xs text-slate-900 truncate">
                          {room.adTitle}
                        </h4>
                        {room.unreadCount > 0 && (
                          <span className="h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500 font-bold truncate">
                        {lastMsg ? lastMsg.text : 'بدون پیام'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LEFT COMPONENT: Chat messages container */}
        <div className={`lg:col-span-8 flex flex-col bg-slate-50/50 ${!activeRoomId ? 'hidden lg:flex justify-center items-center p-12' : 'flex'}`}>
          
          {!activeRoom ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F59E0B] border-3 border-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 neo-shadow-sm">
                <MessageSquare className="w-8 h-8 text-slate-950" />
              </div>
              <h3 className="font-extrabold text-base text-slate-800 mb-1">مکالمه‌ای انتخاب نشده است</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                برای گفتگو در مورد هر املاک یا خودرویی، از میان کارت‌های آگهی دکمه «کارگزار آگهی» را انتخاب کنید.
              </p>
            </div>
          ) : (
            <>
              {/* Active Chat Header */}
              <div className="p-4 bg-white border-b-2 border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <button 
                    onClick={() => setActiveRoomId(null)}
                    className="lg:hidden p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100"
                  >
                    <ArrowRight className="w-4 h-4 text-slate-700" />
                  </button>
                  <img
                    src={activeRoom.adImage}
                    alt={activeRoom.adTitle}
                    className="w-10 h-10 object-cover rounded-lg border-2 border-slate-900"
                  />
                  <div className="min-w-0">
                    <h3 className="font-black text-xs text-slate-900 truncate">
                      {activeRoom.adTitle}
                    </h3>
                    <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                      <UserCheck className="w-3 h-3" />
                      اپراتور ناظر: آقای صالحی (املاکی و خودرویی)
                    </span>
                  </div>
                </div>
                
                <span className="hidden sm:inline-block text-[10px] font-bold py-1 px-2.5 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded">
                  ارتباط مستقیم گلپایگان
                </span>
              </div>

              {/* Message Display Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="text-center my-2">
                  <span className="inline-block text-[9px] bg-slate-200/80 border border-slate-300 text-slate-500 font-black px-3 py-0.5 rounded-full">
                    مذاکرات با نظارت ادمین و طبق تعرفه قانونی صنف کلید می‌خورد
                  </span>
                </div>

                {activeRoom.messages.length === 0 && (
                  <div className="text-center text-slate-400 py-12 text-xs">
                    مکالمه جدید را آغاز کنید...
                  </div>
                )}

                {activeRoom.messages.map((msg) => {
                  const isAdmin = msg.sender === 'admin';
                  const formattedTime = new Date(msg.timestamp).toLocaleTimeString('fa-IR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <div
                      key={msg.id}
                      className={`flex w-full ${isAdmin ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-[75%] rounded-xl p-3 border-2 transition-all ${
                        isAdmin
                          ? 'bg-slate-100 border-slate-300 text-slate-800 rounded-tr-none shadow-sm'
                          : 'bg-emerald-50 border-emerald-900/30 text-slate-900 rounded-tl-none shadow-sm'
                      }`}>
                        <div className="text-[10px] font-extrabold text-[#64748B] mb-1 flex items-center justify-between gap-4">
                          <span>{isAdmin ? '🔵 منشی رسمی کارگزاری' : '🟢 مشتری (شما)'}</span>
                          <span className="text-[8px] font-medium opacity-70">{formattedTime}</span>
                        </div>
                        <p className="text-xs leading-relaxed font-semibold text-right">
                          {msg.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Inquiry Options */}
              <div className="px-4 py-2 border-t border-slate-200 bg-white/70 overflow-x-auto flex gap-2 scrollbar-none">
                {quickQuestions.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuestion(chip.q, chip.a)}
                    className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-900 bg-slate-50 hover:bg-amber-100 text-[10px] font-black text-slate-700 transition-colors cursor-pointer"
                  >
                    {chip.q}
                  </button>
                ))}
              </div>

              {/* Message Input controls */}
              <div className="p-4 bg-white border-t-3 border-slate-900 flex gap-2">
                <input
                  type="text"
                  placeholder="پیام خود را درباره این آگهی وارد کنید..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="flex-1 neo-border bg-slate-50 py-2.5 px-4 rounded-lg focus:bg-white text-xs font-bold outline-none placeholder:text-slate-400"
                />
                <button
                  onClick={handleSend}
                  id="send_message_button"
                  className="px-4 py-2.5 bg-[#F59E0B] hover:bg-amber-600 cursor-pointer text-slate-900 rounded-lg neo-border shadow-sm flex items-center justify-center transition-transform active:scale-95"
                >
                  <Send className="w-4.5 h-4.5 stroke-[2.5]" />
                </button>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
