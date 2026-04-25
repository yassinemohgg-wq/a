import React, { useState, useEffect } from 'react';
import axios from 'axios';
// تصحيح استدعاءات الأيقونات هنا
import { BiSearch, BiFilter, BiCheckCircle, BiGroup, BiError, BiBuilding, BiChevronLeft, BiChevronRight } from 'react-icons/bi';
import { FaFacebookF, FaInstagram, FaMedkit, FaUtensils } from 'react-icons/fa';import Navbar from '../Components/Navbar';

const ExploreCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const categories = ['الكل', 'صحة', 'تعليم', 'إغاثة', 'أيتام', 'رمضان'];

  // محاكاة جلب البيانات باستخدام Axios
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        // في مشروع حقيقي، ستقوم بتمرير رابط الـ API الخاص بك هنا
        // const response = await axios.get('/api/campaigns');
        
        // بيانات وهمية مطابقة للتصميم كبديل
        const mockData = [
          {
            id: 1,
            type: 'تعليم',
            typeColor: 'bg-[#00D084]',
            topBg: 'bg-gray-200',
            image: '', 
            icon: null,
            orgName: 'جمعية ناس الخير',
            title: 'كفالة حقيبة مدرسية للأيتام في الجلفة',
            desc: 'حقيبة مدرسية مجهزة بالكامل للأطفال الأيتام في المناطق النائية لضمان عام دراسي ناجح.',
            raised: '1,500,000',
            goal: '2,000,000',
            progress: 75,
            progressColor: 'bg-[#00D084]',
            actionText: 'تبرع الآن',
            isUrgent: true,
            urgentText: 'جارية الآن'
          },
          {
            id: 2,
            type: 'الصحة',
            typeColor: 'bg-[#00B4D8]',
            topBg: 'bg-[#1E3A5F]',
            image: null,
            icon: <BiMedkit size={40} className="text-[#48CAE4] opacity-50" />,
            orgName: 'جمعية الشفاء',
            title: 'شراء معدات طبية لمستشفى تمنراست',
            desc: 'نحتاج لدعمكم العاجل لتوفير أجهزة تنفس اصطناعي ومعدات طوارئ لقسم الأطفال.',
            raised: '4,200,000',
            goal: '8,000,000',
            progress: 55,
            progressColor: 'bg-[#00B4D8]',
            actionText: 'تبرع الآن',
            extraInfo: 'باقي 25 يوم'
          },
          {
            id: 3,
            type: 'إطعام',
            typeColor: 'bg-[#F48C06]',
            topBg: 'bg-[#7B341E]',
            image: null,
            icon: <BiBowlHot size={40} className="text-[#FFBA08] opacity-50" />,
            orgName: 'جمعية الإحسان',
            title: 'مطبخ الخير: وجبات ساخنة للمحتاجين',
            desc: 'وجبة يومياً على العائلات المتعففة وعابري السبيل توزع في الأحياء الشعبية بالعاصمة.',
            raised: '850,000',
            goal: '1,000,000',
            progress: 85,
            progressColor: 'bg-[#F48C06]',
            actionText: 'تبرع الآن',
            extraInfo: 'اقترب الهدف!'
          },
          {
            id: 4,
            type: 'كفالة أيتام',
            typeColor: 'bg-[#9D4EDD]',
            topBg: 'bg-[#4A148C]',
            image: null,
            icon: <BiGroup size={40} className="text-[#C77DFF] opacity-50" />,
            orgName: 'كافل اليتيم',
            title: 'كفالة شهرية لـ 50 يتيم في باتنة',
            desc: 'ساهم في توفير الغذاء والملبس والتعليم للأيتام بشكل شهري ومستمر.',
            raised: '120 كفالة',
            goal: 'هدف شهري',
            progress: 100,
            progressColor: 'bg-[#9D4EDD]',
            actionText: 'اكفل يتيماً',
            extraInfo: 'حملة مستمرة'
          },
          {
            id: 5,
            type: 'طوارئ',
            typeColor: 'bg-[#E63946]',
            topBg: 'bg-[#7F1D1D]',
            image: null,
            icon: <BiErrorAlt size={40} className="text-[#EF233C] opacity-50" />,
            orgName: 'الهلال الأحمر',
            title: 'مساعدة المتضررين من فيضانات الجنوب',
            desc: 'إرسال قوافل إغاثية عاجلة تحتوي على أفرشة، أغطية ومواد غذائية للمناطق المتضررة.',
            raised: '2,150,000',
            goal: '5,000,000',
            progress: 40,
            progressColor: 'bg-[#E63946]',
            actionText: 'أغثهم الآن',
            extraInfo: 'باقي 3 أيام',
            isUrgent: true,
            urgentText: 'عاجل'
          },
          {
            id: 6,
            type: 'بناء مساجد',
            typeColor: 'bg-[#2DC653]',
            topBg: 'bg-[#14532D]',
            image: null,
            icon: <BiBuildingHouse size={40} className="text-[#52B788] opacity-50" />,
            orgName: 'لجنة المسجد',
            title: 'إتمام بناء مسجد نور - وهران',
            desc: 'المساهمة في مرحلة التشطيبات النهائية والفرش لافتتاح المسجد قبل شهر رمضان المبارك.',
            raised: '9,800,000',
            goal: '12,000,000',
            progress: 80,
            progressColor: 'bg-[#2DC653]',
            actionText: 'تبرع الآن',
            extraInfo: 'صدقة جارية'
          }
        ];
        
        setCampaigns(mockData);
      } catch (error) {
        console.error("Error fetching campaigns data:", error);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <>
     <Navbar/>

<div className="min-h-screen bg-[#0A1A14] text-white font-sans selection:bg-[#00D084] selection:text-white" dir="rtl">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header Section */}
        <div className="mb-10 text-right md:text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">استكشف حملات التبرع</h1>
          <p className="text-gray-400 text-sm md:text-base">
            ساهم في تغيير حياة الآلاف من خلال دعم المشاريع الخيرية الموثوقة في جميع أنحاء الجزائر.
          </p>
        </div>

        {/* Filter and Search Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
          
          <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full md:w-80 bg-[#12251D] border border-[#1E3B2E] rounded-lg flex items-center px-3 py-2">
              <BiSearch className="text-gray-400 ml-2 text-xl" />
              <input 
                type="text" 
                placeholder="ابحث عن حملة، جمعية، أو منطقة..." 
                className="bg-transparent w-full text-sm outline-none text-gray-200 placeholder-gray-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((cat, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm transition-colors ${
                    activeCategory === cat 
                      ? 'bg-[#00D084] text-[#0A1A14] font-medium' 
                      : 'bg-[#12251D] text-gray-400 hover:bg-[#1A3328]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Button */}
          <button className="flex items-center gap-2 bg-[#12251D] border border-[#1E3B2E] text-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-[#1A3328] transition-colors w-full md:w-auto justify-center">
            <BiFilter className="text-lg" />
            الأحدث
          </button>
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {campaigns.map((camp) => (
            <div key={camp.id} className="bg-[#12251D] border border-[#1E3B2E] rounded-2xl overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#00D084]/10">
              
              {/* Card Image / Top Area */}
              <div className={`relative h-44 w-full flex items-center justify-center ${camp.topBg}`}>
                {camp.image ? (
                  <img src={camp.image} alt={camp.title} className="w-full h-full object-cover" />
                ) : (
                  camp.icon
                )}
                
                {/* Urgent/Live Badge */}
                {camp.isUrgent && (
                  <span className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${camp.typeColor}`}></span>
                    {camp.urgentText}
                  </span>
                )}

                {/* Category Badge */}
                <span className={`absolute bottom-3 left-3 text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm ${camp.typeColor}`}>
                  {camp.type}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-grow">
                
                {/* Organization Info */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center overflow-hidden">
                    <span className="text-[10px] text-white font-bold">{camp.orgName.charAt(0)}</span>
                  </div>
                  <span className="text-xs text-gray-400">{camp.orgName}</span>
                  <BiCheckCircle className="text-blue-400 text-sm" />
                </div>

                {/* Title & Desc */}
                <h3 className="text-lg font-bold mb-2 leading-snug">{camp.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-5 flex-grow">
                  {camp.desc}
                </p>

                {/* Progress & Stats */}
                <div className="mt-auto">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400">من {camp.goal} د.ج</span>
                    <span className="font-bold">{camp.raised} د.ج</span>
                  </div>
                  <div className="w-full bg-[#1A3328] rounded-full h-1.5 mb-4">
                    <div className={`h-1.5 rounded-full ${camp.progressColor}`} style={{ width: `${camp.progress}%` }}></div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center border-t border-[#1E3B2E] pt-4">
                    <button className="text-[#00D084] text-sm font-medium hover:text-[#00E592] flex items-center gap-1 transition-colors">
                       {camp.actionText} <BiChevronLeft />
                    </button>
                    {camp.extraInfo && (
                      <span className="text-xs text-gray-500 bg-[#0A1A14] px-2 py-1 rounded-md">
                        {camp.extraInfo}
                      </span>
                    )}
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mb-16">
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#12251D] border border-[#1E3B2E] text-gray-400 hover:bg-[#1A3328]"><BiChevronRight /></button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#00D084] text-[#0A1A14] font-medium">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#12251D] border border-[#1E3B2E] text-gray-300 hover:bg-[#1A3328]">2</button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#12251D] border border-[#1E3B2E] text-gray-300 hover:bg-[#1A3328]">3</button>
          <span className="text-gray-500">...</span>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#12251D] border border-[#1E3B2E] text-gray-300 hover:bg-[#1A3328]">12</button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-[#12251D] border border-[#1E3B2E] text-gray-400 hover:bg-[#1A3328]"><BiChevronLeft /></button>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#1E3B2E] pt-8 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-4 text-[#00D084]">
            <BiBuilding className="text-2xl" />
            <span className="text-xl font-bold text-white">إحسان . <span className="text-[#00D084]">الجزائر</span></span>
          </div>
          <p className="text-gray-400 text-sm max-w-md mb-6 leading-relaxed">
            نحن نسعى لبناء مجتمع متكافل حيث يجد كل محتاج يداً تمتد إليه بالعون. انضم إلينا لنصنع الفرق معاً.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-[#12251D] flex items-center justify-center text-gray-400 hover:bg-[#00D084] hover:text-[#0A1A14] transition-colors">
              <FaFacebookF />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#12251D] flex items-center justify-center text-gray-400 hover:bg-[#00D084] hover:text-[#0A1A14] transition-colors">
              <FaInstagram />
            </a>
          </div>
        </footer>

      </div>
    </div>
    </>
  );
};

export default ExploreCampaigns;