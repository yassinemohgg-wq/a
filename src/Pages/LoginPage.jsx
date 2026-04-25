import React, { useState } from 'react';
import axios from 'axios';
// استيراد الأيقونات من مكتبة react-icons
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // قم بتغيير هذا الرابط إلى الرابط الحقيقي للـ API الخاص بك
      const response = await axios.post('https://api.yourdomain.dz/login', formData);
      console.log('تم تسجيل الدخول بنجاح:', response.data);
      // يمكنك هنا توجيه المستخدم إلى لوحة التحكم أو حفظ التوكن (Token)
    } catch (err) {
      setError('بيانات الدخول غير صحيحة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#0d1b18] flex flex-col items-center justify-center p-4 font-sans text-gray-200">
      
      {/* قسم الشعار */}
      <div className="mb-8 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-3">
          <h1 className="text-3xl font-extrabold text-white tracking-wide">طريق الاحسان</h1>
          {/* أيقونة الشعار الوهمية */}
          <div className="w-10 h-10 bg-[#10b981] rounded-full opacity-20 absolute -z-10 translate-x-4"></div>
        </div>
        <span className="bg-[#12382c] text-[#10b981] px-4 py-1.5 rounded-full text-sm font-medium border border-[#1a4a3b]">
          بوابة الجمعيات
        </span>
      </div>

      {/* بطاقة تسجيل الدخول */}
      <div className="w-full max-w-[420px] bg-[#142620] rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
        
        {/* خلفية علوية */}
        <div className="h-32 w-full bg-gradient-to-b from-[#1a382d] to-[#142620] relative opacity-80">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#142620] to-transparent"></div>
        </div>

        <div className="px-8 pb-8 -mt-6 relative z-10">
          <h2 className="text-2xl font-bold text-center text-white mb-2">تسجيل دخول الجمعيات</h2>
          <p className="text-gray-400 text-center text-sm mb-8">
            أدخل بيانات الاعتماد الخاصة بالجمعية للوصول إلى لوحة التحكم
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* حقل البريد الإلكتروني */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">البريد الإلكتروني للجمعية</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FiMail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@association.dz"
                  dir="ltr"
                  className="w-full bg-[#0a1511] border border-gray-700 text-gray-300 rounded-lg py-3 pr-10 pl-4 focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-colors text-left"
                  required
                />
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">كلمة المرور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FiLock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="********"
                  dir="ltr"
                  className="w-full bg-[#0a1511] border border-gray-700 text-gray-300 rounded-lg py-3 pr-10 pl-12 focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-colors text-left"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 hover:text-gray-300 focus:outline-none"
                >
                  {showPassword ? (
                    <FiEyeOff className="h-5 w-5" />
                  ) : (
                    <FiEye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* تذكرني و نسيت كلمة المرور */}
            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 bg-[#0a1511] border-gray-600 rounded focus:ring-[#10b981] focus:ring-offset-[#142620] accent-[#10b981]"
                />
                <span className="text-sm text-gray-300">تذكرني</span>
              </label>
              <a href="#" className="text-sm text-[#10b981] hover:text-[#34d399] transition-colors">
                نسيت كلمة المرور؟
              </a>
            </div>

            {/* زر الدخول */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all mt-6 disabled:opacity-70"
            >
              <span>{isLoading ? 'جاري الدخول...' : 'دخول لوحة التحكم'}</span>
              {!isLoading && (
                <FiArrowLeft className="h-5 w-5" />
              )}
            </button>
          </form>
        </div>

        {/* قسم التسجيل الجديد */}
        <div className="bg-[#0b1613] p-4 text-center border-t border-gray-800/60">
          <p className="text-sm text-gray-400">
            لست جمعية مسجلة؟ <a href="#" className="text-[#10b981] font-medium hover:underline">قدم طلبك الآن</a>
          </p>
        </div>
      </div>

      {/* التذييل (اتصال آمن) */}
      <div className="mt-8 text-gray-600 text-xs flex items-center gap-1.5 font-medium">
        <FiLock className="h-4 w-4" />
        اتصال آمن ومشفر 256-bit
      </div>

    </div>
  );
};

export default LoginPage;