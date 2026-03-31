import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onSave: () => void;
}

export const Modal = ({ title, children, onClose, onSave }: ModalProps) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" dir="rtl">
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
    >
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>
      <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
        {children}
      </div>
      <div className="p-6 bg-slate-50 flex gap-3">
        <button 
          onClick={onSave}
          className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all active:scale-95"
        >
          حفظ
        </button>
        <button 
          onClick={onClose}
          className="flex-1 bg-white border border-slate-200 text-slate-600 font-bold py-3 rounded-xl hover:bg-slate-100 transition-all active:scale-95"
        >
          إلغاء
        </button>
      </div>
    </motion.div>
  </div>
);
