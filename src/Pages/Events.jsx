import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../Components/Navbar';
import { 
  FaSearch, 
  FaMapMarkerAlt, 
  FaRegCalendarAlt, 
  FaFilter, 
  FaList, 
  FaCalendarDay,
  FaCheckCircle,
  FaClock,
  FaArrowLeft,
  FaAngleRight,
  FaAngleLeft,
  FaFacebookF,
  FaInstagram
} from 'react-icons/fa';

const Events = () => {
  // حالة تخزين الفعاليات
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // دالة لجلب البيانات باستخدام Axios
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // يمكنك استبدال الرابط أدناه برابط API الحقيقي الخاص بك
        // const response = await axios.get('https://api.yoursite.com/events');
        // setEvents(response.data);
        
        // بيانات تجريبية (Mock Data) لمحاكاة الـ API
        const mockData = [
          {
            id: 1,
            title: 'حملة تشجير',
            organization: 'جمعية الشجرة الخضراء',
            date: '15 أكتوبر 2023',
            time: '09:00 صباحاً',
            location: 'تيزي وزو، غابة أكفادو',
            spotsLeft: '12 مقعد فقط',
            totalSpots: 50,
            bookedSpots: 38,
            tag: 'مفتوح للتسجيل',
            tagColor: 'bg-emerald-500',
            image: ''
          },
          {
            id: 2,
            title: 'تبرع بالدم، أنقذ حياة',
            organization: 'الهلال الأحمر الجزائري',
            date: '20 أكتوبر 2023',
            time: '08:00 صباحاً',
            location: 'الجزائر الوسطى، مستشفى مصطفى باشا',
            spotsLeft: '45 مقعد',
            totalSpots: 100,
            bookedSpots: 55,
            tag: 'مفتوح للتسجيل',
            tagColor: 'bg-emerald-500',
            image: ''
          },
          {
            id: 3,
            title: 'تنظيف الشاطئ',
            organization: 'جمعية حماية البيئة',
            date: '22 أكتوبر 2023',
            time: '07:30 صباحاً',
            location: 'وهران، شاطئ الأندلسيات',
            spotsLeft: 'الأماكن المتاحة',
            totalSpots: 40,
            bookedSpots: 10,
            tag: 'مفتوح للتسجيل',
            tagColor: 'bg-emerald-500',
            image: ''
          },
          {
            id: 4,
            title: 'توزيع قفة الخير',
            organization: 'جمعية ناس الخير',
            date: '25 أكتوبر 2023',
            time: '14:00 زوالاً',
            location: 'سطيف، حي المستقبل',
            spotsLeft: '10 مقاعد',
            totalSpots: 30,
            bookedSpots: 20,
            tag: 'مفتوح للتسجيل',
            tagColor: 'bg-emerald-500',
            image: ''
          },
          {
            id: 5,
            title: 'دروس دعم للأيتام',
            organization: 'جمعية كافل اليتيم',
            date: '28 أكتوبر 2023',
            time: '13:30 زوالاً',
            location: 'البليدة، المركز الثقافي',
            spotsLeft: '3 مدرسين',
            totalSpots: 10,
            bookedSpots: 7,
            tag: 'عاجل',
            tagColor: 'bg-red-500',
            image: ''
          },
          {
            id: 6,
            title: 'مساعدة ملجأ الحيوانات',
            organization: 'رفق بالحيوان',
            date: '30 أكتوبر 2023',
            time: '11:00 صباحاً',
            location: 'الجزائر، ملجأ الرفق',
            spotsLeft: '5 متطوعين',
            totalSpots: 15,
            bookedSpots: 10,
            tag: 'مفتوح للتسجيل',
            tagColor: 'bg-emerald-500',
            image: ''
          }
        ];
        
        setEvents(mockData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching events:', error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <>
     <Navbar/>
    <div dir="rtl" className="min-h-screen bg-[#071E15] text-white font-sans pb-10">
      
      {/* Header Section */}
      <div className="container mx-auto px-4 pt-12 pb-8 text-center">
        <h1 className="text-4xl font-bold mb-3 text-white">اصنع أثراً اليوم</h1>
        <p className="text-gray-400 text-sm md:text-base">
          انضم إلى آلاف المتطوعين في الجزائر للمساهمة في بناء مجتمع أفضل.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="container mx-auto px-4 mb-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
          <div className="flex bg-[#0D281C] p-1 rounded-md">
             <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-md text-sm">
                <FaList /> قائمة
             </button>
             <button className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white rounded-md text-sm">
                <FaCalendarDay /> التقويم
             </button>
          </div>
        </div>

        <div className="bg-[#0D281C] p-2 rounded-lg flex flex-col md:flex-row items-center gap-4">
          
          {/* Search Input */}
          <div className="flex items-center bg-[#071E15] rounded-md px-3 py-3 w-full md:w-1/3 border border-[#19402E]">
            <FaSearch className="text-gray-500 ml-3" />
            <input 
              type="text" 
              placeholder="ابحث عن نشاط تطوعي..." 
              className="bg-transparent text-sm w-full focus:outline-none text-white placeholder-gray-500"
            />
          </div>

          {/* Location Dropdown */}
          <div className="flex items-center bg-[#071E15] rounded-md px-3 py-3 w-full md:w-1/4 border border-[#19402E]">
            <FaMapMarkerAlt className="text-gray-500 ml-3" />
            <select className="bg-transparent text-sm w-full focus:outline-none text-gray-300 appearance-none">
              <option value="">كل الولايات</option>
              <option value="16">الجزائر</option>
              <option value="31">وهران</option>
              <option value="15">تيزي وزو</option>
            </select>
          </div>

          {/* Date Picker */}
          <div className="flex items-center bg-[#071E15] rounded-md px-3 py-3 w-full md:w-1/4 border border-[#19402E]">
            <FaRegCalendarAlt className="text-gray-500 ml-3" />
            <input 
              type="date" 
              className="bg-transparent text-sm w-full focus:outline-none text-gray-300 style-date-picker"
            />
          </div>

          {/* Filter Button */}
          <button className="bg-emerald-500 hover:bg-emerald-600 transition-colors text-white px-6 py-3 rounded-md w-full md:w-auto flex items-center justify-center gap-2">
            <FaFilter /> تصفية
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-[#0D281C] rounded-xl overflow-hidden shadow-lg border border-[#19402E] flex flex-col">
              {/* Image & Badge */}
              <div className="relative h-48 w-full">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <span className={`absolute top-4 right-4 ${event.tagColor} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                  {event.tag}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-white mb-1">{event.title}</h3>
                
                <div className="flex items-center text-emerald-400 text-xs mb-4">
                  <FaCheckCircle className="ml-1" />
                  <span>{event.organization}</span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-300 mb-6">
                  <div className="flex items-center gap-1.5">
                    <FaRegCalendarAlt className="text-emerald-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaClock className="text-emerald-500" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <FaMapMarkerAlt className="text-emerald-500" />
                    <span>{event.location}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-auto mb-4">
                  <div className="flex justify-between text-xs mb-1 text-gray-400">
                    <span>{event.spotsLeft}</span>
                    <span>الأماكن المتاحة</span>
                  </div>
                  <div className="w-full bg-[#071E15] rounded-full h-1.5">
                    <div 
                      className="bg-emerald-500 h-1.5 rounded-full" 
                      style={{ width: `${(event.bookedSpots / event.totalSpots) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-[#F59E0B] hover:bg-[#D97706] transition-colors text-white py-2.5 rounded-md flex items-center justify-center gap-2 font-medium text-sm">
                  احجز مكاني الآن <FaArrowLeft className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mb-16">
        <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0D281C] text-gray-400 hover:text-white hover:bg-[#19402E]">
           <FaAngleRight />
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded bg-emerald-500 text-white">1</button>
        <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0D281C] text-gray-400 hover:text-white hover:bg-[#19402E]">2</button>
        <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0D281C] text-gray-400 hover:text-white hover:bg-[#19402E]">3</button>
        <span className="text-gray-500">...</span>
        <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0D281C] text-gray-400 hover:text-white hover:bg-[#19402E]">
           <FaAngleLeft />
        </button>
      </div>

      {/* Minimal Footer section visible in the image */}
      <div className="border-t border-[#19402E] pt-8 flex flex-col items-center">
         <div className="flex items-center gap-2 mb-4">
             <div className="bg-emerald-500 text-white p-1 rounded">
               {/* Replace with actual logo SVG if available */}
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 11V7h4v4h-4zm0 2h4v2H8v-2z" />
               </svg>
             </div>
             <span className="text-xl font-bold"><span className="text-emerald-500">إحسان.</span>الجزائر</span>
         </div>
         <p className="text-gray-400 text-xs text-center max-w-sm mb-4">
            نحن نسعى لبناء مجتمع متكافل حيث يجد كل محتاج يداً تمتد إليه بالعون. انضم إلينا لنصنع الفرق معاً.
         </p>
         <div className="flex gap-4 text-gray-400">
            <FaInstagram className="hover:text-emerald-500 cursor-pointer text-lg" />
            <FaFacebookF className="hover:text-emerald-500 cursor-pointer text-lg" />
         </div>
      </div>

    </div>
    </>
  );
};

export default Events;