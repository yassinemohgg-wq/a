import Navbar from '../Components/Navbar'
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaArrowLeft, 
  FaEye, 
  FaLeaf, 
  FaUsers, 
  FaRegHandshake, 
  FaRegListAlt,
  FaFacebookF,
  FaInstagram
} from 'react-icons/fa';

const About_us = () => {
  // مثال لاستخدام Axios لجلب الإحصائيات (مدمج مع حالة React)
  const [stats, setStats] = useState([
    { id: 1, value: '+850K', label: 'دج تبرعات' },
    { id: 2, value: '120+', label: 'جمعية معتمدة' },
    { id: 3, value: '15K', label: 'متطوع نشط' },
    { id: 4, value: '450', label: 'مشروع مكتمل' }
  ]);

  useEffect(() => {
    // هذا مجرد مثال لكيفية استخدام Axios لجلب البيانات من API لاحقاً
    const fetchStats = async () => {
      try {
        // const response = await axios.get('/api/stats');
        // setStats(response.data);
      } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <Navbar/>

    <div dir="rtl" className="bg-[#093023] text-white font-sans min-h-screen">
      
      {/* Navbar Placeholder (يمكنك إضافة شريط الانتقال هنا) */}
      <header className="py-6 px-4 md:px-12 flex justify-between items-center">
        {/* أضف اللوجو وقائمة الروابط هنا */}
      </header>

      {/* Hero Section */}
      <section className="relative px-4 md:px-12 py-16 md:py-24 overflow-hidden">
        {/* Background Faint Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none text-[8rem] leading-none font-bold text-center flex-col">
          <span>COMMUNITY</span>
          <span>SUPPORT</span>
          <span>NATURAL</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            رسالتنا: تمكين الخير <br className="hidden md:block"/>
            <span className="text-[#10b981]">في كل ولاية</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            منصة إحسان الجزائر تسعى لربط المتبرعين بالجمعيات الموثوقة لتعزيز التكافل الاجتماعي في جميع ربوع الوطن من خلال الشفافية والابتكار الرقمي
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="bg-[#10b981] hover:bg-[#0ea5e9] transition-colors text-white px-8 py-3 rounded-md font-semibold flex items-center gap-2">
              <FaArrowLeft className="text-sm" />
              اكتشف مشاريعنا
            </button>
            <button className="bg-transparent border border-gray-400 hover:border-white transition-colors text-white px-8 py-3 rounded-md font-semibold">
              تواصل معنا
            </button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 md:px-12 py-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Side */}
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold mb-6">قصتنا: جسر الثقة والتواصل</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base text-justify">
            <p>
              بدأت رحلة إحسان الجزائر كاستجابة للحاجة المتزايدة لنظام تبرع يتسم بالشفافية والسرعة. كنا نرى رغبة عارمة في العطاء من الجزائريين، لكن غياب الوسيلة التقنية الموثوقة كان يقف عائقاً.
            </p>
           
          </div>
        </div>
        {/* Image Side */}
        <div className="order-1 md:order-2 relative bg-[#124231] rounded-2xl p-8 h-80 flex items-center justify-center">
          {/* ضع مسار صورتك الحقيقية هنا */}
          <div className="opacity-50 text-center">
            [صورة توضيحية - غيوم وأشخاص]
          </div>
          {/* Badge */}
          <div className="absolute -bottom-4 -left-4 bg-[#10b981] text-white px-4 py-2 rounded-lg font-bold flex flex-col items-center shadow-lg">
            <span className="text-xl">69</span>
            <span className="text-xs">ولاية مغطاة</span>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="px-4 md:px-12 py-16 bg-[#0a3526]">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">قيمنا الجوهرية</h2>
          <p className="text-gray-400">المبادئ التي تحركنا وتوجه كل قرار نتخذه في سبيل خدمة المجتمع الجزائري</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-[#124231] rounded-xl p-6 text-right hover:bg-[#164e3a] transition-colors">
            <div className="bg-[#093023] w-12 h-12 rounded-full flex items-center justify-center mb-4 text-[#10b981]">
              <FaEye size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">الشفافية المطلقة</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              نضمن لكل متبرع تتبع مسار تبرعه من لحظة الدفع حتى وصوله للمستفيد النهائي، مع تقارير دورية موثقة بالصور والفواتير.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#124231] rounded-xl p-6 text-right hover:bg-[#164e3a] transition-colors">
            <div className="bg-[#093023] w-12 h-12 rounded-full flex items-center justify-center mb-4 text-[#10b981]">
              <FaLeaf size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">التأثير المستدام</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              لا نركز فقط على المساعدات الآنية، بل ندعم المشاريع التي توفر تأثيراً طويل الأمد في حياة الأفراد وتنمي المجتمعات المحلية.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#124231] rounded-xl p-6 text-right hover:bg-[#164e3a] transition-colors">
            <div className="bg-[#093023] w-12 h-12 rounded-full flex items-center justify-center mb-4 text-[#10b981]">
              <FaUsers size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">روح المجتمع</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              نؤمن بقوة العمل الجماعي وتكاتف جهود الأفراد والجمعيات والشركات لتوفير بيئة داعمة شاملة في أرض الجزائر.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 md:px-12 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="flex-1 min-w-[150px]">
              <h3 className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</h3>
              <p className="text-[#10b981] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="bg-[#124231] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
          {/* Text & Buttons */}
          <div className="flex-1 text-center md:text-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
              هل أنت مستعد لتكون <br /> جزءا من التغيير؟
            </h2>
            <p className="text-gray-300 mb-8 max-w-md">
              انضم إلينا اليوم. سواء كنت متبرعاً فرداً أو جمعية خيرية، وساهم في بناء مستقبل أكثر تكافلاً لجزائرنا.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-[#10b981] hover:bg-[#0ea5e9] transition-colors text-white px-6 py-3 rounded-md font-semibold flex items-center justify-center gap-2">
                <FaRegHandshake size={18} />
                ابدأ التبرع الآن
              </button>
              <button className="bg-transparent border border-gray-400 hover:border-white transition-colors text-white px-6 py-3 rounded-md font-semibold flex items-center justify-center gap-2">
                <FaRegListAlt size={18} />
                سجل جمعيتك
              </button>
            </div>
          </div>
          
          {/* Image Collage Placeholder */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            {/* استبدل هذه الـ divs بالصور الفعلية للتصميم (<img>) */}
            <div className="bg-white rounded-lg aspect-square flex items-center justify-center text-gray-800 text-xs shadow-lg">CARE</div>
            <div className="bg-[#f0e4d8] rounded-lg aspect-square flex items-center justify-center text-gray-800 text-xs shadow-lg">Illustration</div>
            <div className="bg-white rounded-lg aspect-square flex items-center justify-center text-gray-800 text-xs shadow-lg">
               <div className="bg-[#48b2a8] rounded-full w-24 h-24 flex items-center justify-center text-white font-bold">DONATION</div>
            </div>
            <div className="bg-[#4a5c43] rounded-lg aspect-square flex items-center justify-center text-white text-xs text-center p-4 shadow-lg">
              Community<br/>Gathering
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12 text-center border-t border-white/10 mt-8">
        <div className="max-w-xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-xl font-bold text-[#10b981]">
            <span className="bg-[#10b981] text-[#093023] p-1 rounded">إ</span>
            إحسان الجزائر
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            نحن نسعى لبناء مجتمع متكافل حيث يجد كل محتاج يداً تمتد إليه بالعون. انضم إلينا لنصنع الفرق معاً.
          </p>
          <div className="flex gap-4 mt-4 text-gray-400">
            <a href="#" className="hover:text-white transition-colors"><FaFacebookF size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><FaInstagram size={20} /></a>
          </div>
        </div>
      </footer>

    </div>
    </div>
  );
};

export default About_us;