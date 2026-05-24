/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Smartphone, Download, X, CheckSquare } from 'lucide-react';

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem('pwa_install_dismissed');
    const isInstalled = localStorage.getItem('pwa_installed');
    
    if (isInstalled) {
      setInstalled(true);
    } else if (!isDismissed) {
      // Show prompt after a slight delay
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleInstall = () => {
    localStorage.setItem('pwa_installed', 'true');
    setInstalled(true);
    setTimeout(() => {
      setShowPrompt(false);
    }, 2000);
  };

  const handleDismiss = () => {
    localStorage.setItem('pwa_install_dismissed', 'true');
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:right-auto sm:left-6 z-50 max-w-sm bg-white neo-border rounded-xl p-4 shadow-neo flex items-start gap-3 animate-bounce-short">
      
      {!installed ? (
        <>
          <div className="p-2 rounded-lg bg-emerald-100 border-2 border-slate-900 text-emerald-800 shrink-0">
            <Smartphone className="w-5 h-5 stroke-[2.5]" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-extrabold text-xs text-slate-900 mb-0.5">نصب مستقیم گلپا‌نست روی گوشی</h4>
            <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
              با نصب نسخه PWA، بازارچه خودرو و املاک گلپایگان را بدون نیاز به دانلود از بازار، همیشه در دسترس داشته باشید.
            </p>
            
            <div className="flex gap-2 mt-3 text-[10px] font-black">
              <button
                onClick={handleInstall}
                className="px-3 py-1 bg-[#FACC15] border border-slate-900 rounded shadow-sm hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                دانلود و نصب سریع
              </button>
              <button
                onClick={handleDismiss}
                className="px-2 py-1 text-slate-500 bg-slate-100 border border-slate-300 rounded hover:bg-slate-200 transition"
              >
                بعداً یادآوری کن
              </button>
            </div>
          </div>
          
          <button 
            onClick={handleDismiss}
            className="text-slate-400 hover:text-slate-700 transition cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </>
      ) : (
        <div className="flex items-center gap-2 py-1.5 w-full text-emerald-700 font-black text-xs">
          <CheckSquare className="w-5 h-5 text-emerald-600 stroke-[2.5] shrink-0" />
          <span>وب‌اپلیکیشن گلپا-نست با موفقیت روی صفحه اصلی تلفن شما نصب گردید!</span>
        </div>
      )}
    </div>
  );
}
