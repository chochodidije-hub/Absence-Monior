import React from 'react';
import { AlertCircle, Edit2, Check, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AttendanceTableProps {
  students: any[];
  attendance: {[key: string]: 'present' | 'absent' | 'late'};
  onStatusChange: (massarId: string, status: 'present' | 'absent' | 'late') => void;
  onEditStudent: (student: any) => void;
}

export const AttendanceTable = ({
  students,
  attendance,
  onStatusChange,
  onEditStudent
}: AttendanceTableProps) => {
  if (students.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-20 text-center"
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-slate-400 italic font-bold text-lg">
            لا توجد بيانات تلاميذ لهذا القسم. يرجى استيراد البيانات أولاً.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {students.map((student) => {
          const mId = student.massar_id || student.massarId;
          const status = attendance[mId] || 'present';
          const isSummoned = student.status_flags?.is_summoned || student.is_summoned;
          const name = student.profile?.name || student.name;
          const orderNum = student.profile?.order_num || student.serialNumber;

          return (
            <motion.div 
              layout
              key={mId} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative group bg-white p-6 rounded-[2.5rem] border-2 transition-all duration-300 flex flex-col items-center gap-4 ${
                status === 'present' ? 'border-emerald-100 hover:border-emerald-200 shadow-emerald-50' :
                status === 'absent' ? 'border-red-100 hover:border-red-200 shadow-red-50' :
                'border-amber-100 hover:border-amber-200 shadow-amber-50'
              } hover:shadow-xl`}
            >
              {/* Serial Number Badge */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-black text-slate-500">{orderNum}</span>
              </div>

              {/* Edit Button */}
              <button 
                onClick={() => onEditStudent(student)}
                className="absolute top-4 left-4 p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              {/* Student Info */}
              <div className="mt-4 text-center w-full">
                {isSummoned && (
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="mb-3 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full flex items-center justify-center gap-2 animate-pulse"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                    <span className="text-[11px] font-black text-red-600 uppercase tracking-wider">موجه للإدارة فوراً</span>
                  </motion.div>
                )}
                
                <p className="text-base font-black text-slate-900 line-clamp-2 min-h-[3rem] leading-tight mb-1">
                  {name}
                </p>
                <p className="text-xs font-mono font-bold text-slate-400">
                  {mId}
                </p>
              </div>

              {/* Status Controls */}
              <div className="flex items-center justify-center gap-3 mt-2 w-full">
                <button
                  onClick={() => onStatusChange(mId, 'present')}
                  className={`flex-1 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    status === 'present' 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-105' 
                      : 'bg-emerald-50 text-emerald-500 hover:bg-emerald-100'
                  }`}
                >
                  <Check className="w-6 h-6" />
                </button>
                <button
                  onClick={() => onStatusChange(mId, 'absent')}
                  className={`flex-1 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    status === 'absent' 
                      ? 'bg-red-500 text-white shadow-lg shadow-red-200 scale-105' 
                      : 'bg-red-50 text-red-500 hover:bg-red-100'
                  }`}
                >
                  <X className="w-6 h-6" />
                </button>
                <button
                  onClick={() => onStatusChange(mId, 'late')}
                  className={`flex-1 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    status === 'late' 
                      ? 'bg-amber-500 text-white shadow-lg shadow-amber-200 scale-105' 
                      : 'bg-amber-50 text-amber-500 hover:bg-amber-100'
                  }`}
                >
                  <Clock className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
