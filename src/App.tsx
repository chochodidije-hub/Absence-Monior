/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, User, AlertCircle, Clock as ClockIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AdminDashboard from './components/AdminDashboard';
import TeacherInterface from './components/TeacherInterface';
import { getVerifiedTime, formatVerifiedDate, formatVerifiedTime } from './lib/timeUtils';
import { sanitizeInput } from './lib/sanitize';

// Initialize Global Flag
(window as any).pendingSystemWipe = false;

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState<'admin' | 'teacher' | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [verifiedTime, setVerifiedTime] = useState<Date>(new Date());

  // Global Time Polling (Casablanca GMT+1)
  useEffect(() => {
    const updateTime = async () => {
      const time = await getVerifiedTime();
      setVerifiedTime(time);
      console.log('Global Time Sync:', formatVerifiedDate(time), formatVerifiedTime(time));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000); // Poll every 60s
    return () => clearInterval(timer);
  }, []);

  const initialState = {
    teachers: [],
    classes: [
      { id: 1, name: 'TCS-1', branch: 'علوم' },
      { id: 2, name: 'TCS-2', branch: 'علوم' },
      { id: 3, name: 'TCS-3', branch: 'علوم' },
      { id: 4, name: 'TCLF-1', branch: 'آداب' },
      { id: 5, name: 'TCLF-2', branch: 'آداب' },
      { id: 6, name: 'TCLF-3', branch: 'آداب' },
    ],
    students: [],
    attendanceRecords: [],
    settings: {
      systemName: 'Absence Monitor',
      academicYear: '2025/2026',
      notifications: true,
    }
  };

  // Unified Database State with robust sync
  const [db, setDb] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('APP_DATABASE');
      const teachers = localStorage.getItem('TEACHER_ACCOUNTS');
      const classes = localStorage.getItem('CLASS_CONFIG');
      
      let dbObj: any = { ...initialState };

      if (saved) {
        const parsed = JSON.parse(saved);
        dbObj = { ...dbObj, ...parsed };
      }
      if (teachers) dbObj.teachers = JSON.parse(teachers);
      if (classes) dbObj.classes = JSON.parse(classes);
      
      // Data Integrity: Ensure required fields exist
      if (!dbObj.classes || dbObj.classes.length === 0) dbObj.classes = initialState.classes;
      if (!dbObj.settings) dbObj.settings = initialState.settings;
      
      return dbObj;
    } catch (e) {
      console.error('Failed to load database, resetting to initial state', e);
      return initialState;
    }
  });

  const handleFactoryReset = () => {
    // Force a complete wipe
    localStorage.clear();
    setDb(initialState);
    (window as any).pendingSystemWipe = false;
    window.location.reload();
  };

  const selectiveWipe = () => {
    if (confirm('هل أنت متأكد من مسح جميع البيانات؟ لا يمكن التراجع عن هذه العملية.')) {
      handleFactoryReset();
    }
  };

  // Expose system_clear_all_data and factoryReset to window for developer access
  useEffect(() => {
    (window as any).system_clear_all_data = selectiveWipe;
    (window as any).factoryReset = selectiveWipe;
    (window as any).finalFactoryReset = selectiveWipe;
    (window as any).selectiveWipe = selectiveWipe;
  }, []);

  useEffect(() => {
    try {
      const { teachers, classes, ...rest } = db;
      localStorage.setItem('APP_DATABASE', JSON.stringify(rest));
      localStorage.setItem('TEACHER_ACCOUNTS', JSON.stringify(teachers));
      localStorage.setItem('CLASS_CONFIG', JSON.stringify(classes));
    } catch (e) {
      console.error('Failed to save database', e);
    }
  }, [db]);

  const setTeachers = (val: any) => setDb((prev: any) => ({ ...prev, teachers: typeof val === 'function' ? val(prev.teachers) : val }));
  const setClasses = (val: any) => setDb((prev: any) => ({ ...prev, classes: typeof val === 'function' ? val(prev.classes) : val }));
  const setStudents = (val: any) => setDb((prev: any) => ({ ...prev, students: typeof val === 'function' ? val(prev.students) : val }));
  const setAttendanceRecords = (val: any) => setDb((prev: any) => ({ ...prev, attendanceRecords: typeof val === 'function' ? val(prev.attendanceRecords) : val }));
  const setSettings = (val: any) => setDb((prev: any) => ({ ...prev, settings: typeof val === 'function' ? val(prev.settings) : val }));

  const { teachers, classes, students, attendanceRecords, settings } = db;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanUsername = sanitizeInput(username);
    const cleanPassword = sanitizeInput(password);

    if (cleanUsername === 'admin' && cleanPassword === 'admin123') {
      setUserRole('admin');
      setCurrentUser({ name: 'Admin', role: 'admin' });
    } else {
      const teacher = teachers.find(t => t.username === cleanUsername && t.password === cleanPassword);
      if (teacher) {
        setUserRole('teacher');
        setCurrentUser(teacher);
      } else {
        setError('Invalid username or password');
      }
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentUser(null);
    setUsername('');
    setPassword('');
  };

  if (userRole === 'admin') {
    return (
      <AdminDashboard 
        onLogout={handleLogout} 
        teachers={teachers}
        setTeachers={setTeachers}
        classes={classes}
        setClasses={setClasses}
        students={students}
        setStudents={setStudents}
        attendanceRecords={attendanceRecords}
        setAttendanceRecords={setAttendanceRecords}
        settings={settings}
        setSettings={setSettings}
        onFactoryReset={selectiveWipe}
        onSelectiveWipe={selectiveWipe}
        verifiedTime={verifiedTime}
      />
    );
  }

  if (userRole === 'teacher') {
    const currentTeacherData = teachers.find(t => t.id === currentUser?.id);
    return (
      <TeacherInterface 
        onLogout={handleLogout} 
        teacher={currentTeacherData || currentUser} 
        allStudents={students} 
        setAllStudents={setStudents}
        attendanceRecords={attendanceRecords}
        setAttendanceRecords={setAttendanceRecords}
        classes={classes}
        verifiedTime={verifiedTime}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full"
      >
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Absence Monitor</h1>
          <p className="text-slate-500 mt-2">Please enter your credentials to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 ml-1" htmlFor="username">
              Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all outline-none text-slate-900 placeholder:text-slate-400"
                placeholder="Enter your username"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 ml-1" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all outline-none text-slate-900 placeholder:text-slate-400"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">
            Secure Access Control
          </p>
        </div>
      </motion.div>
    </div>
  );
}
