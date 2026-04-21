import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const awardsData = [
  {
    title: "Global Awards for Leadership & Excellence",
    description: "Excellence in leadership and excellence",
    category: "Leadership",
    icon: "workspace_premium",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/7fb8152a-127e-44b6-98e3-c0c14d6d5b10-awards1.jpg"
  },
  {
    title: "Great Place to Work Certification",
    description: "Shyam Metalics has been awarded the Great Place To Work certification. We have had an assessment conducted for the same and are recognized by the GPTW committee as a certified great workplace.",
    category: "Corporate Excellence",
    icon: "verified",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/59f77718-10b6-43b8-8721-00b6c9b82cf8-Shyam_Metalics_and_Energy_Limited_IN_English_2026_Certification_Badge%20(1).webp"
  },
  {
    title: "Hurun Philantrophy",
    description: "We are honoured to receive the Certificate of Recognition in Manufacturing Excellence by DET Hurun India. This achievement reflects our commitment to innovation, quality, and industry-leading practices in the manufacturing sector.",
    category: "Industry Recognition",
    icon: "public",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/2e0be190-922c-45ee-8a2a-32bdb1fb5424-awards3.jpg"
  },
  {
    title: "Sanmarg Business Award",
    description: "Sanmarg Business Award",
    category: "Corporate Excellence",
    icon: "emoji_events",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/91aeb2f1-9596-4f2f-9a2d-54f392ba7594-awards4.jpg"
  },
  {
    title: "The India Philantrophy Awards",
    description: "The India Philantrophy Awards",
    category: "Innovation",
    icon: "military_tech",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/3023704a-79e1-4e17-a85b-0b3535f15051-awards5.jpg"
  },
  {
    title: "Green pro Certification",
    description: "Exciting News! We're thrilled to announce that Shyam Metalics has been certified by GreenPro for our commitment to sustainable and eco-friendly production practices. Join us as we continue our journey towards a greener future!",
    category: "Sustainability",
    icon: "eco",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/1dfca9ed-95eb-43c1-942a-dfab22ff02e6-awards6.jpg"
  },
  {
    title: "People Workplace Award 2023-24",
    description: "Honoured to be awarded and recognized as an outstanding workplace environment 2023-24 by HR Association of India.",
    category: "Corporate Excellence",
    icon: "groups",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/d4da1bae-5e93-42f1-b008-f916a451f084-awards7.jpg"
  },
  {
    title: "Two Star Export House",
    description: "Shyam Metalics & Energy Limited accorded the status of 2 star export house in accordance with the provisions of the Foreign Trade Policy.",
    category: "Industry Recognition",
    icon: "flight_takeoff",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/f849c13a-48d0-483f-b1f7-81fc8b96b005-awards8.jpg"
  },
  {
    title: "Pride Of India Awarde",
    description: "Shyam Metalics scores a victory ‘Pride Of India Award’ for excellence in Human Resources Development Practices and Corporate Social Responsibility from SAIARD.",
    category: "Sustainability",
    icon: "festival",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/295eed9b-6a28-4f4a-a731-cf80902a131c-Pride-Award.png"
  },
  {
    title: "Zee Business Award 2019",
    description: "Event which was held on October 24, 2019 at JW Marriott at Kolkata wherein Our hon’ble VCMD, Mr. Brij Bhushan Agarwal Sir had been adjudged as Inspirational Leader of the Year in the second edition of Dare to Dream Awards.",
    category: "Leadership",
    icon: "diamond",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/ae0f146a-bb40-4541-9c28-78bda39b9b84-awards10.png"
  },
  {
    title: "National Expert Committee Meeting on Minerals & Metals",
    description: "The event of 2nd ICC National Expert Committee Meeting on Minerals & Metals on 14th December 2019 at the Taj Chambers, Kolkata, W.B., INDIA organized by Indian Chambers Of Commerce.",
    category: "Industry Recognition",
    icon: "domain",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/43efc910-7429-4d74-a63d-a775a0e90c46-award234.png"
  },
  {
    title: "Best Employer Award 2023",
    description: "Shyam Metalics has been awarded as the “Best Employer” for Employee Well-Being Category at the World HRD Congress awards for the year 2023. This recognition has been awarded for various activities and programs that we carry for the well-being of our teams.",
    category: "Corporate Excellence",
    icon: "stars",
    image: "https://shyam-metalics-documents.s3.ap-south-1.amazonaws.com/awards/a6423f6f-048d-41c5-a273-d86d136ba468-bestNews.jpeg"
  }
];

const filters = [
  "All Awards",
  "Leadership",
  "Corporate Excellence",
  "Innovation",
  "Sustainability",
  "Industry Recognition"
];

export default function Accreditations() {
  const [activeFilter, setActiveFilter] = useState("All Awards");

  const filteredAwards = useMemo(() => {
    if (activeFilter === "All Awards") return awardsData;
    return awardsData.filter(award => award.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-slate-50 pt-40 pb-32 font-sans selection:bg-blue-700 selection:text-white">

      {/* Hero Section */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-8 py-2.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 font-bold tracking-[0.25em] uppercase text-xs md:text-sm mb-6 shadow-sm">
            SHYAM METALICS
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-[7rem] font-black text-black tracking-tighter uppercase leading-[0.85] mb-6">
            AWARDS & <br /><span className="text-blue-700 italic">ACHIEVEMENTS</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg md:text-xl font-medium">
            Celebrating milestones of excellence, innovation, and unwavering commitment to creating sustainable value.
          </p>
        </motion.div>
      </div>

      {/* Filter Links */}
      <div className="max-w-[1240px] mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4"
        >
          {filters.map((filter, index) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={index}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3.5 rounded-full font-bold text-sm md:text-base transition-all duration-400 transform hover:-translate-y-1 ${isActive ? 'bg-blue-700 text-white shadow-xl shadow-blue-700/30 border-2 border-blue-700' : 'bg-white text-slate-500 border-2 border-slate-200 hover:border-blue-700 hover:text-blue-700 hover:shadow-lg hover:shadow-blue-700/10'}`}
              >
                {filter}
              </button>
            )
          })}
        </motion.div>
      </div>

      {/* Awards Grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredAwards.map((award) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 20 }}
                key={award.title}
                className="group bg-white rounded-[2rem] border-2 border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-blue-700/40 hover:shadow-[0_20px_50px_rgba(29,78,216,0.15)] transition-all duration-500 flex flex-col relative overflow-hidden h-full"
              >
                {/* Image Section */}
                <div className="relative w-full h-56 md:h-64 overflow-hidden bg-slate-100 shrink-0">
                  <img src={award.image} alt={award.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-5 left-5 z-10">
                    <span className="inline-block px-3.5 py-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-black uppercase tracking-widest rounded-md shadow-sm">
                      {award.category}
                    </span>
                  </div>
                  {/* Icon Badge */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-700 rounded-bl-[80px] flex items-center justify-center translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 z-10">
                    <span className="material-symbols-outlined text-white text-3xl opacity-90 group-hover:rotate-12 transition-transform duration-500 pl-3 pb-3" style={{ fontVariationSettings: "'FILL' 1" }}>{award.icon}</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-blue-700 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-20"></div>

                {/* Content Section */}
                <div className="relative flex flex-col flex-grow p-8 bg-white overflow-hidden">
                  <h3 className="text-xl md:text-2xl font-black text-black mb-5 leading-[1.3] group-hover:text-blue-700 transition-colors duration-300">
                    {award.title}
                  </h3>

                  <div className="w-12 h-1.5 bg-blue-700 mb-6 rounded-full group-hover:w-20 transition-all duration-500"></div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow font-medium line-clamp-4">
                    {award.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 text-black group-hover:text-blue-700 font-bold text-sm tracking-widest uppercase cursor-pointer w-max transition-colors duration-300">
                    <span className="relative z-10">Explore</span>
                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center overflow-hidden transition-colors duration-300 ml-2">
                      <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

    </div>
  );
}
