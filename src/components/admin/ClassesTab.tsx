import React from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, BookOpen } from 'lucide-react';

interface ClassesTabProps {
  classes: any[];
  onAddClick: () => void;
  onDeleteClick: (id: number) => void;
}

export const ClassesTab = ({ classes, onAddClick, onDeleteClick }: ClassesTabProps) => {
  return (
    <motion.div
      key="Classes"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div dir="rtl">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">إدارة الأقسام</h2>
          <p className="text-slate-500 mt-1 text-lg">إضافة وحذف الأقسام الدراسية</p>
        </div>
        <button 
          onClick={onAddClick}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" />
          إضافة قسم
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" dir="rtl">
        {classes.map((cls) => (
          <div key={cls.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative">
            <button 
              onClick={() => onDeleteClick(cls.id)}
              className="absolute top-4 left-4 p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{cls.name}</h3>
                <p className="text-slate-500 font-medium">الشعبة: {cls.branch}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
