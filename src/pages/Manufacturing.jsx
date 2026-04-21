import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import WaveCanvas from '../components/WaveCanvas'

const plantDetails = [
  {
    id: 'sambalpur',
    name: 'Sambalpur',
    state: 'Odisha',
    desc1: 'A massive integrated steel plant powering regional infrastructure growth.',
    desc2: 'Equipped with advanced blast furnaces and captive power plants ensuring uninterrupted output.',
    products: 'TMT Bars, Wire Rods, Ferro Alloys',
    img: 'https://shyammetalics.com/static/media/Sambalpur%20Odisha.ffe0c85ae2904d7c386d.webp'
  },
  {
    id: 'jamuria',
    name: 'Jamuria',
    state: 'West Bengal',
    desc1: 'One of the largest manufacturing hubs setting standards in eco-friendly production.',
    desc2: 'Leverages cutting-edge waste heat recovery systems for zero carbon emissions.',
    products: 'Structural Steel, Billets, Pellets',
    img: 'https://shyammetalics.com/static/media/Jamuria%20West%20Bengal.c3bb3174878a07c11c14.webp'
  },
  {
    id: 'giridih',
    name: 'Giridih',
    state: 'Jharkhand',
    desc1: 'Strategic manufacturing base tapping into rich mineral reserves.',
    desc2: 'Specializes in high-grade iron ore processing and allied heavy industries.',
    products: 'Sponge Iron, Pig Iron',
    img: 'https://shyammetalics.com/static/media/Giridih%20Jharkhand.d01caa93aebb262c4eeb.webp'
  },
  {
    id: 'pakuria',
    name: 'Pakuria',
    state: 'West Bengal',
    desc1: 'A modern facility dedicated to premium aluminium processing.',
    desc2: 'Catering to specialized packaging and high-tech automotive components.',
    products: 'Aluminium Foil, Sheets',
    img: 'https://shyammetalics.com/static/media/Pakuria%20West%20Bengal.215f8e136e7ed6df2e74.webp'
  },
  {
    id: 'indore',
    name: 'Indore',
    state: 'Madhya Pradesh',
    desc1: 'Leading central India with precision-engineered metal products.',
    desc2: 'Advanced automation lines ensure strict quality control for high-end applications.',
    products: 'Stainless Steel tubes, Pipes',
    img: 'https://shyammetalics.com/static/media/Indore%20Madhya%20Pradesh.43eae5f2dc24d3455732.webp'
  },
  {
    id: 'mangalpur',
    name: 'Mangalpur',
    state: 'West Bengal',
    desc1: 'Enhancing the supply chain with specialized intermediary processing.',
    desc2: 'Acts as a critical hub connecting raw materials to finished goods efficiently.',
    products: 'Custom Billets, Ferro Alloys',
    img: 'https://shyammetalics.com/static/media/Mangalpur%20West%20Bengal.94730a798b01f6554f8f.webp'
  },
  {
    id: 'kharagpur',
    name: 'Kharagpur',
    state: 'West Bengal',
    desc1: 'Adds production flexibility with DRI capabilities and supports "Make in India".',
    desc2: 'Strengthens readiness across railways and infrastructure sectors.',
    products: 'Railway Wagon, Sponge Iron',
    img: 'https://shyammetalics.com/static/media/Kharagpur%20West%20Bengal.2464481a0f11bb830551.webp'
  }
]
export default function AboutOverview() {
  const [activePlantId, setActivePlantId] = useState(plantDetails[6].id);
  const activePlant = plantDetails.find(p => p.id === activePlantId);

  return (
    <div className="relative pt-32 bg-surface">
      <section className="px-6 md:px-12 mb-24 max-w-[1440px] mx-auto">
        <AnimatedSection>
          <span className="font-black font-headline text-[#0145F2] tracking-[0.3em] uppercase block mb-4 text-xs font-black">Company Identity</span>
          <h1 className="text-7xl md:text-7xl font-headline font-black tracking-tighter leading-[0.85] mb-8 text-on-surface uppercase">
            FORGING A <br /><span className="text-[#0145F2] italic">LEGACY</span> IN METAL.
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl font-semibold leading-relaxed">
            Shyam Metalics is a leading integrated metals producing company based in India with a focus on long steel products and ferro alloys. We are amongst the largest producers of ferro alloys in terms of installed capacity in India.
          </p>
        </AnimatedSection>
      </section>

      <WaveCanvas height={200} flip={false} intensity={1.0} />

      <section className="py-14 px-6 md:px-12 bg-surface-container-lowest border-y border-[#0145F2]/10">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-3 gap-12">
          <div className="p-8 glass-card rounded-[40px] border border-[#0145F2]/10 bg-white">
            <h3 className="text-2xl font-black font-headline uppercase mb-4 text-[#0145F2]">Massive Capacity</h3>
            <p className="text-sm font-semibold text-on-surface-variant leading-relaxed">Operates multiple state-of-the-art manufacturing plants with an annual capacity exceeding 13 Million Tonnes.</p>
          </div>
          <div className="p-8 glass-card rounded-[40px] border border-[#0145F2]/10 bg-white">
            <h3 className="text-2xl font-black font-headline uppercase mb-4 text-[#0145F2]">Global Presence</h3>
            <p className="text-sm font-semibold text-on-surface-variant leading-relaxed">Strategic footprint across 50+ countries, delivering high-grade steel and aluminium solutions globally.</p>
          </div>
          <div className="p-8 glass-card rounded-[40px] border border-[#0145F2]/10 bg-white">
            <h3 className="text-2xl font-black font-headline uppercase mb-4 text-[#0145F2]">Industrial Innovation</h3>
            <p className="text-sm font-semibold text-on-surface-variant leading-relaxed">Pioneering in energy recovery and zero-carbon manufacturing through extensive R&D.</p>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence Typography Section */}
      <section className="py-14 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-headline uppercase leading-[1.1] tracking-tight text-slate-900">
              Building <span className="text-[#0145F2] italic relative inline-block">Tomorrow<span className="absolute left-0 w-full h-[4px] bg-[#0145F2]/20 rounded-full"></span></span><br /> With Manufacturing Excellence
            </h2>
          </AnimatedSection>
          <AnimatedSection className="space-y-6 text-lg font-medium text-slate-600 leading-relaxed border-l-4 border-[#0145F2]/20 pl-6 md:pl-10">
            <p className="text-xl text-slate-800">
              At Shyam Metalics, our manufacturing units are built for more than just production — they're built for performance, progress, and purpose.
            </p>
            <p>
              With 7 state-of-the-art plants across Odisha, West Bengal, Madhya Pradesh, and Jharkhand, we've created a strong, vertically integrated manufacturing ecosystem.
            </p>
            <p>
              Over time, we've built a wide range of products, from TMT bars and structural steel to ferro alloys and aluminium foils.
            </p>
            <p className="text-black font-semibold">
              Together, our units power infrastructure, engineering, packaging, automotive, and construction sectors in India and abroad.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Interactive Plant Profiles Section */}
      <section className="py-24 px-6 md:px-12 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto">

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {plantDetails.map((plant) => (
              <button
                key={plant.id}
                onClick={() => setActivePlantId(plant.id)}
                className={`py-3 px-6 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 border focus:outline-none ${activePlantId === plant.id
                  ? 'bg-gradient-to-r from-blue-700 to-blue-500 text-white border-transparent shadow-[0_8px_20px_rgba(249,115,22,0.3)] scale-105 z-10'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50'
                  }`}
              >
                <div className="flex flex-col items-center leading-tight">
                  <span className="mb-1 block">{plant.name},</span>
                  <span className="font-medium opacity-90">{plant.state}</span>
                </div>
              </button>
            ))}
          </div>

          <AnimatedSection className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-headline font-black text-slate-800 tracking-tight">
              Built for <span className="text-blue-700">Scale</span>. Built for <span className="text-blue-700">Precision</span>. Built for the <span className="text-blue-700">Nation</span>.
            </h3>
          </AnimatedSection>

          {/* Premium Card Display (Content Left, Image Right) */}
          <div className="bg-slate-50 border border-slate-200 rounded-[3rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] relative md:min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid md:grid-cols-12 h-full"
              >

                {/* Left Content */}
                <div className="md:col-span-5 p-10 md:p-11 flex flex-col justify-center h-full relative z-10 bg-slate-50">
                  <h4 className="text-4xl md:text-5xl font-black text-blue-700  font-headline mb-6 tracking-tight">
                    {activePlant.name}
                  </h4>

                  <div className="space-y-4 text-slate-600 font-medium text-base md:text-lg leading-relaxed mb-8 border-l-4 border-slate-200 pl-6">
                    <p>{activePlant.desc1}</p>
                    <p>{activePlant.desc2}</p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-200">
                    <span className="block text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">Key Products</span>
                    <span className="inline-block px-5 py-3 rounded-xl bg-blue-100/50 border border-blue-300 text-blue-600 font-bold tracking-wide">
                      {activePlant.products}
                    </span>
                  </div>
                </div>

                {/* Right Image */}
                <div className="md:col-span-7 relative h-[300px] md:h-auto overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-transparent z-10 w-24 md:w-32" />
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={activePlant.img}
                    alt={activePlant.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/10 mix-blend-overlay"></div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Plants Apart Section */}
      <section className="px-6 md:px-12 mb-24 max-w-[1440px] mx-auto">
        <div className="relative bg-slate-100 rounded-[3rem] p-10 md:p-20 overflow-hidden border border-slate-200">

          {/* Wireframe Factory Background */}
          <div className="absolute bottom-0 left-0 w-full opacity-20 pointer-events-none">
            <svg viewBox="0 0 1200 250" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-blue-700">
              {/* Baseline */}
              <path stroke="currentColor" strokeWidth="1" strokeLinecap="round" d="M0 220H1200 M0 226H1200" />

              {/* RIGHT SIDE: Warehouse & Lampposts */}
              <path stroke="currentColor" strokeWidth="1" d="M1020 220V150 M1020 150H1030 M1080 220V160 M1080 160H1090 M1140 220V170 M1140 170H1150" />
              <path stroke="currentColor" strokeWidth="1.2" d="M880 220V170L940 150L1000 170V220" />
              <path stroke="currentColor" strokeWidth="1" d="M890 220V175L940 158L990 175V220 M940 150V220 M915 220V180 M965 220V180" />
              <path stroke="currentColor" strokeWidth="1.5" d="M870 175L940 145L1010 175" />
              <rect x="850" y="190" width="30" height="30" stroke="currentColor" strokeWidth="1" />
              <path stroke="currentColor" strokeWidth="1" d="M850 195H880 M850 205H880" />

              {/* MIDDLE: Scaffolding and Complex structures */}
              <path stroke="currentColor" strokeWidth="1" d="M450 220V100H550V220 M470 220V100 M490 220V100 M510 220V100 M530 220V100" />
              <path stroke="currentColor" strokeWidth="1" d="M450 120H550 M450 140H550 M450 160H550 M450 180H550 M450 200H550" />
              <path stroke="currentColor" strokeWidth="0.5" d="M450 100L470 120 M470 100L450 120 M470 100L490 120 M490 100L470 120 M490 100L510 120 M510 100L490 120 M510 100L530 120 M530 100L510 120 M530 100L550 120 M550 100L530 120" />
              <path stroke="currentColor" strokeWidth="0.5" d="M450 120L470 140 M470 120L450 140 M470 120L490 140 M490 120L470 140 M490 120L510 140 M510 120L490 140 M510 120L530 140 M530 120L510 140 M530 120L550 140 M550 120L530 140" />

              {/* Chimney / Tall flare stack */}
              <path stroke="currentColor" strokeWidth="1.5" d="M570 220V50H590V220 M570 50L580 40L590 50" />
              <path stroke="currentColor" strokeWidth="1" d="M570 70H590 M570 90H590 M570 110H590 M570 130H590 M570 150H590 M570 170H590 M570 190H590 M570 210H590" />
              <path stroke="currentColor" strokeWidth="1.5" d="M565 110H595 M565 150H595" />

              {/* Left middle complex */}
              <rect x="350" y="140" width="80" height="80" stroke="currentColor" strokeWidth="1.2" />
              <path stroke="currentColor" strokeWidth="1" d="M360 140V220 M380 140V220 M400 140V220 M420 140V220" />
              <path stroke="currentColor" strokeWidth="2" d="M310 180L430 110V100H550" />
              <path stroke="currentColor" strokeWidth="2" d="M310 185L435 115" />

              {/* Large silo tank */}
              <path stroke="currentColor" strokeWidth="1.2" d="M280 220V80 C280 60, 340 60, 340 80 V220" />
              <path stroke="currentColor" strokeWidth="1" d="M280 100C280 110, 340 110, 340 100 M280 140C280 150, 340 150, 340 140 M280 180C280 190, 340 190, 340 180" />

              {/* Interconnecting pipes overhead */}
              <path stroke="currentColor" strokeWidth="1.5" d="M200 150V130H280 M340 120H450 M590 180H680 M640 180V120H720" />

              {/* Scaffolding on the right middle */}
              <path stroke="currentColor" strokeWidth="1" d="M680 220V120H720V220 M690 220V120 M700 220V120 M710 220V120" />
              <path stroke="currentColor" strokeWidth="1" d="M680 140H720 M680 160H720 M680 180H720 M680 200H720" />

              {/* Additional pipes and tanks */}
              <rect x="740" y="160" width="60" height="60" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="770" cy="190" r="15" stroke="currentColor" strokeWidth="1.2" />
              <path stroke="currentColor" strokeWidth="2" d="M800 200H850V220 M800 180H830V220" />

              {/* LEFT SIDE: Factory Buildings */}
              <rect x="150" y="140" width="100" height="80" stroke="currentColor" strokeWidth="1.5" />
              <rect x="180" y="110" width="70" height="30" stroke="currentColor" strokeWidth="1.5" />
              <rect x="50" y="180" width="100" height="40" stroke="currentColor" strokeWidth="1.5" />
              <path stroke="currentColor" strokeWidth="1" d="M50 190H150 M50 200H150 M50 210H150" />
              <path stroke="currentColor" strokeWidth="1" d="M150 160H250 M150 180H250 M150 200H250" />
              {/* Small chimneys on left factory */}
              <path stroke="currentColor" strokeWidth="1.5" d="M60 180V150 M70 180V150 M80 180V160 M200 110V80 M220 110V80" />
            </svg>
          </div>

          <div className="relative z-10">
            <AnimatedSection className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 tracking-tight">
                What Sets Our <span className="text-blue-700">Plants Apart</span>
              </h2>
            </AnimatedSection>

            <div className="flex flex-col items-center gap-6">
              {/* Top Row (3 items) */}
              <div className="flex flex-wrap justify-center gap-6 w-full">
                {[
                  { icon: 'factory', title: '7 Advanced\nManufacturing Units', desc: 'Strategically located across key industrial zones in India.' },
                  { icon: 'science', title: 'In-house R&D and\nTesting', desc: 'NABL-accredited labs for product innovation and quality assurance.' },
                  { icon: 'language', title: 'Global Export\nFootprint', desc: 'Serving 30+ countries with stainless steel, aluminium, and ferro alloys.' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(29, 78, 216, 0.15)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex-1 min-w-[300px] max-w-[380px] bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex gap-5 items-start cursor-default"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-blue-700 text-2xl drop-shadow-sm">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 text-[17px] leading-snug mb-2 whitespace-pre-line">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 font-medium text-[13px] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Row (2 items) */}
              <div className="flex flex-wrap justify-center gap-6 w-full">
                {[
                  { icon: 'domain', title: 'Diversified Product\nRange', desc: 'Supporting sectors like construction, packaging, mobility, and energy.' },
                  { icon: 'link', title: 'Vertically Integrated\nOperations', desc: 'End-to-end control from raw materials to finished goods.' },
                ].map((item, index) => (
                  <motion.div
                    key={index + 3}
                    whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(29, 78, 216, 0.15)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex-1 min-w-[300px] max-w-[380px] bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex gap-5 items-start cursor-default"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-blue-700 text-2xl drop-shadow-sm">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 text-[17px] leading-snug mb-2 whitespace-pre-line">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 font-medium text-[13px] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Unified in Growth Section */}
      <section className="px-6 md:px-12 mb-14 max-w-[1440px] mx-auto">
        <div className="relative py-24 md:py-28 bg-white overflow-hidden flex items-center justify-center rounded-[2.5rem] border border-slate-200 shadow-sm">
          {/* Fully Blurred Background */}
          <div className="absolute inset-0 w-full h-full pointer-events-none bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=80"
              alt="Abstract Industrial Background"
              className="w-full h-full object-cover blur-3xl scale-125 saturate-150 opacity-60 mix-blend-screen"
            />
            {/* Overlays to ensure text readability while letting colors bleed through smoothly */}
            <div className="absolute inset-0 bg-white/70 backdrop-blur-xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
          </div>

          <div className="relative z-10 px-6">
            <AnimatedSection className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black font-headline uppercase text-slate-900 tracking-tight mb-5">
                Unified in <span className="text-[#0145F2] italic drop-shadow-sm">Growth</span>
              </h2>
              <p className="text-base md:text-lg text-slate-700 font-medium max-w-2xl mx-auto leading-relaxed">
                Each unit plays a distinct role—together forming a connected, efficient network built for speed, consistency, and scale.
              </p>
            </AnimatedSection>

            {/* Simple Buttons Grid */}
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {['Speed', 'Consistency', 'Scale', 'Quality', 'Reliability'].map((item, index) => {
                const icons = {
                  Speed: 'bolt',
                  Consistency: 'sync',
                  Scale: 'expand',
                  Quality: 'workspace_premium',
                  Reliability: 'shield_locked'
                }
                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3, boxShadow: '0 10px 25px -5px rgba(1, 69, 242, 0.15)' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25, delay: index * 0.05 }}
                    className="bg-white/80 backdrop-blur-md border border-white/60 px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[#0145F2] text-[18px]">
                      {icons[item]}
                    </span>
                    <span className="font-headline font-bold text-slate-900 uppercase tracking-wide text-[13px]">
                      {item}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>


      <WaveCanvas height={220} flip={false} intensity={1.5} />
    </div>
  )
}
