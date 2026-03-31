import React from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2 } from 'lucide-react';

interface TeachersTabProps {
  teachers: any[];
  onAddClick: () => void;
  onAssignClick: (teacher: any) => void;
  onResetClick: (teacher: any) => void;
  onDeleteClick: (id: number) => void;
}

export const TeachersTab = ({ 
  teachers, 
  onAddClick, 
  onAssignClick, 
  onResetClick, 
  onDeleteClick 
}: TeachersTabProps) => {
  return (
    <motion.div
      key="Teachers"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div dir="rtl">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">إدارة الأساتذة</h2>
          <p className="text-slate-500 mt-1 text-lg">لوحة التحكم في حسابات الأساتذة</p>
        </div>
        <button 
          onClick={onAddClick}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" />
          إضافة أستاذ
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" dir="rtl">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-bold text-slate-700 uppercase tracking-wider text-right">الاسم الكامل</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-700 uppercase tracking-wider text-right">اسم المستخدم</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-700 uppercase tracking-wider text-right">الحالة</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-700 uppercase tracking-wider text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">{teacher.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-mono text-right">{teacher.username}</td>
                  <td className="px-6 py-4 text-sm text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      teacher.status === 'Active' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {teacher.status === 'Active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => onAssignClick(teacher)}
                        className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-900 hover:text-white transition-all"
                      >
                        تحديد الأقسام
                      </button>
                      <button 
                        onClick={() => onResetClick(teacher)}
                        className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-900 hover:text-white transition-all"
                      >
                        إعادة تعيين كلمة المرور
                      </button>
                      <button 
                        onClick={() => onDeleteClick(teacher.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="حذف الحساب"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
