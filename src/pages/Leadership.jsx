import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const meetOurTeamData = [
  {
    name: "Mahabir Prasad Agarwal",
    title: "Chairman Emeritus",
    image: "https://shyammetalics.com/static/media/l1.3102012eb98de99328b0.webp",
    bio: [
      "Mahabir Prasad Agarwal is an accomplished business leader and a first-generation entrepreneur having more than Fifty Years of experience in steel & ferro alloys industries. He is the founding architect of the Company and has played a pivotal role in shaping its legacy. His strategic foresight, unwavering commitment to excellence, and principled leadership have been instrumental in transforming the Company from modest beginnings into a respected institution known for innovation, resilience, and value creation.",
      "He is a man whose foresight, dedication, and values have shaped the very foundation of this company. His contribution has been immense in establishing this Group as one of India's leading integrated metal manufacturing companies. Under his leadership, what began as a dream was transformed into an institution that redefined excellence; steering market upheavals, pioneering innovation, and setting benchmarks, all while fostering a culture where integrity and compassion reign supreme.",
      "From a vision sparked by unwavering belief to the creation of an industry monster, his journey has been one of audacity and humility in equal measures. Under his stewardship, Shyam Metalics has not only achieved business milestones but has also upheld strong values of corporate governance, social responsibility, and employee empowerment. His contributions extend beyond the boardroom, touching the lives of employees, partners, communities, and industries across the country.",
      "In recognition of his invaluable contribution, exemplary service, lifelong dedication, and exceptional visionary leadership as Chairman, the Board, with profound admiration and gratitude, has conferred upon Mr. Mahabir Prasad Agarwal the honorary title of Chairman Emeritus without carry out any executive responsibilities. This honour reflects his enduring association with the Company and reaffirms his continued inspiration to the organization as he stepped down from the position of Non-Executive Chairman of the Board, with effect from 10th May, 2025."
    ],
    companies: [
      { name: "Narantak Dealcomm Ltd.", position: "Managing Director" },
      { name: "Suhag Overseas Trading Pvt. Ltd.", position: "Director" },
      { name: "Britania Hydro Power Pvt. Ltd.", position: "Director" },
      { name: "Kalinga Energy & Power Limited", position: "Director" },
      { name: "Shyam Century Multi Projects Pvt. Ltd.", position: "Director" },
      { name: "Whispering Developers Pvt. Ltd.", position: "Director" },
      { name: "SMEL Energy and Alloys Private Limited", position: "Director" },
    ],
    llps: [
      { name: "Alpha Alternatives MSAR LLP", designation: "Partner" },
      { name: "ASRS Developers LLP", designation: "Designated Partner" },
      { name: "Superdiamond Shyam Avasa LLP", designation: "Designated Partner" },
      { name: "Patcorp Regency Developers LLP", designation: "Designated Partner" },
      { name: "Shubh Wealth Management LLP", designation: "Designated Partner" },
      { name: "Taloja Logistics Park LLP", designation: "Partner" },
    ]
  },
  {
    name: "Brij Bhushan Agarwal",
    title: "Chairman & Managing Director",
    image: "https://shyammetalics.com/static/media/l2.8ca57f3db23fda8e927b.jpg",
    bio: [
      "Brij Bhushan Agarwal has been associated with Shyam Metalics and Energy Limited since its inception. He has served the Company with distinction in various leadership roles, including as Vice-Chairman and Managing Director. Following the stepping down of Mr. Mahabir Prasad Agarwal as Chairman, and in recognition of his exemplary leadership, deep institutional knowledge, and strategic foresight attributes that have significantly contributed to the Company’s growth, operational excellence, and stakeholder value creation, he was appointed as Chairman and Managing Director of the Company with effect from 10th May, 2025.",
      "A seasoned business leader with over three decades of experience in the steel and ferro alloys industry, Mr. Agarwal has been instrumental in shaping Shyam Metalics into one of India’s leading steel producers. Under his visionary guidance, the Company has expanded its footprint across India and into international markets, emerging as the largest producer of ferro alloys in the country and a prominent name in the steel industry. He has successfully spearheaded strategic expansions, including the development of stainless steel and aluminium foil capacities, the establishment of a state-of-the-art Cold Rolling Mill, and the introduction of SEL Tiger branded roofing solutions. These initiatives have significantly strengthened the Company’s position in both premium domestic and export markets.",
      "Beyond business growth, Mr.Agarwal has championed the values of corporate governance, social responsibility, and employee empowerment.His focus on operational efficiency, digital transformation, and ESG initiatives has enabled Shyam Metalics to achieve sustainable growth, diversify its portfolio, and create long - term value for stakeholders reinforcing its position as a forward- looking leader in the Indian and global metals sector.In addition to his role at Shyam Metalics, Mr.Agarwal is serving as the President of the Indian Chamber of Commerce(ICC).In this capacity, he leverages his extensive experience in metals and mining to foster collaboration, influence policymaking, and promote sustainable growth across industries in India."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Chairman & Managing Director" },
      { name: "Shyam Sel and Power Ltd.", position: " Managing Director" },
      { name: "Shyam Century Cement Industries Ltd.", position: "Director" },
      { name: "Star Cement Ltd.", position: "Director" },
      { name: "Indian Chamber of Commerce Calcutta", position: "Director" },
    ],
    llps: [
      { name: "Superdiamond Shyam Avasa LLP", designation: "Partner" },
    ]
  },
  {
    name: "Sanjay Kumar Agarwal",
    title: "Joint Managing Director",
    image: "https://shyammetalics.com/static/media/l3.48ef5e5b88c47508846f.webp",
    bio: [
      "Sanjay Kumar Agarwal holds the position of Joint Managing Director at Shyam Metalics and has been an integral part of the organisation since its founding in December 2002. He holds an Honours degree in Commerce from the University of Calcutta and possesses more than 25 years of in-depth experience in the steel and ferro alloys industry.",
      "Over the years, he has played a key role in shaping the company’s growth and strengthening its operations.He looks after the day - to - day functioning of the company’s manufacturing plants in Sambalpur, Jamuria, and Mangalpur.His main focus areas include improving production efficiency, managing costs effectively, and ensuring the smart and competitive sourcing of raw materials.",
      "Known for his practical approach and deep industry knowledge, Mr. Agarwal works closely with teams on the ground to keep operations running smoothly and efficiently. His steady leadership and attention to detail continue to support the company’s performance and long-term success."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Managing Director" },
      { name: "Shyam Sel and Power Ltd.", position: "Managing Director" },
      { name: "Shyam Energy Limited", position: "Director" },
      { name: "Shyam Kalpataru Housefin & Trading Pvt Ltd.", position: "Director" },
      { name: "Shyam Century Metalics Limited", position: "Director" },
      { name: "SMEL Specially Alloys Private Limited", position: "Director" },
    ],
    llps: []
  },
  {
    name: "Sheetij Agarwal",
    title: "Whole-time Director",
    image: "https://shyammetalics.com/static/media/Sheetij-Agarwal.2e717274b023466a8cac.webp",
    bio: [
      "Sheetij Agarwal plays crucial role in shaping Shyam Metalics global strategy, focusing on market intelligence, growth opportunities, capital investments and brand alliance. He has also been key factor in expending the company’s presence in both domestic and over Forty international markets. He is a Bachelor of Science in Business Administration from D'Amore Mckim School of Business, Northeastern University and primarily overlooks and spearheads innovative strategy & Business Development at Shyam Metalics and Energy Limited"
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Whole-time Director" },
      { name: "Subham Capital Private Limited.", position: "Director" },
      { name: "SMEL Steel Structural Private Limited", position: "Director" },
      { name: "Narantak Dealcomm Ltd.", position: "Director" },
      { name: "SMEL Industrial Park Private Limited", position: "Director" },
      { name: "Subham Buildwell Private Limited", position: "Director" },
      { name: "Dorite Tracon Pvt Ltd", position: "Director" },
      { name: "Glowing Realty Private Limited", position: "Director" },
      { name: "SS Alufoils Private Limited", position: "Director" },
      { name: "Damodar Aluminium Private Limited", position: "Director" },
      { name: "All India Foil Manufacturers Association", position: "Director" },


    ],
    llps: []
  }
];

const boardOfDirectorsData = [
  {
    name: "Brij Bhushan Agarwal",
    title: "Chairman & Managing Director",
    image: "https://shyammetalics.com/static/media/l2.8ca57f3db23fda8e927b.jpg",
    bio: [
      "Brij Bhushan Agarwal has been associated with Shyam Metalics and Energy Limited since its inception. He has served the Company with distinction in various leadership roles, including as Vice-Chairman and Managing Director. Following the stepping down of Mr. Mahabir Prasad Agarwal as Chairman, and in recognition of his exemplary leadership, deep institutional knowledge, and strategic foresight attributes that have significantly contributed to the Company’s growth, operational excellence, and stakeholder value creation, he was appointed as Chairman and Managing Director of the Company with effect from 10th May, 2025.",
      "A seasoned business leader with over three decades of experience in the steel and ferro alloys industry, Mr. Agarwal has been instrumental in shaping Shyam Metalics into one of India’s leading steel producers. Under his visionary guidance, the Company has expanded its footprint across India and into international markets, emerging as the largest producer of ferro alloys in the country and a prominent name in the steel industry. He has successfully spearheaded strategic expansions, including the development of stainless steel and aluminium foil capacities, the establishment of a state-of-the-art Cold Rolling Mill, and the introduction of SEL Tiger branded roofing solutions. These initiatives have significantly strengthened the Company’s position in both premium domestic and export markets.",
      "Beyond business growth, Mr.Agarwal has championed the values of corporate governance, social responsibility, and employee empowerment.His focus on operational efficiency, digital transformation, and ESG initiatives has enabled Shyam Metalics to achieve sustainable growth, diversify its portfolio, and create long - term value for stakeholders reinforcing its position as a forward- looking leader in the Indian and global metals sector.In addition to his role at Shyam Metalics, Mr.Agarwal is serving as the President of the Indian Chamber of Commerce(ICC).In this capacity, he leverages his extensive experience in metals and mining to foster collaboration, influence policymaking, and promote sustainable growth across industries in India."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Chairman & Managing Director" },
      { name: "Shyam Sel and Power Ltd.", position: " Managing Director" },
      { name: "Shyam Century Cement Industries Ltd.", position: "Director" },
      { name: "Star Cement Ltd.", position: "Director" },
      { name: "Indian Chamber of Commerce Calcutta", position: "Director" },
    ],
    llps: [
      { name: "Superdiamond Shyam Avasa LLP", designation: "Partner" },
    ]
  },
  {
    name: "Sanjay Kumar Agarwal",
    title: "Joint Managing Director",
    image: "https://shyammetalics.com/static/media/l3.48ef5e5b88c47508846f.webp",
    bio: [
      "Sanjay Kumar Agarwal holds the position of Joint Managing Director at Shyam Metalics and has been an integral part of the organisation since its founding in December 2002. He holds an Honours degree in Commerce from the University of Calcutta and possesses more than 25 years of in-depth experience in the steel and ferro alloys industry.",
      "Over the years, he has played a key role in shaping the company’s growth and strengthening its operations.He looks after the day - to - day functioning of the company’s manufacturing plants in Sambalpur, Jamuria, and Mangalpur.His main focus areas include improving production efficiency, managing costs effectively, and ensuring the smart and competitive sourcing of raw materials.",
      "Known for his practical approach and deep industry knowledge, Mr. Agarwal works closely with teams on the ground to keep operations running smoothly and efficiently. His steady leadership and attention to detail continue to support the company’s performance and long-term success."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Managing Director" },
      { name: "Shyam Sel and Power Ltd.", position: "Managing Director" },
      { name: "Shyam Energy Limited", position: "Director" },
      { name: "Shyam Kalpataru Housefin & Trading Pvt Ltd.", position: "Director" },
      { name: "Shyam Century Metalics Limited", position: "Director" },
      { name: "SMEL Specially Alloys Private Limited", position: "Director" },
    ],
    llps: []
  },
  {
    name: "Sheetij Agarwal",
    title: "Whole-time Director",
    image: "https://shyammetalics.com/static/media/Sheetij-Agarwal.2e717274b023466a8cac.webp",
    bio: [
      "Sheetij Agarwal plays crucial role in shaping Shyam Metalics global strategy, focusing on market intelligence, growth opportunities, capital investments and brand alliance. He has also been key factor in expending the company’s presence in both domestic and over Forty international markets. He is a Bachelor of Science in Business Administration from D'Amore Mckim School of Business, Northeastern University and primarily overlooks and spearheads innovative strategy & Business Development at Shyam Metalics and Energy Limited"
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Whole-time Director" },
      { name: "Subham Capital Private Limited.", position: "Director" },
      { name: "SMEL Steel Structural Private Limited", position: "Director" },
      { name: "Narantak Dealcomm Ltd.", position: "Director" },
      { name: "SMEL Industrial Park Private Limited", position: "Director" },
      { name: "Subham Buildwell Private Limited", position: "Director" },
      { name: "Dorite Tracon Pvt Ltd", position: "Director" },
      { name: "Glowing Realty Private Limited", position: "Director" },
      { name: "SS Alufoils Private Limited", position: "Director" },
      { name: "Damodar Aluminium Private Limited", position: "Director" },
      { name: "All India Foil Manufacturers Association", position: "Director" },


    ],
    llps: []
  },
  {
    name: "Deepak Agarwal",
    title: "Whole-time Director & CFO",
    image: "https://shyammetalics.com/static/media/deepak-agarwal.9f7fd716e279eb52ebc8.webp",
    bio: [
      "Deepak Agarwal is the Director – Finance and CFO of the Company. He is a Director in the company since July, 2014. He holds a bachelor’s degree in commerce (honours) from the University of Kolkata. He is also a Fellow member of the Institute of Company Secretaries of India. He is a techno-commercial professional and has over Twenty-Five years of vast experience in steel and ferro alloys. Since the year 2000, Mr. Agarwal has been associated with Shyam SEL and Power Limited, bringing valuable industry insights to his leadership. He is responsible for handling finance, accounts, compliance, legal, risk management and corporate affairs of the company and its subsidiaries."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Whole-time Director" },
      { name: "Shyam Energy Limited", position: "Director" },
      { name: "Improved Realtors Private Limited", position: "Director Independent" },

    ]
  },
  {
    name: "Dev Kumar Tiwari",
    title: "Whole-time Director",
    image: "https://shyammetalics.com/static/media/dev.1f4918963d27a983862a.webp",
    bio: [
      "Dev Kumar Tiwari has extensive experience in the steel sector. He started as a mechanical engineer and now oversees projects and daily operations at the Sambalpur plant to ensure efficiency, quality, and growth. He has over 23 years of experience in the steel and ferro alloys industry and is responsible for project implementation and operations of Sambalpur manufacturing plant. Prior to his appointment as Director, he had served as mechanical engineer in Shyam Sel and Power Limited."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Whole-time Director" },
      { name: "Star Metalworks Private Limited", position: "Director" },
      { name: "SMEL Steel structure Private Limited", position: "Director" },
      { name: "Natural Resources Energy Private Limited", position: "Director" },
      { name: "Ramsarup Industries Limited", position: "Director" },
      { name: "Shyam Greenfield Developer Private Limited", position: "Independent Director" },
      { name: "Sygam Tubes & Pipes Private Limited", position: "Director" },



    ]
  },
  {
    name: "Birendra Kumar Jain",
    title: "Company Secretary",
    image: "",
    bio: [
      "Birendra Kumar Jain serves as the Company Secretary and Compliance Officer at Shyam Metalics and Energy Limited since April, 2018. He is a fellow member of the Institute of Company Secretaries of India (ICSI) and brings with him over three decades of rich experience in corporate governance, regulatory compliance, and secretarial functions. Mr. Jain plays a pivotal role in ensuring the company’s adherence to statutory and regulatory requirements, while also supporting the Board in strengthening corporate governance practices across the organization."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Company Secretary and Compliance Officer" }
    ]
  },
  {
    name: "Subrata Bhattacharya",
    title: "Independent - Additional Director",
    image: "https://shyammetalics.com/static/media/subratabhattacharya.91cea5e28cd63866d3cb.png",
    bio: [
      "Mr. Subrata Bhattacharya is a distinguished Senior Metallurgist and visionary executive with over 39 years of multi-disciplinary experience across the steel and stainless-steel industries. He has held several senior leadership roles across R&D, operations, sales & marketing, procurement, projects, logistics, and international business, contributing significantly to the growth and global positioning of leading Indian steel companies. An alumnus of NIT Durgapur with a B. Tech and M. Tech in Metallurgy, he began his career at the Alloy Steels Plant (SAIL), where he received the 1993 \"Best Young Metallurgist of India\" award by the Ministry of Steel & Mines for developing nuclear-grade steel for BARC. His technical legacy is defined by development of copper- bearing 200 series stainless steel, a grade that now represents 20% of global production. He has served as Whole-time Director (Sales & Marketing, Procurement, Projects, Service Centres, International Operations and Logistics) at Jindal Stainless Limited from 2015 to 2021 and earlier as Director – Operations from 2007 to 2012. Prior to this, he served as Chief Executive Officer of Viraj Profiles Limited, India’s largest stainless-steel long product manufacturer, from 2012 to 2014."
    ],
    companies: [
      { name: "Shyam Metalics and Energy Ltd.", position: "Independent - Additional Director" }
    ]
  }
];

const committeesData = [
  {
    title: "Audit Committee",
    members: [
      { name: "Kishan Gopal Baldwa", position: "Chairman", image: "https://shyammetalics.com/static/media/Kishan%20Gopal%20Baldwa.152b6ee8f244195051fd.webp" },
      { name: "Sanjay Kumar Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/l3.48ef5e5b88c47508846f.webp" },
      { name: "Rajni Mishra", position: "Member", image: "https://shyammetalics.com/static/media/rajni.15af9d667a2a5768edbe.webp" }
    ]
  },
  {
    title: "Nomination and Remuneration Committee",
    members: [
      { name: "Kishan Gopal Baldwa", position: "Chairperson", image: "https://shyammetalics.com/static/media/Kishan%20Gopal%20Baldwa.152b6ee8f244195051fd.webp" },
      { name: "Shashi Kumar", position: "Member", image: "https://shyammetalics.com/static/media/shashi-kumar.3a9b2ff3bc8e91ec4d09.webp" },
      { name: "Rajni Mishra", position: "Member", image: "https://shyammetalics.com/static/media/rajni.15af9d667a2a5768edbe.webp" }
    ]
  },
  {
    title: "Stakeholder Relationship Committee",
    members: [
      { name: "Chandra Shekhar Verma", position: "Chairman", image: "https://shyammetalics.com/static/media/Chandra%20Shekhar%20Verma.7ff7345a91baf26043ce.webp" },
      { name: "Sanjay Kumar Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/l3.48ef5e5b88c47508846f.webp" },
      { name: "Rajni Mishra", position: "Member", image: "https://shyammetalics.com/static/media/rajni.15af9d667a2a5768edbe.webp" }
    ]
  },
  {
    title: "Corporate Social Responsibility (CSR) Committee",
    members: [
      { name: "Rajni Mishra", position: "Chairman", image: "https://shyammetalics.com/static/media/rajni.15af9d667a2a5768edbe.webp" },
      { name: "Brij Bhushan Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/Brij%20Bshanhu%20Agarwal.098b595cab31c703e59f.webp" },
      { name: "Deepak Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/deepak-agarwal.9f7fd716e279eb52ebc8.webp" }
    ]
  },
  {
    title: "Risk Management Committee",
    members: [
      { name: "Kishan Gopal Baldwa", position: "Chairman", image: "https://shyammetalics.com/static/media/Kishan%20Gopal%20Baldwa.152b6ee8f244195051fd.webp" },
      { name: "Brij Bhushan Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/Brij%20Bshanhu%20Agarwal.098b595cab31c703e59f.webp" },
      { name: "Deepak Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/deepak-agarwal.9f7fd716e279eb52ebc8.webp" }
    ]
  },
  {
    title: "Executive Committee",
    members: [
      { name: "Brij Bhushan Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/Brij%20Bshanhu%20Agarwal.098b595cab31c703e59f.webp" },
      { name: "Sanjay Kumar Agarwal", position: "Chairman", image: "https://shyammetalics.com/static/media/l3.48ef5e5b88c47508846f.webp" },
      { name: "Deepak Agarwal", position: "Member", image: "https://shyammetalics.com/static/media/deepak-agarwal.9f7fd716e279eb52ebc8.webp" }
    ]
  }
];

const TeamCarousel = ({ dataList, sectionTitle, accentColor = "blue-700" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % dataList.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, dataList.length]);

  const data = dataList[currentIndex];

  return (
    <section
      className="py-16 bg-white border-b border-slate-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className={`text-4xl md:text-5xl font-headline font-black text-black`}>
            {sectionTitle.split(" ").map((word, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? `text-${accentColor}` : ""}>
                {word}{" "}
              </span>
            ))}
          </h2>
          <div className={`w-20 h-1 bg-${accentColor} mx-auto mt-4 rounded-full`}></div>
        </div>

        <div className={`bg-white rounded-3xl p-4 md:p-6 shadow-2xl border-2 border-${accentColor}/10 relative max-w-5xl mx-auto overflow-hidden`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.5, ease: "anticipate" }}
              className="flex flex-col items-center gap-6"
            >
              {/* Image Top */}
              <div className={`w-40 h-40 md:w-56 md:h-56 bg-white rounded-2xl overflow-hidden shadow-xl border-4 border-${accentColor}/5 group`}>
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  src={data.image || "https://shyammetalics.com/static/media/logo.3c6e9a6e.png"}
                  alt={data.name}
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Info Middle */}
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-black text-black">{data.name}</h3>
                <p className={`text-${accentColor} font-bold text-lg`}>{data.title}</p>
              </div>

              {/* Bio Smaller */}
              <div className="max-w-4xl">
                <div className="space-y-3">
                  {data.bio.map((p, i) => (
                    <p key={i} className="text-slate-600 leading-relaxed text-xs md:text-sm text-center">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tables Side by Side */}
              <div className="w-full flex flex-col md:flex-row gap-4 mt-4">
                {data.companies && data.companies.length > 0 && (
                  <div className="flex-1">
                    <h4 className="font-bold text-black mb-2 text-xs uppercase tracking-wider text-center">Companies</h4>
                    <div className="border border-slate-100 rounded-lg overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left text-[10px] md:text-xs">
                        <thead className="bg-slate-100/50">
                          <tr>
                            <th className="py-2 px-3 font-bold text-black">Company</th>
                            <th className="py-2 px-3 font-bold text-black">Position</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {data.companies.map((c, i) => (
                            <tr key={i} className="hover:bg-white transition-colors">
                              <td className="py-2 px-3 text-slate-700">{c.name}</td>
                              <td className="py-2 px-3 text-slate-600">{c.position}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {data.llps && data.llps.length > 0 && (
                  <div className="flex-1">
                    <h4 className="font-bold text-black mb-2 text-xs uppercase tracking-wider text-center">LLPs</h4>
                    <div className="border border-slate-100 rounded-lg overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left text-[10px] md:text-xs">
                        <thead className="bg-slate-100/50">
                          <tr>
                            <th className="py-2 px-3 font-bold text-black">LLP Name</th>
                            <th className="py-2 px-3 font-bold text-black">Designation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {data.llps.map((l, i) => (
                            <tr key={i} className="hover:bg-white transition-colors">
                              <td className="py-2 px-3 text-slate-700">{l.name}</td>
                              <td className="py-2 px-3 text-slate-600">{l.designation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Nav */}
          <div className="flex justify-center mt-8 gap-2">
            {dataList.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? `w-8 bg-${accentColor}` : 'w-1.5 bg-slate-200 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MeetOurTeamSection = () => <TeamCarousel dataList={meetOurTeamData} sectionTitle="Meet Our Team" accentColor="blue-700" />;
const BoardOfDirectorsSection = () => <TeamCarousel dataList={boardOfDirectorsData} sectionTitle="Board Of Directors" accentColor="blue-700" />;

const BoardOfCommitteesSection = () => {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-black text-black tracking-tight">BOARD OF <span className="text-blue-700">COMMITTEES</span></h2>
          <div className="w-20 h-1.5 bg-blue-700 mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="space-y-32">
          {committeesData.map((committee, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-12 text-center relative px-8 py-2 border-y-2 border-blue-700/20 inline-block">
                {committee.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16">
                {committee.members.map((member, mIdx) => (
                  <CommitteeMemberCard key={mIdx} member={member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CommitteeMemberCard = ({ member }) => {
  return (
    <motion.div
      className="flex flex-col items-center group cursor-pointer"
      whileHover={{ y: -5 }}
    >
      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-xl relative border-4 border-white ring-4 ring-blue-50 transition-all duration-500 group-hover:ring-blue-100">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
      </div>

      <div className="mt-4 text-center h-14 relative overflow-hidden">
        <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
          <p className="font-black text-xs md:text-sm text-slate-900 mb-0.5">{member.name}</p>
          <p className="text-[9px] md:text-[10px] text-blue-700 font-bold uppercase tracking-widest">{member.position}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Leadership() {
  return (
    <div className="bg-white min-h-screen font-sans">
      <MeetOurTeamSection />
      <BoardOfDirectorsSection />
      <BoardOfCommitteesSection />
    </div>
  )
}

