import React, { useState } from 'react';
import axios from 'axios';
import { FiBriefcase, FiClipboard, FiPhone, FiMail, FiLock } from 'react-icons/fi'; // استيراد الأيقونات

const RegisterPage = () => {
  // 1. إدارة حالة بيانات النموذج
  const [formData, setFormData] = useState({
    charityName: '',
    accreditationNumber: '',
    charityPhone: '',
    officialEmail: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  // 2. إدارة حالة التحميل والرسائل
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' }); // { type: 'success' | 'error', text: '' }

  // 3. دالة معالجة التغييرات في المدخلات
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // 4. دالة معالجة إرسال النموذج (باستخدام Axios)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    // تحقق بسيط من مطابقة كلمات المرور
    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'كلمات المرور غير متطابقة' });
      setIsLoading(false);
      return;
    }

    try {
      // قم بتغيير هذا الرابط إلى رابط API الحقيقي الخاص بك
      const apiUrl = 'YOUR_API_ENDPOINT_HERE'; 
      
      // إرسال البيانات
      // سأقوم فقط بإرسال البيانات التي يحتاجها الـ API، مع استبعاد confirmPassword
      const dataToSend = { ...formData };
      delete dataToSend.confirmPassword;

      const response = await axios.post(apiUrl, dataToSend);

      // التعامل مع النجاح
      setMessage({ type: 'success', text: 'تم تقديم طلب الانضمام بنجاح! سنقوم بمراجعته قريبًا.' });
      // يمكنك هنا إعادة تعيين النموذج أو توجيه المستخدم إلى صفحة أخرى
      // setFormData({ ...initialState }); // إعادة تعيين النموذج
    } catch (error) {
      // التعامل مع الأخطاء
      console.error('Error submitting form:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ غير متوقع. يرجى المحاولة لاحقًا.';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  // 5. مكون مساعد لحقل الإدخال المعاد استخدامه (Input Field with Icon)
  const InputField = ({ label, icon: Icon, name, value, onChange, placeholder, type = 'text', className = '' }) => (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={name} className="block text-right text-sm text-zinc-100 font-medium">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-xl pointer-events-none">
            <Icon />
          </div>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className={`w-full bg-[#071310] border border-zinc-700 rounded-lg p-4 pr-12 text-right text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition ${className}`}
        />
      </div>
    </div>
  );

  // 6. المكون الرئيسي (UI)
  return (
    <div dir="rtl" className="min-h-screen bg-[#0B1A16] flex flex-col items-center justify-center p-4 md:p-10 text-right font-sans">
      
      {/* القسم العلوي: الشعار والعناوين */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-10 mt-16 md:mt-0">
        <h1 className="text-white text-3xl font-bold tracking-tight"> طريق الاحسان</h1>
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg">
          {/* يمكنك وضع شعار حقيقي هنا */}
          {/* <img src="/logo.png" alt="Logo" className="w-16 h-16" /> */}
        </div>
      </div>

      <div className="w-full max-w-2xl text-center mb-12">
        <h2 className="text-4xl md:text-5xl text-white font-extrabold mb-4">تسجيل جمعية جديدة</h2>
        <p className="text-xl text-zinc-300">
          الإنضمام إلى شبكتنا وساهم في إحداث تغيير إيجابي في المجتمع الجزائري.
        </p>
      </div>

      {/* نموذج التسجيل */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
        
        {/* اسم الجمعية */}
        <InputField
          label="اسم الجمعية"
          icon={FiBriefcase}
          name="charityName"
          value={formData.charityName}
          onChange={handleChange}
          placeholder="أدخل اسم الجمعية الرسمي"
        />

        {/* رقم الاعتماد */}
        <InputField
          label={
            <span>رقم الاعتماد<span className="text-zinc-400 text-xs"> (للأغراض التحقق القانوني)</span></span>
          }
          icon={FiClipboard}
          name="accreditationNumber"
          value={formData.accreditationNumber}
          onChange={handleChange}
          placeholder="مثال: 12345/2024"
        />

        {/* سطر مزدوج (الهاتف والبريد) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="رقم هاتف الجمعية"
            icon={FiPhone}
            name="charityPhone"
            value={formData.charityPhone}
            onChange={handleChange}
            placeholder="0550 00 00 00"
            type="tel"
          />
          <InputField
            label="البريد الإلكتروني الرسمي"
            icon={FiMail}
            name="officialEmail"
            value={formData.officialEmail}
            onChange={handleChange}
            placeholder="contact@asso.dz"
            type="email"
          />
        </div>

        {/* سطر مزدوج (كلمة المرور وتأكيدها) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="كلمة المرور"
            icon={FiLock}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            type="password"
          />
          <InputField
            label="تأكيد كلمة المرور"
            icon={FiLock} // يمكن تغيير الأيقونة هنا لتأكيد التكرار إذا لزم الأمر
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            type="password"
          />
        </div>

        {/* خانة اختيار الشروط والأحكام */}
        <div className="flex items-start gap-3 pt-2">
          <input
            id="agreeToTerms"
            name="agreeToTerms"
            type="checkbox"
            checked={formData.agreeToTerms}
            onChange={handleChange}
            required
            className="w-5 h-5 mt-0.5 rounded border border-zinc-700 bg-[#071310] accent-[#10B981] focus:ring-[#10B981]"
          />
          <label htmlFor="agreeToTerms" className="text-sm text-zinc-300 leading-relaxed">
            أوافق على <a href="#" className="text-[#10B981] hover:underline">الشروط والأحكام</a> و <a href="#" className="text-[#10B981] hover:underline">سياسة الخصوصية</a>
          </label>
        </div>

        {/* رسائل النجاح والخطأ */}
        {message.text && (
          <div className={`p-4 rounded-lg text-center font-medium ${message.type === 'success' ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'}`}>
            {message.text}
          </div>
        )}

        {/* زر الإرسال */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#10B981] text-white font-bold py-4 rounded-full transition hover:bg-[#0EA572] active:scale-95 flex items-center justify-center space-x-2 space-x-reverse disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
                <span>جاري التقديم...</span>
              </>
            ) : (
              'تقديم طلب الانضمام'
            )}
          </button>
        </div>
      </form>

      {/* رابط سفلي */}
      <div className="w-full max-w-2xl text-center mt-10 text-zinc-500 font-medium">
        هل لديك حساب جمعية؟ <a href="#" className="text-[#10B981] hover:underline">سجل الدخول</a>
      </div>

    </div>
  );
};

export default RegisterPage;