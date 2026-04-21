import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

const strengthData = [
  { title: "Integrated Power Plant", icon: "offline_bolt", desc: "State-of-the-art power generation facilities ensuring uninterrupted energy supply for our manufacturing operations with advanced turbine and gear systems.", bullets: ["Advanced turbine and gear technology", "Uninterrupted energy supply for manufacturing", "High-efficiency power generation systems"] },
  { title: "Captive Power Plant", icon: "factory", desc: "Dedicated power generation facilities with industrial plant infrastructure and energy bolt systems, providing reliable and cost effective energy solutions.", bullets: ["Industrial plant infrastructure", "Energy bolt technology integration", "Cost-effective energy solutions"] },
  { title: "Seamless Supply Chain", icon: "train", desc: "In-house railway siding infrastructure enabling efficient logistics with railway tracks, trains, and directional arrows for seamless material movement.", bullets: ["In-house railway siding infrastructure", "Efficient logistics and material movement", "Strategic transportation network"] },
  { title: "Sustainability", icon: "eco", desc: "Green initiatives combining environmental consciousness with industrial efficiency through green leaf and gear integration for sustainable manufacturing.", bullets: ["Green leaf and gear integration", "Environmental consciousness", "Sustainable manufacturing practices"] },
  { title: "Global Exports", icon: "public", desc: "Worldwide export capabilities with globe representation and export arrows, serving international markets with our quality products.", bullets: ["Globe with export arrows", "International market reach", "Quality product exports"] },
  { title: "Strategically Located Plants", icon: "location_on", desc: "Strategically positioned manufacturing facilities across India with location pins on the map, ensuring optimal coverage and accessibility.", bullets: ["India map with location pins", "Strategic facility positioning", "Optimal coverage and accessibility"] }
];

const pillarsData = [
  { img: "http://www.spongeironindia.com/images/index/about.png", title: "India's Leading Sponge Iron & Pellet Producers", desc: "Shyam Metalics is among the few integrated steel manufacturers in India with significant captive sponge iron and pellet production capacities, ensuring uninterrupted raw material availability and operational reliability. This backward integration is a key differentiator in a volatile commodity landscape, as it ensures consistent quality, cost efficiency, and faster delivery." },
  { img: "https://www.jswsteel.in/jsw-steel-ar-2022/images/strategic-growth-img-15.jpg", title: "Integrated Steel Powerhouse with End-to-End Capabilities", desc: "We are a frontrunner in India's steel sector with seamless backward and forward integration, spanning from ore processing to finished long and flat steel products. Backed by 7+ advanced manufacturing units across Odisha, West Bengal, Madhya Pradesh, and Jharkhand, Shyam Metalics offers scale, speed, and supply chain strength, making it a preferred partner in infrastructure and industrial projects." },
  { img: "https://4.imimg.com/data4/WM/EO/MY-5505280/ferro-alloy-500x500.jpg", title: "Top Ferro Alloys Manufacturer in India", desc: "As one of the leading ferro alloys producers in India, Shyam Metalics manufactures a comprehensive range of high-quality ferro alloys that cater to both domestic steelmakers and global export markets. This also positions us as a reliable global supplier, ensuring consistent quality, competitive pricing, and supply dependability." },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRXCjQko5RfszBw5OaD988vryTpqYYSZLwsg&s", title: "Recognised Aluminium Foil Exporter", desc: "Shyam Metalics is among the top aluminium foil exporters in India, supplying food-grade and industrial-grade foils to a wide range of industries, including packaging, pharmaceuticals, and FMCG. Our aluminium division combines precision rolling, high purity, and international certifications, enabling us to serve customers across multiple geographies." },
  { img: "https://www.shutterstock.com/image-photo/wind-turbine-energy-generaters-on-260nw-1457709383.jpg", title: "In-House Railway Sidings for Seamless Logistics", desc: "All our major plants are equipped with dedicated railway sidings, enabling efficient inbound movement of raw materials. This integration ensures reduced transit time, optimised freight handling, and uninterrupted production cycles. It also strengthens our supply chain resilience, supporting timely delivery of finished goods to key markets across the country and its borders." },
  { img: "https://static.vecteezy.com/system/resources/thumbnails/047/385/522/small/young-green-plants-sprouting-from-the-soil-with-the-sun-s-rays-c-free-photo.jpg", title: "Captive Power Generation for Energy Efficiency", desc: "We operate robust captive power plants across our manufacturing units, ensuring uninterrupted power supply, optimised energy costs, and improved process efficiency. With over 600+ MW of captive power capacity, Shyam Metalics supports seamless operations across our integrated steel, ferro alloys, and aluminium facilities, reducing dependence on external energy sources." },
  { img: "https://etimg.etb2bimg.com/thumb/msid-121271606,imgsize-1796500,width-1200,height=627,overlay-etmanufacturing,resizemode-75/news/industry/shyam-metalics-forays-into-wagon-manufacturing-with-greenfield-plant-at-kharagpur.jpg", title: "Sustainability & Responsible Governance", desc: "From waste heat recovery and water conservation to carbon footprint reduction and circular economy practices, Shyam Metalics embraces environmental stewardship and ESG-led growth with a vision to build a cleaner and greener future. We strive to remain aligned with India's sustainable development goals and global climate commitments." },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSUeN4fYsbfmoOnfIK9CoLRex6XBkpkbm2MA&s", title: "Future-Ready, Digitally-Driven Operations", desc: "We are committed to world-class manufacturing excellence, powered by automation, AI-led process monitoring, and Industry 4.0 initiatives. With a future-ready mindset, we continue to invest in smart technologies and process digitisation that drive efficiency, safety, and long-term competitiveness." }
];

const findOutMoreData = {
  vision: {
    title: "Vision:",
    content: [
      "To be an industry-leading organization, setting standard benchmarks for efficiency, innovation, and sustainability.",
      "Our vision focuses on sustainable expansion while ensuring our practices reduce environmental footprint and promote self-reliance in steel production.",
      "We aspire to contribute significantly to India's infrastructural growth."
    ],
    img: "https://www.shutterstock.com/image-photo/liquid-metal-cast-iron-poured-600nw-2631483927.jpg"
  },
  mission: {
    title: "Mission:",
    content: [
      "We empower communities and businesses by delivering highest quality steel products.",
      "To foster a culture of operational excellence, innovation, and unwavering commitment to customer satisfaction.",
      "To consistently create value for stakeholders through forward-thinking strategies."
    ],
    img: "https://www.shutterstock.com/image-photo/liquid-metal-cast-iron-poured-600nw-2631483927.jpg"
  },
  values: {
    title: "Values:",
    content: [
      "Our values are our 'heart & soul' and the true driving force that encourages us to put our best foot forward in everything we do.",
      "Core values such as Integrity, Ownership, Collaboration, and Commitment guide our actions, shape our culture, and power our pursuit of excellence across our 3Ps, i.e., Plant, Product, and Process.",
      "These principles enable us to deliver high-performance steel, reduce environmental impact, and contribute to India's industrial self-reliance."
    ],
    img: "https://www.shutterstock.com/image-photo/liquid-metal-cast-iron-poured-600nw-2631483927.jpg"
  }
};

export default function AboutOverview() {
  const [activeTab, setActiveTab] = useState('values');

  return (
    <div className="relative pt-32 bg-surface overflow-hidden">
      {/* HERO SECTION */}
      <section className="px-6 md:px-12 mb-24 max-w-[1440px] mx-auto">
        <AnimatedSection>
          <span className="font-black font-headline text-[#0145F2] tracking-[0.3em] uppercase block mb-4 text-xs">ABOUT US</span>
          <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tight leading-[0.95] mb-8 text-black uppercase">
            Shyam Metalics: India's Leading <br /><span className="text-[#0145F2] italic">Integrated Metal</span> Conglomerate
          </h1>
          <div className="grid md:grid-cols-12 gap-12 items-start mt-12">
            <div className="md:col-span-7 space-y-6 text-base md:text-lg text-slate-800 font-medium leading-relaxed border-l-4 border-[#0145F2] pl-6">
              <p>
                Shyam Metalics is one of India's fastest-growing and most trusted integrated metal producers, with a diversified portfolio spanning carbon steel, stainless steel, ferro alloys, aluminium foil, and long steel products. Headquartered in Kolkata and driven by the ethos of "Made in India, Made for Bharat," we are committed to shaping the nation's infrastructure and industrial future through sustainable and scalable growth.
              </p>
              <p>
                As a diversified metal conglomerate, Shyam Metalics operates with a fully integrated ore-to-metal manufacturing model, supported by 83% captive power generation and state-of-the-art facilities strategically located across India's key industrial hubs. Our operations are anchored in engineering excellence, operational efficiency, and robust forward and backward integration, ensuring unmatched product quality, consistency, and cost competitiveness.
              </p>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-4 md:gap-6">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:border-[#0145F2]/50 hover:shadow-xl transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black text-[#0145F2] font-headline mb-2">16.78 MTPA</div>
                <div className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-widest leading-snug">Steel Production <br />Capacity</div>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:border-[#0145F2]/50 hover:shadow-xl transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black text-[#0145F2] font-headline mb-2">487 MW</div>
                <div className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-widest leading-snug">Captive Power<br />Capacity</div>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:border-[#0145F2]/50 hover:shadow-xl transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black text-[#0145F2] font-headline mb-2">18800</div>
                <div className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-widest leading-snug">Community People Benefitted</div>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:border-[#0145F2]/50 hover:shadow-xl transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black text-[#0145F2] font-headline mb-2">20 K+</div>
                <div className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-widest leading-snug">A Workforce that Builds Nations</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* POWERING CORE SECTORS */}
      <section className="py-24 px-6 md:px-12 bg-white relative">
        <div className="absolute inset-0 bg-slate-50 pointer-events-none -z-10 twist-bottom" />
        <div className="max-w-[1440px] mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-headline uppercase text-black tracking-tighter mb-4">
              POWERING CORE <span className="text-[#0145F2]">SECTORS</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-700 font-medium italic mb-16 max-w-4xl mx-auto">
              Shyam Metalics' product mix is engineered to meet the needs of India's <span className="text-[#0145F2] font-bold">most critical and evolving sectors, including:</span>
            </p>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            {[
              { img: "https://shyammetalics.com/static/media/im1.033682eb6ee4abbed101.webp", title: "Infrastructure\n&\nConstruction" },
              { img: "https://shyammetalics.com/static/media/img2.5608f7837e0557a4c526.webp", title: "Roads\n&\nRailways" },
              { img: "https://shyammetalics.com/static/media/img3.fda5a5c0eabb60ac902b.webp", title: "Energy\n&\nPower" },
              { img: "https://shyammetalics.com/static/media/img4.90b16e619ce66bb0bc0d.webp", title: "Automotive\n&\nIndustrial\nApplications" },
            ].map((sector, idx) => (
              <motion.div key={idx} whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 300 }} className="flex flex-col items-center group cursor-pointer w-[200px] md:w-[240px]">
                <div className="w-38 h-38 md:w-46 md:h-46 rounded-full overflow-hidden mb-6 border-[6px] border-white shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] group-hover:shadow-[0_20px_50px_-10px_rgba(1,69,242,0.3)] transition-all duration-500">
                  <img src={sector.img} alt={sector.title.replace('\n', ' ')} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h4 className="font-bold font-headline text-black text-sm md:text-base leading-snug whitespace-pre-line uppercase tracking-widest text-center group-hover:text-[#0145F2] transition-colors">
                  {sector.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STRENGTH */}
      <section className="py-24 px-6 md:px-12 bg-slate-900">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase text-white tracking-tighter mb-16 text-center">
              OUR <span className="text-[#0145F2]">STRENGTH</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {strengthData.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -10, borderColor: 'rgba(1,69,242,0.8)' }}
                  className="bg-black border border-slate-800 rounded-3xl p-8 h-full flex flex-col hover:shadow-[0_20px_40px_-10px_rgba(1,69,242,0.3)] transition-all duration-500 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0145F2]/10 rounded-bl-full -mr-10 -mt-10 group-hover:bg-[#0145F2]/20 transition-colors duration-500" />

                  <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6 relative z-10 group-hover:bg-[#0145F2] transition-colors duration-500">
                    <span className="material-symbols-outlined text-3xl text-[#0145F2] group-hover:text-white transition-colors duration-500">
                      {item.icon}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black font-headline text-white mb-4 uppercase tracking-wide relative z-10">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 font-medium text-sm leading-relaxed mb-6 relative z-10 border-b border-slate-800 pb-6">
                    {item.desc}
                  </p>

                  <ul className="space-y-3 mt-auto relative z-10">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-[#0145F2] text-sm mt-0.5">adjust</span>
                        <span className="text-slate-300 text-sm font-medium leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PILLARS OF STRENGTH */}
      <section className="py-24 px-6 md:px-12 bg-surface">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase text-black tracking-tighter mb-16 text-center">
              OUR PILLARS OF <span className="text-[#0145F2]">STRENGTH</span>
            </h2>
          </AnimatedSection>

          {/* Differentiated blocks design - interlocking grid */}
          <div className="grid md:grid-cols-2 gap-4 lg:gap-8">
            {pillarsData.map((pillar, idx) => {
              // Reverse standard pattern on odd rows to create an interlocking checkerboard feel
              const isReverse = (Math.floor(idx / 2) % 2 !== 0);
              const imgFirst = isReverse ? (idx % 2 !== 0) : (idx % 2 === 0);

              return (
                <AnimatedSection key={idx} className="flex flex-col h-full group" delay={idx * 0.1}>
                  <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow duration-500">
                    <div className={`h-64 md:h-80 overflow-hidden relative ${!imgFirst ? 'order-last' : ''}`}>
                      <div className="absolute inset-0 bg-[#0145F2]/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                      <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="p-8 md:p-12 flex-1 flex flex-col justify-center bg-white relative">
                      {/* Decorative element */}
                      <div className={`absolute ${imgFirst ? 'top-0' : 'bottom-0'} left-12 w-16 h-1 bg-[#0145F2]`} />

                      <h3 className="text-2xl md:text-3xl font-black font-headline text-black uppercase tracking-tight mb-4">
                        {pillar.title}
                      </h3>
                      <p className="text-slate-600 font-medium text-[15px] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* FIND OUT MORE */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-black font-headline uppercase text-slate-900 tracking-tight mb-2">
              FIND OUT MORE <span className="text-[#0145F2]">ABOUT US</span>
            </h2>
            <p className="text-xl text-slate-600 font-medium italic mb-12">
              Uncover the story that defines us and drives us to be leading steel producers and the best steel company <span className="text-[#0145F2] font-bold">in India.</span>
            </p>
          </AnimatedSection>

          <div className="flex border-b border-slate-200 mb-10 overflow-x-auto no-scrollbar">
            {['vision', 'mission', 'values'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-8 font-bold uppercase tracking-wider text-sm transition-all duration-300 relative whitespace-nowrap
                  ${activeTab === tab ? 'text-[#0145F2]' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Our {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="aboutTabs"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-[#0145F2]"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <div className="order-2 md:order-1 space-y-6">
                  <h3 className="text-2xl font-black font-headline text-slate-900 uppercase">
                    {findOutMoreData[activeTab].title}
                  </h3>
                  <div className="space-y-4">
                    {findOutMoreData[activeTab].content.map((para, i) => (
                      <p key={i} className="text-slate-600 font-medium leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="order-1 md:order-2 h-72 md:h-[450px] rounded-[2rem] overflow-hidden shadow-2xl relative border border-slate-200">
                  <div className="absolute inset-0 bg-[#0145F2]/10 mix-blend-multiply z-10" />
                  <img src={findOutMoreData[activeTab].img} alt={activeTab} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="py-24 px-6 md:px-12 bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid xl:grid-cols-2 gap-16 items-center">
          {/* World Map Container */}
          <AnimatedSection className="order-2 xl:order-1 relative h-full min-h-[250px]">
            <img src="https://img.freepik.com/premium-vector/black-halftone-dotted-world-map-illustration-vector_710474-254.jpg" alt="Global Presence Map" className="w-full h-auto opacity-70 grayscale contrast-125 mix-blend-multiply" />

            {/* Location Data overlays */}
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[35%] left-[25%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-3xl">location_on</span>
            </motion.div>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[25%] left-[55%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-2xl">location_on</span>
            </motion.div>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[40%] left-[65%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-3xl">location_on</span>
            </motion.div>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, delay: 1.5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[25%] left-[75%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-2xl">location_on</span>
            </motion.div>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, delay: 0.2, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[55%] left-[55%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-2xl">location_on</span>
            </motion.div>
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, delay: 0.8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[65%] left-[30%] hover:scale-125 transition-transform cursor-pointer">
              <span className="material-symbols-outlined text-[#0145F2] drop-shadow-md text-3xl">location_on</span>
            </motion.div>
          </AnimatedSection>

          <div className="order-1 xl:order-2 space-y-10">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-black font-headline uppercase text-slate-900 tracking-tight mb-4 leading-[1.05]">
                GLOBAL PRESENCE & <span className="text-[#0145F2]">EXPORT CAPABILITY</span>
              </h2>
              <p className="text-xl text-slate-600 font-medium italic mb-6">
                Made in India, Trusted by the <span className="text-[#0145F2] font-bold">World.</span>
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Shyam Metalics exports to over 30 countries across Asia, Europe, the Middle East, Africa, and Latin America. Backed by world-class manufacturing, export-grade quality standards, and a legacy of engineering excellence, we are a trusted partner for global clients across diverse industrial sectors.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="space-y-4">
              <div className="bg-white border-l-4 border-l-[#0145F2] border border-slate-200 p-6 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-6 group cursor-pointer max-w-sm">
                <div className="bg-[#0145F2]/10 p-4 rounded-xl text-[#0145F2] group-hover:bg-[#0145F2] group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined language text-3xl">language</span>
                </div>
                <div>
                  <div className="text-3xl font-black font-headline text-slate-900 mb-1 leading-none">30</div>
                  <div className="text-xs uppercase font-bold tracking-wider text-slate-500">Export Countries</div>
                </div>
              </div>
              <div className="bg-white border-l-4 border-l-[#0145F2] border border-slate-200 p-6 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-6 group cursor-pointer max-w-sm">
                <div className="bg-[#0145F2]/10 p-4 rounded-xl text-[#0145F2] group-hover:bg-[#0145F2] group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined trending_up text-3xl">trending_up</span>
                </div>
                <div>
                  <div className="text-3xl font-black font-headline text-slate-900 mb-1 leading-none">25</div>
                  <div className="text-xs uppercase font-bold tracking-wider text-slate-500">Years of Experience</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>


    </div>
  )
};
