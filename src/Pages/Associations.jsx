import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSearch, FiArrowLeft, FiChevronDown, FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { MdLocationOn, MdVerified } from 'react-icons/md';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import Navbar from '../Components/Navbar';

const Associations = () => {
  // حالة (State) لتخزين بيانات الجمعيات
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);

  // بيانات وهمية مؤقتة لمحاكاة النتيجة (يمكنك حذفها عند ربط API الحقيقي)
  const mockData = [
    {
      id: 1,
      name: 'جمعية ناس الخير',
      location: 'الجزائر العاصمة',
      tags: ['مساعدات اجتماعية', 'إغاثة'],
      description: 'جمعية وطنية شبابية تطوعية ذات طابع اجتماعي وتضامني، تسعى لزرع روح التكافل الاجتماعي ومساعدة المحتاجين عبر كامل التراب الوطني.',
      lastActive: 'آخر نشاط منذ يومين',
      isVerified: true,
      color: 'bg-blue-900',
    },
    {
      id: 2,
      name: 'ابتسامة الشفاء',
      location: 'وهران',
      tags: ['صحة', 'رعاية مرضى'],
      description: 'تقديم المساعدة الطبية للمرضى المعوزين، توفير الأدوية، والتكفل بالعمليات الجراحية المستعجلة للأطفال والعائلات الفقيرة.',
      lastActive: 'آخر نشاط اليوم',
      isVerified: true,
      color: 'bg-teal-900',
    },
    {
      id: 3,
      name: 'نور المعرفة',
      location: 'سطيف',
      tags: ['تعليم', 'دروس دعم'],
      description: 'جمعية تعنى بمحاربة الأمية وتقديم دروس الدعم المجانية للتلاميذ المقبلين على الامتحانات النهائية في المناطق النائية.',
      lastActive: 'آخر نشاط أمس',
      isVerified: false,
      color: 'bg-slate-700',
    },
    {
      id: 4,
      name: 'كافل اليتيم',
      location: 'قسنطينة',
      tags: ['أيتام', 'كفالة'],
      description: 'مرافقة نفسية واجتماعية للأرامل والأيتام، وتوفير المستلزمات الضرورية للدخول المدرسي والأعياد الدينية.',
      lastActive: 'آخر نشاط منذ 3 أيام',
      isVerified: true,
      color: 'bg-orange-900',
    }
  ];

  useEffect(() => {
    // مثال لاستخدام Axios لجلب البيانات
    const fetchCharities = async () => {
      try {
        setLoading(true);
        // const response = await axios.get('/api/charities');
        // setCharities(response.data);
        
        // استخدام البيانات الوهمية حالياً
        setCharities(mockData);
      } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharities();
  }, []);

  return (
    <>
     <Navbar/>

    <div dir="rtl" className="min-h-screen bg-[#0d1715] text-white font-sans pb-10">
      
      {/* 1. قسم البحث (Hero Section) */}
      <div className="pt-16 pb-12 px-4 max-w-4xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">ابحث عن الجمعيات الخيرية في الجزائر</h1>
        <p className="text-gray-400 mb-8">اكتشف وتواصل مع آلاف الجمعيات الموثوقة التي تعمل من أجل مجتمع أفضل.</p>
        
        {/* شريط البحث */}
        <div className="relative max-w-2xl mx-auto flex items-center bg-[#152520] border border-gray-700 rounded-lg p-1 mb-4">
          <button className="bg-[#00b87c] hover:bg-[#00a06c] text-white px-6 py-2 rounded-md transition duration-200">
            بحث
          </button>
          <input 
            type="text" 
            placeholder="بحث باسم الجمعية، النشاط، أو الكلمة المفتاحية..." 
            className="flex-grow bg-transparent text-white px-4 focus:outline-none placeholder-gray-500"
          />
          <FiSearch className="text-gray-500 ml-4 text-xl" />
        </div>

        {/* الكلمات الشائعة */}
        <div className="text-sm text-gray-400 flex items-center justify-center gap-2 flex-wrap">
          <span className="text-[#00b87c]">شائع البحث:</span>
          <span>كفالة اليتيم</span> • <span>الهلال الأحمر</span> • <span>إطعام مسكين</span> • <span>حماية البيئة</span>
        </div>
      </div>

      {/* 2. المحتوى الرئيسي (التصفيات + النتائج) */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-6">
        
        {/* العمود الأيمن: تصفية النتائج (Sidebar) */}
        <aside className="w-full lg:w-1/4 bg-[#152520] rounded-xl p-5 border border-gray-800 h-fit">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-lg">تصفية النتائج</h2>
            <button className="text-sm text-[#00b87c] hover:underline">مسح الكل</button>
          </div>

          {/* تصفية بالولاية */}
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2">الولاية</label>
            <div className="relative">
              <select className="w-full bg-[#0d1715] border border-gray-700 text-white rounded-md p-2.5 appearance-none focus:outline-none focus:border-[#00b87c]">
                <option>كل الولايات</option>
                <option>الجزائر العاصمة</option>
                <option>وهران</option>
                <option>قسنطينة</option>
              </select>
              <FiChevronDown className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          {/* زر تبديل (Toggle): جمعيات موثقة فقط */}
          <div className="flex items-center justify-between bg-[#0d1715] border border-gray-700 p-3 rounded-md mb-6">
            <span className="text-sm">جمعيات موثقة فقط</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-9 h-5 bg-gray-600 rounded-full peer peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#00b87c]"></div>
            </label>
          </div>

          {/* مجال النشاط */}
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-3">مجال النشاط</label>
            <div className="space-y-3">
              {['صحة ورعاية طبية', 'مساعدات اجتماعية', 'تعليم وتكوين', 'حماية البيئة', 'أيتام وأرامل', 'ثقافة وفنون'].map((activity, idx) => (
                <label key={idx} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-[#00b87c] focus:ring-[#00b87c]" />
                  <span className="text-sm text-gray-300 flex-grow">{activity}</span>
                  <span className="text-xs text-gray-600">{(idx + 1) * 15}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full bg-[#113025] text-[#00b87c] font-medium py-2.5 rounded-md hover:bg-[#1a4032] transition border border-[#1a4032]">
            تطبيق التصفيات
          </button>
        </aside>

        {/* العمود الأيسر: شبكة الجمعيات */}
        <div className="w-full lg:w-3/4">
          
          {/* شريط العنوان والترتيب */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h2 className="text-xl font-bold mb-4 sm:mb-0">الجمعيات (358 نتيجة)</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">ترتيب حسب:</span>
              <button className="flex items-center gap-2 bg-[#152520] border border-gray-700 px-3 py-1.5 rounded-md text-sm">
                الأكثر نشاطاً <FiChevronDown />
              </button>
            </div>
          </div>

          {/* شبكة الكروت */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {charities.map((charity) => (
              <div key={charity.id} className="bg-[#152520] border border-gray-800 rounded-xl overflow-hidden flex flex-col transition hover:border-gray-600">
                {/* صورة أو خلفية الجمعية */}
                <div className={`h-28 ${charity.color} relative`}>
                  {charity.isVerified && (
                    <div className="absolute top-3 right-3 bg-[#00b87c] text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                      <MdVerified /> موثق
                    </div>
                  )}
                  {/* مكان لوقو الجمعية */}
                  <div className="absolute -bottom-5 left-4 w-10 h-10 bg-white rounded-md shadow-md flex items-center justify-center text-black text-xs font-bold">
                    شعار
                  </div>
                </div>

                {/* محتوى الكارت */}
                <div className="p-5 pt-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">{charity.name}</h3>
                  </div>
                  
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <MdLocationOn className="ml-1 text-[#00b87c]" /> {charity.location}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {charity.tags.map((tag, i) => (
                      <span key={i} className="bg-[#0d1715] text-[#00b87c] border border-[#113025] text-xs px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-grow">
                    {charity.description}
                  </p>
                  
                  {/* فوتر الكارت */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800">
                    <span className="text-xs text-gray-500">{charity.lastActive}</span>
                    <button className="text-sm text-[#00b87c] hover:text-white flex items-center gap-1 transition">
                      عرض الملف <FiArrowLeft />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 3. الترقيم (Pagination) */}
          <div className="flex justify-center items-center gap-2 mt-10">
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#152520] border border-gray-700 text-gray-400 hover:text-white">
              <FiChevronRight />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#00b87c] text-white">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#152520] border border-gray-700 text-gray-300 hover:bg-gray-800">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#152520] border border-gray-700 text-gray-300 hover:bg-gray-800">3</button>
            <span className="text-gray-500">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#152520] border border-gray-700 text-gray-300 hover:bg-gray-800">12</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#152520] border border-gray-700 text-gray-400 hover:text-white">
              <FiChevronLeft />
            </button>
          </div>

        </div>
      </div>

      {/* 4. الفوتر (Footer) البسيط */}
      <footer className="mt-16 pt-8 border-t border-gray-800 max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="flex items-center gap-2 text-xl font-bold mb-3 text-[#00b87c]">
          <span>إحسان . الجزائر</span>
        </div>
        <p className="text-sm text-gray-400 mb-4 max-w-md">
          نحن نسعى لبناء مجتمع متكافل حيث يجد كل محتاج يداً تمتد إليه بالعون. انضم إلينا لنصنع الفرق معاً.
        </p>
        <div className="flex gap-4 text-gray-400">
          <a href="#" className="hover:text-white transition"><FaFacebook className="text-xl" /></a>
          <a href="#" className="hover:text-white transition"><FaInstagram className="text-xl" /></a>
        </div>
      </footer>

    </div>
    </>
  );
};

export default Associations;