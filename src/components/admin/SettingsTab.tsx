import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SettingsTabProps {
  settings: any;
  setSettings: any;
  onFactoryReset: () => void;
}

export const SettingsTab = ({ settings, setSettings, onFactoryReset }: SettingsTabProps) => {
  const [pendingWipe, setPendingWipe] = useState(false);

  return (
    <motion.div
      key="Settings"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="max-w-2xl mx-auto"
    >
      <div dir="rtl" className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">الإعدادات</h2>
        <p className="text-slate-500 mt-1 text-lg">تخصيص إعدادات النظام</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100" dir="rtl">
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">اسم النظام</label>
            <input 
              type="text" 
              value={settings.systemName}
              onChange={(e) => setSettings({...settings, systemName: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none font-bold" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">السنة الدراسية</label>
            <input 
              type="text" 
              value={settings.academicYear}
              onChange={(e) => setSettings({...settings, academicYear: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none font-bold" 
            />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <span className="font-bold text-slate-700">تفعيل التنبيهات</span>
            <button 
              onClick={() => setSettings({...settings, notifications: !settings.notifications})}
              className={`w-12 h-6 rounded-full transition-all relative ${settings.notifications ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.notifications ? 'right-7' : 'right-1'}`} />
            </button>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h4 className="text-sm font-black text-red-500 mb-4">منطقة الخطر (Danger Zone)</h4>
            <button 
              onClick={() => {
                // Function A: Reset Button (scheduleWipe)
                if (window.confirm("مسح شامل؟")) {
                  (window as any).pendingSystemWipe = true;
                  alert("تمت الجدولة؛ اضغط 'حفظ التغييرات' للتنفيذ.");
                  setPendingWipe(true); // Keep local state for UI feedback
                }
              }}
              className={`w-full px-6 py-4 border font-black rounded-2xl transition-all flex items-center justify-center gap-3 ${
                pendingWipe ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'
              }`}
            >
              <span>{pendingWipe ? "⚠️ تم جدولة التطهير (اضغط حفظ للتنفيذ)" : "تطهير كافة البيانات الوهمية"}</span>
            </button>
          </div>
        </div>
        <div className="p-8 bg-slate-50 flex justify-end">
          <button 
            onClick={() => {
              // Task 3: Check for pendingSystemWipe flag
              if ((window as any).pendingSystemWipe) {
                onFactoryReset();
              } else {
                alert("تم حفظ الإعدادات بنجاح.");
              }
            }}
            className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all active:scale-95"
          >
            حفظ التغييرات
          </button>
        </div>
      </div>
    </motion.div>
  );
};
