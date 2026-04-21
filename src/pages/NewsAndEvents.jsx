import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const featuredNews = [
  {
    title: "Tanishi Agarwal Recognised for Leadership in Advancing Strategic Philanthropy",
    category: "Leadership Recognition",
    date: "March 2026",
    description: "We're proud to share that Tanishi Agarwal has been recognised for her exemplary leadership in advancing strategic philanthropy and inclusive nation-building initiatives.",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "CMD, Brij Bhushan Agarwal | Indian Chamber of Commerce (ICC) in New Delhi",
    category: "Industry Leadership",
    date: "February 2026",
    description: "At the exclusive session hosted by the Indian Chamber of Commerce (ICC) in New Delhi, showcasing our commitment to industry leadership and strategic business development.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Deputy Manager HR | Trekked the summit of Brahmatal situated at 12,500 ft",
    category: "Employee Achievement",
    date: "January 2026",
    description: "Our Deputy Manager HR, Amit Mondal has trekked the summit of Brahmatal situated at 12,500 ft and has proudly upholded our Shyam Metalics' flag.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
  }
];

const eventData = [
  {
    title: "International Women's Day 2025 Celebration",
    category: "Corporate Event",
    location: "All Plants, India",
    desc: "On March 8th, Shyam Metalics celebrated International Women's Day with great enthusiasm and joy.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/abac0e4f-a046-4513-af5d-0fea16e70d4a-news1.png"
  },
  {
    title: "CMD Brij Bhushan Agarwal at Indian Chamber of Commerce",
    category: "Industry Leadership",
    location: "New Delhi, India",
    desc: "At the exclusive session hosted by ICC in New Delhi, showcasing our commitment to industry leadership.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/237bc519-fc23-4748-ad8e-8f8a103b6607-WhatsApp%20Image%202026-01-08%20at%2019.08.32.jpeg"
  },
  {
    title: "Yoga Day Celebration Across Plants",
    category: "Wellness Event",
    location: "All Plants, India",
    desc: "Shyam Metalics celebrated Yoga Day across all plants, embracing wellness together.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/1e6f9879-714d-4736-903f-b81458d429c6-WhatsApp%20Image%202026-01-09%20at%2013.47.40.jpeg"
  },
  {
    title: "Fire Service Unit Inauguration",
    category: "Safety Initiative",
    location: "Plant Facilities, India",
    desc: "Shyam Metalics inaugurated a new Fire Service Unit, enhancing safety infrastructure.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/7314f2dc-3e5f-495a-a290-38b93f80309a-WhatsApp%20Image%202026-01-08%20at%2019.17.05.jpeg"
  },
  {
    title: "Mobile Medical Van Inauguration",
    category: "CSR Initiative",
    location: "Plant Communities, India",
    desc: "Recently, Shyam Metalics inaugurated a Mobile Medical Van to provide healthcare services.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/b8a73bdc-eb80-459d-a487-0fb554671602-WhatsApp%20Image%202026-01-08%20at%2019.11.03.jpeg"
  },
  {
    title: "Skill Development Training Program",
    category: "Training Program",
    location: "Training Centers, India",
    desc: "Shyam Metalics has been committed to women's empowerment through training programs.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/f9ecfde7-41fc-4b0f-8dc4-202bce314f2e-WhatsApp%20Image%202026-01-08%20at%2019.13.18.jpeg"
  },
  {
    title: "Annual Report 2025 Launch",
    category: "Corporate Event",
    location: "Head Office, India",
    desc: "The Annual Report 2025 was launched with detailed insights and PDF download.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/extrafiles/d2c8f1f1-b451-410b-b39e-b0e6c8ae1489-WhatsApp%20Image%202026-01-08%20at%2019.27.26.jpeg"
  },
  {
    title: "Shyam Metalics Enters Crash Barrier",
    category: "Manufacturing",
    location: "Giridih, Jharkhand, India",
    desc: "Shyam Metalics, one of India's leading integrated metal producers, has forayed into crash barrier manufacturing to strengthen road and rail safety infrastructure.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/ad0d9e67-abe0-4fe8-b073-1614e7bc113f-sus23.jpg"
  },
  {
    title: "A Moment of Great Pride",
    category: "Industry Leadership",
    location: "New Delhi, India",
    desc: "CMD, Brij Bhushan Agarwal, had the honor of seeking blessings from the Hon’ble President of India.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/10a3a39b-06e1-41dc-81a0-6a4a64e73941-Moment%20of%20Great%20Pride.jpg"
  },
  {
    title: "Brij Bhushan Agarwal at ICC Wealth Management Summit 2025",
    category: "Industry Leadership",
    location: "Uttarakhand, India",
    desc: "Brij Bhushan Agarwal delivered the Welcome Address at the ICC Wealth Management Summit 2025 as President of the Indian Chamber of Commerce.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/5ef672c1-a3d9-4817-a520-72253ee72507-imgNew.jpg"
  },
  {
    title: "Director Shri Sheetij Agarwal and Minister Shri Lokesh Nara",
    category: "Industry Leadership",
    location: "Uttarakhand, India",
    desc: "Director Shri Sheetij Agarwal meets with Minister Shri Lokesh Nara to discuss strategic growth and industrial expansion.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/bf68aefe-b6c4-4c0b-9d0c-de16688c4d0b-IMGNEW3.jpg"
  },
  {
    title: "Certified as a Great Place To Work® – India",
    category: "Industry Leadership",
    location: "India",
    desc: "We are proud to announce that Shyam Metalics and Energy Limited has been officially certified as a Great Place To Work® – India for the period February 2026 to February 2027.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/d49c4a6b-7080-4ddc-bb03-9b944d5545c8-Logo.webp"
  },
  {
    title: "An impactful evening at the ICC Centenary Session",
    category: "Corporate Event",
    location: "India",
    desc: "An impactful evening at the ICC Centenary Session with Padma Bhushan Shri Kumar Mangalam Birla, Chairman, Aditya Birla Group, a leader globally respected...",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/a2abb8af-55b5-4871-adaf-a53779eadd19-IMG_9476.webp"
  },
  {
    title: "Women’s Day Celebration at Jamuria Plant",
    category: "Corporate Event",
    location: "Jamuria, India",
    desc: "On 8th March, the Jamuria Plant came together to celebrate International Women’s Day, honouring the incredible women who contribute to the strength and spirit of our workplace.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/3c4d2f8c-1016-4614-8c44-c399a06dc8a3-WhatsApp%20Image%202026-03-11%20at%2011.19.41%20AM.webp"
  },
  {
    title: "Women’s Day Celebration at Head Office",
    category: "Corporate Event",
    location: "Head Office, India",
    desc: "On the occasion of International Women’s Day, we came together at our Head Office on 8th March to celebrate the remarkable women who contribute to our workplace.",
    img: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/event-news/d7deaeb3-a940-43cd-8876-05f94b0573ba-WhatsApp%20Image%202026-03-11%20at%2016.04.31.webp"
  }
];

const filters = [
  "All Events",
  "Corporate Event",
  "Industry Leadership",
  "Wellness Event",
  "Safety Initiative",
  "CSR Initiative",
  "Training Program",
  "Employee Achievement",
  "Manufacturing"
];

export default function News() {
  const [activeFilter, setActiveFilter] = useState("All Events");

  const filteredEvents = useMemo(() => {
    if (activeFilter === "All Events") return eventData;
    return eventData.filter(e => e.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-700 selection:text-white pb-32">

      {/* Page Header */}
      <div className="pt-28 pb-10 max-w-[1440px] px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-6 py-2 bg-blue-50 border border-blue-200 rounded-full font-black tracking-[0.25em] text-blue-700 uppercase mb-8 text-xs">News Center</span>
          <h1 className="text-6xl md:text-7xl font-black font-headline uppercase leading-[0.85] text-black tracking-tighter">
            News & <br /><span className="text-blue-700 italic">Events</span>
          </h1>
        </motion.div>
      </div>

      {/* Featured Highlights (Top 3) */}
      <section className="max-w-[1440px] mx-auto px-6 mb-32">
        <div className="flex items-center justify-between mb-10 border-b-2 border-slate-200 pb-4">
          <h2 className="text-3xl md:text-4xl font-headline font-black uppercase text-black">Latest <span className="text-blue-700">Highlights</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Primary Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 bg-black rounded-[2.5rem] relative overflow-hidden group min-h-[500px] flex items-end p-8 md:p-12 shadow-xl"
          >
            <img src={featuredNews[0].image} alt={featuredNews[0].title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            <div className="relative z-10 w-full max-w-3xl">
              <div className="flex gap-4 items-center mb-6">
                <span className="inline-block px-4 py-1.5 bg-blue-700 text-white font-black uppercase text-[10px] tracking-widest rounded-md shadow-lg">{featuredNews[0].category}</span>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-5xl text-white font-black font-headline leading-[1.1] mb-6 tracking-tight line-clamp-3">
                {featuredNews[0].title}
              </h2>

              <p className="text-slate-300 md:text-lg mb-8 line-clamp-2 md:line-clamp-3 leading-relaxed font-light">
                {featuredNews[0].description}
              </p>

              <button className="flex items-center gap-3 text-white font-bold tracking-widest uppercase text-sm border-2 border-white/30 rounded-full px-8 py-4 hover:bg-white hover:text-black transition-all duration-300">
                Read Full Story
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </motion.div>

          {/* Secondary Featured Articles */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8">
            {featuredNews.slice(1).map((news, i) => (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * (i + 1) }}
                key={i}
                className="flex-1 bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-blue-700 hover:shadow-[0_20px_50px_rgba(29,78,216,0.1)] transition-all duration-500 flex flex-col justify-between"
              >
                <div className="relative z-10 w-full">
                  <div className="mb-6">
                    <span className="inline-block px-3.5 py-1.5 bg-slate-100 group-hover:bg-blue-50 text-slate-800 group-hover:text-blue-700 font-bold uppercase text-[10px] tracking-widest rounded-md transition-colors shadow-sm">{news.category}</span>
                  </div>
                  <h3 className="text-2xl text-black font-black font-headline leading-[1.2] mb-5 group-hover:text-blue-700 transition-colors line-clamp-3">{news.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-6 font-medium leading-relaxed">{news.description}</p>
                </div>
                <button className="flex items-center gap-2 text-black font-black tracking-widest uppercase text-xs w-max group-hover:text-blue-700 transition-colors mt-auto">
                  Read More
                  <div className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center ml-1 transition-colors">
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="max-w-[1440px] mx-auto px-6 mb-12">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          {filters.map((filter, index) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={index}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-bold text-xs md:text-sm tracking-wide transition-all duration-300 transform hover:-translate-y-1 ${isActive
                  ? 'bg-blue-700 text-white shadow-xl shadow-blue-700/30 border-2 border-blue-700'
                  : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-blue-700 hover:text-blue-700 hover:shadow-lg hover:shadow-blue-700/10'
                  }`}
              >
                {filter}
              </button>
            )
          })}
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-[1440px] mx-auto px-6 border-t border-slate-200 pt-16">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 20 }}
                key={event.title}
                className="bg-white rounded-[2rem] overflow-hidden border-2 border-slate-100 group hover:border-blue-700 hover:shadow-[0_20px_50px_rgba(29,78,216,0.12)] transition-all duration-500 flex flex-col h-full"
              >
                <div className="h-56 relative overflow-hidden bg-slate-100 shrink-0">
                  <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full w-10 h-10 flex items-center justify-center text-white">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>open_in_new</span>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow relative bg-white z-10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="inline-block px-3 py-1 bg-black text-white rounded-md text-[9px] font-black uppercase tracking-widest">{event.category}</span>
                  </div>

                  <h3 className="text-xl font-black font-headline text-black group-hover:text-blue-700 transition-colors mb-4 line-clamp-3 leading-[1.3]">{event.title}</h3>

                  <p className="text-sm text-slate-500 mb-8 flex-grow line-clamp-3 font-medium leading-relaxed">{event.desc}</p>

                  <div className="flex items-center gap-2 text-slate-600 mt-auto border-t border-slate-100 pt-5 group-hover:text-blue-700 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest truncate">{event.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[2rem] border-2 border-slate-100 border-dashed">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-6">calendar_month</span>
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-wide">No Events Found</h3>
            <p className="text-slate-500 mt-2">Try selecting a different category from the filters above.</p>
          </div>
        )}
      </section>

    </div>
  );
}
