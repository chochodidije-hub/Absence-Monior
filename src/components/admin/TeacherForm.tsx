import React, { useState } from 'react';

interface TeacherFormProps {
  onSave: (teacher: any) => void;
  onCancel: () => void;
}

export const TeacherForm = ({ onSave, onCancel }: TeacherFormProps) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (name && username && password) {
      onSave({
        id: Date.now(),
        name,
        username,
        password,
        status: 'Active',
        assignedClasses: []
      });
    }
  };

  return (
    <div className="space-y-4" dir="rtl">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">الاسم الكامل</label>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" 
          placeholder="أدخل الاسم الكامل" 
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">اسم المستخدم</label>
        <input 
          type="text" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" 
          placeholder="أدخل اسم المستخدم" 
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">كلمة المرور</label>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" 
          placeholder="أدخل كلمة المرور" 
        />
      </div>
      <div className="flex gap-3 pt-4">
        <button 
          onClick={handleSubmit}
          className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all active:scale-95"
        >
          حفظ
        </button>
        <button 
          onClick={onCancel}
          className="flex-1 bg-white border border-slate-200 text-slate-600 font-bold py-3 rounded-xl hover:bg-slate-100 transition-all active:scale-95"
        >
          إلغاء
        </button>
      </div>
    </div>
  );
};
