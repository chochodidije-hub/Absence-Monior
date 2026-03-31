import React, { useRef } from 'react';
import { Plus, AlertCircle, BookOpen, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatVerifiedTime } from '../../lib/timeUtils';

interface TeacherControlsProps {
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedGroup: 'all' | 'group1' | 'group2';
  onGroupChange: (val: 'all' | 'group1' | 'group2') => void;
  onSave: () => void;
  showSuccess: boolean;
  selectedSubject: string;
  onSubjectChange: (val: string) => void;
  selectedDuration: string;
  onDurationChange: (val: string) => void;
  selectedClass: string | null;
  selectedBranch: string;
  assignedClasses: any[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  currentTime: Date;
}

export const TeacherControls = ({
  onImport,
  selectedGroup,
  onGroupChange,
  onSave,
  showSuccess,
  selectedSubject,
  onSubjectChange,
  selectedDuration,
  onDurationChange,
  selectedClass,
  selectedBranch,
  assignedClasses,
  searchQuery,
  onSearchChange,
  currentTime
}: TeacherControlsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Determine branch from selectedClass object if possible, otherwise use selectedBranch
  const currentClassObj = assignedClasses.find(c => c.name === selectedClass);
  const effectiveBranch = currentClassObj?.branch || selectedBranch;

  const isLiterary = effectiveBranch === 'آداب';

  const baseSubjects = [
    'اللغة العربية', 
    'اللغة الفرنسية', 
    'اللغة الإنجليزية', 
    'الرياضيات', 
    'علوم الحياة والأرض', 
    'المعلوميات', 
    'التربية البدنية', 
    'الاجتماعيات', 
    'التربية الإسلامية', 
    'الفلسفة'
  ];

  // Dynamically filter subjects: 'الفيزياء والكيمياء' is excluded for Literary branch
  const subjects = isLiterary 
    ? baseSubjects 
    : [...baseSubjects.slice(0, 5), 'الفيزياء والكيمياء', ...baseSubjects.slice(5)];

  const isSaveDisabled = !selectedSubject || !selectedDuration;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-6 flex-1">
          {/* Group Selection Buttons */}
          <div className="flex items-center bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <button
              onClick={() => onGroupChange('all')}
              className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${
                selectedGroup === 'all' 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              القسم كامل
            </button>
            <button
              onClick={() => onGroupChange('group1')}
              className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${
                selectedGroup === 'group1' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              الفوج 1
            </button>
            <button
              onClick={() => onGroupChange('group2')}
              className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${
                selectedGroup === 'group2' 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              الفوج 2
            </button>
          </div>

          {/* Subject Selection */}
          <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 flex-1 max-w-xs">
            <BookOpen className="w-5 h-5 text-slate-400" />
            <select
              value={selectedSubject}
              onChange={(e) => onSubjectChange(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-slate-700 w-full cursor-pointer"
            >
              <option value="">اختر المادة...</option>
              {subjects.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          {/* Duration Selection */}
          <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 flex-1 max-w-[150px]">
            <select
              value={selectedDuration}
              onChange={(e) => onDurationChange(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-slate-700 w-full cursor-pointer"
            >
              <option value="">الحصة...</option>
              <option value="1h">ساعة واحدة</option>
              <option value="2h">ساعتان</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 flex-1 max-w-xs">
            <input 
              type="text"
              placeholder="بحث عن تلميذ..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-slate-700 w-full placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <AnimatePresence>
            {showSuccess && (
              <motion.span 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-emerald-600 font-bold text-sm flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100"
              >
                <AlertCircle className="w-4 h-4" />
                تم الحفظ والمزامنة بنجاح
              </motion.span>
            )}
          </AnimatePresence>
          <button 
            onClick={onSave}
            disabled={isSaveDisabled}
            className={`px-8 py-3 rounded-2xl font-black transition-all shadow-lg active:scale-95 flex flex-col items-center justify-center leading-tight ${
              isSaveDisabled 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100'
            }`}
          >
            <span className="text-sm">حفظ ورفع البيانات</span>
            <div className="flex items-center gap-1 mt-0.5 opacity-80">
              <ShieldCheck className="w-3 h-3" />
              <span className="text-[10px] font-mono tracking-tighter">Verified: {formatVerifiedTime(currentTime)}</span>
            </div>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={onImport} 
          accept=".csv, .xlsx, .xls" 
          className="hidden" 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 w-full max-w-md justify-center"
        >
          <Plus className="w-6 h-6" />
          استيراد بيانات مسار من الجهاز
        </button>
        
        <button 
          onClick={() => {
            const csvContent = "الاسم الكامل,رقم مسار,القسم,المستوى,المسلك\nمحمد أمين,G123456789,TCSF-1,TCSF,Sciences\nفاطمة الزهراء,K987654321,TCSF-1,TCSF,Sciences";
            const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.setAttribute("href", url);
            link.setAttribute("download", "sample_students.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          className="text-xs text-slate-400 hover:text-slate-600 font-bold transition-colors underline"
        >
          تحميل نموذج ملف الاستيراد (CSV)
        </button>
      </div>
    </div>
  );
};
