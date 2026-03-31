import React, { useState } from 'react';
import { sanitizeInput } from '../../lib/sanitize';

interface ClassAddFormProps {
  onSave: (data: any) => void;
}

export const ClassAddForm = ({ onSave }: ClassAddFormProps) => {
  const [name, setName] = useState('');
  const [branch, setBranch] = useState<'علوم' | 'آداب' | 'عام'>('عام');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeInput(name);
    if (cleanName) {
      onSave({ name: cleanName, branch });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">اسم القسم</label>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" 
          placeholder="مثال: TCSF-1" 
          autoFocus
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">الشعبة</label>
        <select 
          value={branch}
          onChange={(e) => setBranch(e.target.value as 'علوم' | 'آداب' | 'عام')}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none font-bold"
        >
          <option value="عام">عام</option>
          <option value="علوم">علوم</option>
          <option value="آداب">آداب</option>
        </select>
      </div>
      <button type="submit" className="hidden" id="class-add-submit" />
    </form>
  );
};
