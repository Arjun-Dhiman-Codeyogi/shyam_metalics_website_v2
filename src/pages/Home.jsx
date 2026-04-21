import { useState, useEffect, useRef } from 'react'
import Matter from 'matter-js'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem, FloatingElement } from '../components/AnimatedSection'
import WaveCanvas from '../components/WaveCanvas'
import StatCard from '../components/StatCard'
import BackgroundPaths from '../components/BackgroundPaths'

const journeyEvents = [
  { year: '1991', title: 'The Beginning of a Legacy', desc: 'Founded in West Bengal with a singular vision — to forge India\'s industrial future.' },
  { year: '2002', title: 'The First Spark', desc: 'Commenced sponge iron production, marking our entry into integrated steel manufacturing.' },
  { year: '2013', title: 'Building the Foundation', desc: 'Expanded capacity with new DRI kilns, cementing our position in the iron value chain.' },
  { year: '2014', title: 'Integrating Strength', desc: 'Established captive power generation units, achieving full energy independence.' },
  { year: '2015', title: 'Infrastructure in Motion', desc: 'Direct railway sidings commissioned, reducing logistics latency by 30%.' },
  { year: '2019', title: 'Strengthening the Core', desc: 'Achieved 5 MTPA integrated steel capacity — a landmark milestone.' },
  { year: '2021', title: 'Emerging Stronger', desc: 'Listed on BSE & NSE, raising ₹909 crore through a landmark IPO.' },
  { year: '2022', title: 'Diversifying the Future', desc: 'Entered aluminium foil and stainless steel segments, broadening our portfolio.' },
  { year: '2024', title: 'Leading with Purpose', desc: 'Targeting 13 MTPA capacity with green steel and sustainability at the core.' },
  { year: '2025', title: 'Green Metal Era', desc: 'Pioneering carbon-neutral metallurgical innovations for a sustainable industrial future.' },
]

const businessVerticals = [
  { id: 'iss', label: 'Integrated Steel Solutions', icon: 'precision_manufacturing', desc: 'End-to-end industrial steel capabilities...', image: '/vertical_steel.jpg' },
  { id: 'is', label: 'Iron and Steel', icon: 'construction', desc: 'High-grade building blocks...', image: '/vertical_iron.jpg' },
  { id: 'al', label: 'Aluminium', icon: 'layers', desc: 'Advanced lightweight solutions...', image: '/vertical_alum.jpg' },
  { id: 'eo', label: 'Energy and Others', icon: 'bolt', desc: 'Sustainable power generation...', image: '/vertical_energy.jpg' },
]

const steelSolutions = [
  { name: 'Ferro Alloys', icon: 'diamond' }, { name: 'Pellet', icon: 'grain' }, { name: 'Sponge iron', icon: 'texture' }, { name: 'Pig iron', icon: 'foundation' }, { name: 'Billets', icon: 'view_in_ar' }, { name: 'Crash Barrier', icon: 'security' }, { name: 'TMT Bar', icon: 'reorder' }, { name: 'Coil TMT', icon: 'toll' }, { name: 'Structural steel', icon: 'architecture' }, { name: 'Wire Rod', icon: 'polyline' }, { name: 'Hot Rolled (HR) Coils', icon: 'panorama_fish_eye' }, { name: 'Stainless steel Billets', icon: 'rectangle' }, { name: 'Stainless Steel Rebar', icon: 'view_week' }, { name: 'Stainless steel Wire', icon: 'line_style' }, { name: 'Stainless steel welding wire', icon: 'hardware' }, { name: 'Stainless steel Bright Bar', icon: 'maximize' }, { name: 'Stainless steel Hot Rolled Bar', icon: 'horizontal_rule' }, { name: 'Roofing Sheets', icon: 'roofing' }, { name: 'PPGL Coils & Sheets', icon: 'layers_clear' }, { name: 'Galvalume (GL) Sheets', icon: 'aspect_ratio' }, { name: 'CRFH Steel', icon: 'calendar_view_day' }, { name: 'CRCA Steel', icon: 'splitscreen' },
]

const plantData = [
  { id: 'ind', name: 'INDORE PLANT', state: 'Madhya Pradesh', icon: 'factory', x: 28, y: 50 },
  { id: 'khp', name: 'KHARAGPUR PLANT', state: 'West Bengal', icon: 'factory', x: 57, y: 52 },
  { id: 'sam', name: 'SAMBALPUR PLANT', state: 'Odisha', icon: 'factory', x: 49, y: 54 },
  { id: 'pak', name: 'PAKURIA PLANT', state: 'West Bengal', icon: 'factory', x: 58, y: 42 },
  { id: 'man', name: 'MANGALPUR PLANT', state: 'West Bengal', icon: 'factory', x: 58, y: 48 },
  { id: 'gir', name: 'GIRIDIH PLANT', state: 'Jharkhand', icon: 'factory', x: 53, y: 46 },
  { id: 'jam', name: 'JAMURIA PLANT', state: 'West Bengal', icon: 'factory', x: 56, y: 46 },
]

// Export countries — visually aligned coordinates tailored for the exact iStock map image
const worldExportCountries = [
  { name: 'USA', x: 22, y: 38 },
  { name: 'Spain', x: 47, y: 36 },
  { name: 'Italy', x: 51, y: 34 },
  { name: 'Cyprus', x: 55, y: 38 },
  { name: 'Germany', x: 51, y: 27 },
  { name: 'Switzerland', x: 50, y: 30 },
  { name: 'London', x: 48, y: 25 },
  { name: 'UAE', x: 62, y: 50 },
  { name: 'South Africa', x: 54, y: 80 },
  { name: 'Czech Republic', x: 52, y: 27 },
  { name: 'Bangladesh', x: 74, y: 50 },
  { name: 'Singapore', x: 79, y: 70 },
  { name: 'Thailand', x: 77, y: 55 },
  { name: 'Hong Kong', x: 82, y: 50 },
  { name: 'Indonesia', x: 82, y: 75 },
  { name: 'Slovakia', x: 53, y: 28 },
  { name: 'South Korea', x: 86, y: 40 },
  { name: 'Dubai', x: 62.5, y: 50.5 },
  { name: 'Austria', x: 52, y: 29 },
  { name: 'Poland', x: 53, y: 24 },
  { name: 'Sweden', x: 51, y: 16 },
  { name: 'Bhutan', x: 75, y: 47 },
  { name: 'China', x: 79, y: 40 },
  { name: 'Nepal', x: 73, y: 47 },
  { name: 'Taiwan', x: 84, y: 50 },
  { name: 'Vietnam', x: 79, y: 55 },
  { name: 'Japan', x: 90, y: 38 },
  { name: 'Turkey', x: 57, y: 36 },
]

function IndiaMap({ selectedId, hoveredId }) {
  return (
    <div className="relative w-full aspect-[4/5] bg-[#d0d0d0] rounded-3xl overflow-hidden border border-slate-300 shadow-2xl group">
      {/* 3D Extruded India Map Image */}
      <motion.img
        src="https://thumbs.dreamstime.com/b/3d-india-white-map-grey-24195924.jpg"
        alt="India Map"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />

      {/* Interactive Pins overlay — positioned to match India's geography on the image */}
      {plantData.map((p) => {
        const isActive = selectedId === p.id || hoveredId === p.id;
        return (
          <motion.div
            key={p.id}
            className="absolute z-20"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            animate={{ scale: isActive ? 1.4 : 1, zIndex: isActive ? 30 : 20 }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <AnimatePresence>
                {isActive && (
                  <>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 3, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 bg-blue-600/20 rounded-full blur-xl"
                    />
                    <motion.div
                      className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white text-slate-900 border border-slate-200 px-4 py-2 rounded-xl shadow-2xl z-50 pointer-events-none"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-[8px] font-black uppercase tracking-widest text-blue-600 mb-0.5">{p.state}</span>
                        <span className="text-[10px] font-black uppercase whitespace-nowrap">{p.name.replace(' PLANT', '')}</span>
                      </div>
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r border-b border-slate-200" />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
              {/* Pulse ring */}
              {!isActive && (
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-blue-500 rounded-full"
                />
              )}
              <div className={`w-3.5 h-3.5 rounded-full border-2 shadow-xl transition-all duration-300 flex items-center justify-center
                ${isActive ? 'bg-blue-600 border-white scale-125' : 'bg-white border-blue-600/40'}`}>
                <div className={`w-1 h-1 rounded-full ${isActive ? 'bg-white animate-pulse' : 'bg-blue-600'}`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  )
}


function WorldMap() {
  const [selectedCountry, setSelectedCountry] = useState(null)

  return (
    <div className="w-full">
      {/* Map Container */}
      <div className="relative w-full aspect-video bg-[#2c2c2c] rounded-3xl overflow-hidden border border-slate-600 shadow-2xl">
        {/* World Map Image requested by user */}
        <motion.img
          src="/world_map_new.jpg"
          alt="World Map"
          className="absolute inset-0 w-full h-full object-cover object-top"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        {/* Interactive Country Pins */}
        {worldExportCountries.map((c, i) => {
          const isActive = selectedCountry === c.name
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
              className="absolute"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2">
                {isActive && (
                  <motion.div animate={{ scale: [1, 5], opacity: [0.5, 0] }} transition={{ duration: 1.2, repeat: Infinity }}
                    className="absolute inset-0 bg-blue-400/30 rounded-full blur-lg" />
                )}
                <div className={`relative z-10 rounded-full border-2 shadow-lg transition-all duration-300 flex items-center justify-center
                  ${isActive ? 'w-5 h-5 bg-blue-500 border-white' : 'w-2.5 h-2.5 bg-white/90 border-blue-400/80'}`}>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                </div>
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.1 }}
                  className="absolute inset-0 rounded-full bg-slate-300"
                />
                <AnimatePresence>
                  {isActive && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 shadow-2xl border border-slate-200 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest whitespace-nowrap z-50 pointer-events-none">
                      {c.name}
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r border-b border-slate-200" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Country Buttons Strip */}
      <div className="mt-5 flex flex-wrap gap-2 justify-center">
        {worldExportCountries.map((c, i) => (
          <motion.button
            key={i}
            onClick={() => setSelectedCountry(selectedCountry === c.name ? null : c.name)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ scale: 1.05 }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all duration-200
              ${selectedCountry === c.name
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/30'
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-500 hover:text-blue-600 shadow-sm'}`}
          >
            {c.name}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

const testimonialsData = [
  { id: 1, name: 'Ravi Bagaria', rating: 4, text: "Others have already said plenty about their quality of their TMT bars and steel products. One thing that I believe should be talked more about Shyam Metallics in their CSR initiatives. They are truly making a difference in the society along with their industrial growth." },
  { id: 2, name: 'Saurav Agarwal', rating: 4, text: "I was looking for best quality TMT bars, and having heard a lot about Shyam Metalics, so I finally decided to contact them. Comparing the TMT bar price in West Bengal, they are affordable yet premium." },
  { id: 3, name: 'Biplap Kar', rating: 4, text: "We have been working with Shyam Metalics since 2004. We have worked with them on many projects throughout the years. They do an excellent job from start to finish." },
  { id: 4, name: 'Priya Sharma', rating: 5, text: "Shyam Metalics has been our trusted partner for over 5 years. Their commitment to quality and timely delivery has never disappointed us." },
]

const integratedSolutionsData = {
  'Iron and Steel': [
    { name: 'Ferro Alloys', img: 'https://cdn-icons-png.flaticon.com/128/15467/15467332.png', link: '/ferro-alloys' },
    { name: 'Pellet', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'Sponge iron', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/carbon-steel' },
    { name: 'Pig iron', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/carbon-steel' },
    { name: 'Billets', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/carbon-steel' },
    { name: 'Crash Barrier', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/carbon-steel' },
    { name: 'TMT Bar', img: 'https://cdn-icons-png.flaticon.com/128/15467/15467332.png', link: '/seltiger' },
    { name: 'Coil TMT', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/seltiger' },
    { name: 'Structural steel', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/carbon-steel' },
    { name: 'Wire Rod', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/seltiger' },
    { name: 'Hot Rolled (HR) Coils', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'Stainless steel Billets', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Stainless Steel Rebar', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Stainless steel Wire', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Stainless steel welding wire', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Stainless steel Bright Bar', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Stainless steel Hot Rolled Bar', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/stainless-steel' },
    { name: 'Roofing Sheets', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'PPGL Coils & Sheets', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'Galvalume Sheets', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'CRFH Steel', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
    { name: 'CRCA Steel', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/flat-products' },
  ],
  'Aluminium': [
    { name: 'Bare Aluminium Foil', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/bare-aluminium' },
    { name: 'Sel-Tiger-Foil', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/kitchen-foil' },
    { name: 'Battery Foil', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/battery-foil' },
    { name: 'Fin stock', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/fin-stock' },
  ],
  'Energy and Others': [
    { name: 'Captive & Renewable power', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/captive-power' },
    { name: 'Railway Wagon', img: 'https://tiimg.tistatic.com/fp/1/001/498/structural-steel-tmt-angle-channel-girder-464.jpg', link: '/railway-wagons' },
  ]
};

const visionMissionData = [
  {
    title: 'Vision',
    icon: 'visibility',
    text: "We aspire to be the global benchmark in the metal industry by engineering high-performance solutions through value creation and process innovation. Our vision is to transform Shyam Metalics into a next-generation steel leader by pioneering advanced alloys and empowering Bharat's growth with clean, smart, globally competitive 'Made in India' steel."
  },
  {
    title: 'Mission',
    icon: 'track_changes',
    text: "Consistent with our vision, we strive to engineer stronger metal solutions through integrated operations, cost-efficiency, and responsible business practices. Our mission is to empower industries and drive sustainable growth by optimizing both natural and human resources, thereby strengthening India's industrial base."
  },
  {
    title: 'Values',
    icon: 'favorite',
    text: "We value integrity, innovation, and inclusivity in every facet of our operations. Our values guide us to uphold the highest standards of ethics, responsibility, and performance as we grow together with all our stakeholders and contribute meaningfully to society."
  }
];

const introCarouselImages = [
  'https://images.jdmagicbox.com/v2/comp/sambalpur/a2/9999px663.x663.140602080700.f3a2/catalogue/shyam-metalics-and-energy-limited-sambalpur-ho-sambalpur-cement-manufacturers-xnyiuwwdl7.jpg',
  'https://etimg.etb2bimg.com/photo/121271637.cms',
  'https://bsmedia.business-standard.com/_media/bs/img/article/2024-05/28/full/1716915195-6515.jpg',
  'https://images.moneycontrol.com/static-mcnews/2022/03/shyam-metalics-and-energy.jpg?impolicy=website&width=1600&height=900https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80',
];

const featureCards = [
  { icon: 'factory', text: 'Leading Sponge Iron & Pellet Producers' },
  { icon: 'tenancy', text: 'Integrated Steel Powerhouse' },
  { icon: 'precision_manufacturing', text: 'Leading Ferro Alloys Producer' },
  { icon: 'view_in_ar', text: 'Major Aluminium Foil Exporter' },
  { icon: 'public', text: 'Future-Ready & Globally Aligned' },
  { icon: 'verified_user', text: 'Driven by Sustainability & Governance' },
];

const journeyData = [
  { year: '1991', title: 'Beginning of a Legacy', desc: 'Marking our first footprint in the industry.', img: 'https://shyammetalics.com/static/media/Picture%201,%201991-min.3a89151928df6ca89d9e.webp' },
  { year: '2002', title: 'The First Spark', desc: 'Commenced operations at our first manufacturing unit.', img: 'https://shyammetalics.com/static/media/Picture%202%202001%20(Mangalpur%20Plant)-min.f0afd96f809e88886fbb.webp' },
  { year: '2013', title: 'Building Foundation', desc: 'Significant expansion of manufacturing capacities.', img: 'https://shyammetalics.com/static/media/Picture%203%202013%20(Sambalpur)-min.e29871799f80cb7e709e.webp' },
  { year: '2014', title: 'Integrating Strength', desc: 'Strategic acquisition of forward and backward ops.', img: 'https://shyammetalics.com/static/media/Picture%205%202014%20(Ferro)-min.8cd0a552dc096463d557.webp' },
  { year: '2015', title: 'Infrastructure in Motion', desc: 'Inauguration of the Sambalpur Plant.', img: 'https://shyammetalics.com/static/media/Picture%206,%20%202015%20(Sambalpur%20Plant)-min.b64ceadf9ad0d9034b2d.webp' },
  { year: '2019', title: 'Strengthening the Core', desc: 'Entry into specialized steel products.', img: 'https://shyammetalics.com/static/media/Picture%208,%202019%20(TMT%20Bar)-min.802d4523542b8c516bb9.webp' },
  { year: '2021', title: 'Emerging Stronger', desc: 'Successful public listing and robust financial growth.', img: 'https://shyammetalics.com/static/media/Picture%209,%20%202021%20Wire%20Rod%202-min.8bce4c4a6002b6b3a51e.webp' },
  { year: '2022', title: 'Diversifying Future', desc: 'Expansion into Aluminium and downstream products.', img: 'https://shyammetalics.com/static/media/Picture%207,%202022%20(Pakuria%20Plant)-min.dffa4630c6aa59fcabbb.webp' },
  { year: '2024', title: 'Leading with Purpose', desc: 'Pioneer in sustainable manufactur & ESG-led growth.', img: 'https://shyammetalics.com/static/media/Picture%2010,%20%20CRM%202024-min.5278a31c09817f10bd44.webp' },
  { year: '2025', title: 'Next-Gen Transformation', desc: 'Scaling operations with Industry 4.0 automation.', img: 'https://shyammetalics.com/static/media/Picture%2010,%20%20CRM%202024-min.5278a31c09817f10bd44.webp' },
];

const businessVerticalsData = [
  {
    title: 'Iron and Steel',
    desc: 'At the heart of our operations is a fully integrated iron and steel value chain, covering the production of TMT bars, structural steel, wire rods, billets, and sponge iron. We are also among the largest producers of Ferro alloys in India, supplying high-grade iron and steel materials and driving innovation in advanced metallurgy.',
    img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Aluminium',
    desc: 'Our aluminium business is driven by precision engineering, advanced automation, and adherence to stringent global standards. Backed with cutting-edge manufacturing facilities, we produce a broader range of premium-quality aluminium foils tailored for sectors such as pharmaceuticals, energy storage, and FMCG, meeting the global benchmarks for performance.',
    img: 'https://images.unsplash.com/photo-1590483736622-39da0a14945d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Energy and Others',
    desc: 'Our integrated energy and allied businesses form the backbone of our operations, as nearly 83% of our total power requirement is met in-house through advanced captive power plants. In addition to energy, we are actively expanding into high-impact infrastructure segments, including railway wagon manufacturing, crash barriers, and other downstream innovations.',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800'
  }
];

const partners = [
  { name: 'GPT Solutions', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/BHEL_logo.svg' },
  { name: 'Engineers India Ltd', img: 'https://shapoorji.in/wp-content/uploads/2017/09/SP.png' },
  { name: 'Shapoorji Pallonji', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVdBfxyalgPuoTW1-CBvM5B9AEGtRAoETEkGY7ebfOlp_3foy3jd1RVZUyrE7Z_bO13Wxa-MBFhlGSidul1w&s&ec=121630492' },
  { name: 'BHEL', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo2-rWWybwM-k7971ZKsagju40I4ZLnCIXIC1raRaYGZMCVdRep-J5hlkXsexJG51vSts3mWCY-TZSrf8Icw&s&ec=121630492' },
  { name: 'GAIL India', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiUlVIchYsdUYOm-gMmpv0dQEJ0rpkDrJh2pwebp_bx4VRTy9t6m4r8jzVZNyH9fed-uc5eg2F4m6bAAc6_Q&s&ec=121630492' },
  { name: 'GPT Solutions', img: 'https://engineersindia.com/storage/2019/01/eil_eng_logo_1.jpg' },
  { name: 'Engineers India Ltd', img: 'https://media.licdn.com/dms/image/v2/C510BAQE1tg4iTEDtyw/company-logo_200_200/company-logo_200_200/0/1630575207162/gpt_infraprojects_limited_logo?e=2147483647&v=beta&t=zDGWVItebgAzgKQSEeUGmk32uv2iBsfpu832vBVQz_E' },
  { name: 'Shapoorji Pallonji', img: 'https://cdn.brandfetch.io/domain/nhai.gov.in/fallback/lettermark/theme/dark/h/400/w/400/icon?c=1bfwsmEH20zzEfSNTed' },
  { name: 'BHEL', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0ziKWyXybt2L4v5zGovDgDynREsdG2o9seunioMuET1TbKXREMrJc7x4Tfxvu6_TOmVl4LTGDt4e8BEhiKg&s&ec=121630492' },
  { name: 'GAIL India', img: 'https://shapoorji.in/wp-content/uploads/2017/09/SP.png' },
  { name: 'GPT Solutions', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/BHEL_logo.svg' },
  { name: 'Engineers India Ltd', img: 'https://media.licdn.com/dms/image/v2/C510BAQE1tg4iTEDtyw/company-logo_200_200/company-logo_200_200/0/1630575207162/gpt_infraprojects_limited_logo?e=2147483647&v=beta&t=zDGWVItebgAzgKQSEeUGmk32uv2iBsfpu832vBVQz_E' },
]

function ModernTimelineItem({ event, index, isAlternate }) {
  const isOrange = index % 2 !== 0
  const color = isOrange ? '#FF5722' : '#0145F2'
  return (
    <div className="flex-shrink-0 w-[450px] relative px-4 select-none group">
      <div className={`absolute left-1/2 -translate-x-1/2 w-80 ${isAlternate ? 'bottom-[60px]' : 'top-[60px]'}`}>
        <div className={`flex gap-6 items-center ${isAlternate ? 'flex-col-reverse' : 'flex-col'}`}>
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-[12px] flex items-center justify-center bg-white shadow-2xl transition-all duration-700 group-hover:scale-110" style={{ borderColor: color, borderRightColor: 'transparent', borderBottomColor: 'transparent', transform: 'rotate(45deg)' }}>
              <div className="font-black text-3xl font-headline text-on-surface transform -rotate-45">{event.year}</div>
            </div>
          </div>
          <div className="text-center space-y-2 mt-6">
            <h4 className="font-black text-sm uppercase text-[black]">{event.title}</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-[240px] mx-auto font-medium">{event.desc}</p>
          </div>
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="w-12 h-12 rounded-full border-4 bg-white flex items-center justify-center shadow-lg" style={{ borderColor: color }}><div className="w-6 h-6 rounded-full" style={{ backgroundColor: color }} /></div>
      </div>
    </div>
  )
}

function VisionMissionSection() {
  return (
    <section className="pt-24 pb-12 relative  bg-[#EDF1F5] overflow-hidden group/essence">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 pointer-events-none" />
      <div className="absolute top-1/2 -right-1/4 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6  md:px-12 relative z-10">
        <div className="grid grid-cols-1  md:grid-cols-3 gap-8 lg:gap-12">
          {visionMissionData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="relative group h-full"
            >
              <div className="h-full bg-white p-12 rounded-[3.5rem] border-2 hover:border-blue-600  border border-slate-100 shadow-[0_20px_50px_rgba(15,23,42,0.03)] flex flex-col items-center text-center transition-all duration-700 hover:shadow-[0_45px_100px_rgba(37,99,235,0.12)] hover:-translate-y-4 group-hover:border-blue-600/20 relative z-10 overflow-hidden">

                {/* Visual Accent Number */}
                <span className="absolute -bottom-8 -right-4 text-[12rem] font-black text-slate-50 leading-none pointer-events-none select-none group-hover:text-blue-50 transition-colors duration-700">
                  {idx + 1}
                </span>

                {/* Industrial Icon Head
                <div className="relative mb-12">
                  <div className="w-24 h-24 rounded-3xl bg-slate-900 flex items-center justify-center text-white transition-all duration-700 group-hover:bg-blue-600 group-hover:rotate-[4deg] group-hover:scale-110 shadow-2xl">
                    <span className="material-symbols-outlined text-5xl !leading-none">{item.icon}</span>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.4, 0.1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -inset-2 bg-blue-600/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div> */}

                {/* Structured Typography */}
                <div className="mb-10 w-full">
                  <h3 className="text-3xl font-black font-headline uppercase tracking-tighter text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex justify-center gap-1.5 mt-2">
                    <div className="w-10 h-1 bg-blue-600 rounded-full group-hover:w-16 transition-all duration-500" />
                    <div className="w-2 h-1 bg-slate-900 rounded-full group-hover:bg-blue-600" />
                  </div>
                </div>

                {/* Text Context */}
                <p className="text-slate-500 font-medium text-base leading-relaxed mb-8 flex-grow">
                  {item.text}
                </p>

                {/* Signature Tagline Reveal */}
                <div className="mt-auto pt-1 border-t border-slate-50 w-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600/70">
                    Industrial Excellence
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IntroOverviewSection() {
  const [currentIdx, setCurrentIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % introCarouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 bg-[#EDF1F5] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Top Content Row */}
        <div className="flex flex-col lg:flex-row gap-16 mb-20 items-center">
          <div className="lg:w-1/2 space-y-8">
            <AnimatedSection>
              <h1 className="text-4xl md:text-5xl font-black font-headline uppercase tracking-tighter text-slate-900 leading-[1.1]">
                <span className="text-blue-600">Shyam Metalics</span>: India's Leading Integrated Metal Conglomerate
              </h1>
            </AnimatedSection>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6 text-slate-500 font-light leading-relaxed"
            >
              <p>
                Shyam Metalics is one of India's fastest-growing and most trusted integrated metal producers, with a diversified portfolio spanning carbon steel, stainless steel, ferro alloys, aluminium foil, and long steel products.
              </p>
              <p>
                As a diversified metal conglomerate, Shyam Metalics operates with a fully integrated ore-to-metal manufacturing model, supported by 83% captive power generation and state-of-the-art facilities.
              </p>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full h-[400px] md:h-[500px] relative rounded-[40px] overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIdx}
                src={introCarouselImages[currentIdx]}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 to-transparent" />
          </div>
        </div>

        {/* Feature Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featureCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, borderColor: '#2563eb' }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center gap-4 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined text-2xl">{card.icon}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-tight text-slate-900 leading-snug">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShyamJourneySection() {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);

  // Infinity loop data setup for seamless scrolling
  const displayData = [...journeyData, ...journeyData, ...journeyData];

  return (
    <section className="py-8 bg-[#EDF1F5] relative overflow-hidden select-none group/journey">
      {/* Animated Flowing Paths Background */}
      <BackgroundPaths />

      {/* Dynamic Ambient Backgrounds */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-blue-600/5 via-transparent to-blue-600/5 -translate-y-1/2 pointer-events-none blur-3xl opacity-50" />
      <div className="absolute top-0 left-0 w-full h-full industrial-mesh opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center mb-24">
        <AnimatedSection>
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse mr-2"></span>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Our Evolutionary Path</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black font-headline uppercase tracking-tighter text-slate-900 leading-none">
            THE SHYAM <span className="text-blue-600">JOURNEY</span>
          </h2>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-[2px] w-12 bg-blue-600/20" />
            <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-[12px] opacity-70">
              1991 — 2025
            </p>
            <div className="h-[2px] w-12 bg-blue-600/20" />
          </div>
        </AnimatedSection>
      </div>

      {/* Narrative Snake Wave */}
      <div
        className="relative h-[300px] flex items-center cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          animate={{ x: isPaused ? undefined : ["0%", "-33.333%"] }}
          transition={{
            duration: 30, // Faster speed
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop"
          }}
          className="flex whitespace-nowrap items-center pt-5"
        >
          {displayData.map((item, idx) => {
            const amplitude = 40; // Subtle amplitude to keep circles near center
            const frequency = 0.5;
            const yOffset = Math.sin(idx * frequency) * amplitude;

            // Connection logic for the next point
            const nextYOffset = Math.sin((idx + 1) * frequency) * amplitude;
            const angle = Math.atan2(nextYOffset - yOffset, 200) * (180 / Math.PI);

            return (
              <div
                key={idx}
                className="relative w-[200px] h-full flex items-center justify-center group"
                style={{ transform: `translateY(${yOffset}px)` }}
              >
                {/* Wavy Connection Segment */}
                <div
                  className="absolute top-1/2 left-1/2 w-[210px] h-[3px] bg-gradient-to-r from-blue-600 to-white/50 -z-10 origin-left opacity-30 group-hover:opacity-100 group-hover:h-[5px] transition-all duration-700 blur-[0.5px]"
                  style={{ transform: `rotate(${angle}deg)` }}
                />

                {/* Vertical Connector Line */}
                <div className="absolute w-[1px] h-20 bg-gradient-to-b from-blue-600/40 to-transparent top-1/2 left-1/2 -z-20 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Milestone Node */}
                <motion.div
                  className="relative z-10 flex flex-col items-center cursor-pointer"
                  onClick={() => setSelectedYear(item)}
                >
                  <div className="relative w-28 h-28 rounded-full bg-white p-1 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100 group-hover:border-blue-600 group-hover:shadow-[0_25px_60px_-10px_rgba(37,99,235,0.3)] transition-all duration-700">
                    <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-900 transition-colors duration-500">
                      <span className="font-black text-slate-900 text-lg z-10 group-hover:text-blue-500 transition-colors uppercase tracking-widest">{item.year}</span>
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-blue-400 opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                    </div>
                    {/* Ring Pulse */}
                    <div className="absolute inset-[-8px] border border-blue-600/0 group-hover:border-blue-600/30 rounded-full transition-all duration-1000 group-hover:inset-[-15px] pointer-events-none" />
                  </div>

                  {/* High-Performance Tooltip Card */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-10 w-64 p-8 bg-white rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none transform -translate-y-6 group-hover:translate-y-0 shadow-[0_-40px_80px_-20px_rgba(15,23,42,0.15)] z-50 border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-sm">history_edu</span>
                      </span>
                      <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest">{item.year} Milestone</span>
                    </div>
                    <h4 className="text-slate-900 font-bold text-sm uppercase tracking-tight mb-3 leading-tight font-headline">{item.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed font-medium mb-4">{item.desc}</p>
                    <div className="w-10 h-1 bg-blue-600 rounded-full" />

                    {/* Visual Nub */}
                    <div className="absolute top-[98%] left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45 border-b border-r border-slate-100 -z-10" />
                  </div>
                </motion.div>

                {/* Positional Shadow */}
                <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-900/5 blur-xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-700" />
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Year Detail Modal Popup */}
      <AnimatePresence>
        {selectedYear && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedYear(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden p-8 md:p-12 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedYear(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <span className="material-symbols-outlined font-bold">close</span>
              </button>

              {/* Header */}
              <div className="flex items-center gap-6 mb-8 pr-12">
                <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-sm" />
                <div>
                  <h3 className="text-4xl font-black font-headline text-slate-900 mb-1">{selectedYear.year}</h3>
                  <p className="text-xl font-bold text-slate-700">{selectedYear.title}</p>
                </div>
              </div>

              {/* Image */}
              <div className="w-full aspect-[21/9] mb-8 rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={selectedYear.img}
                  alt={selectedYear.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Description */}
              <p className="text-slate-600 text-[17px] leading-relaxed font-medium">
                {selectedYear.desc}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



function BusinessVerticalsSection() {
  return (
    <section className="pb-14 bg-[#EDF1F5] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <AnimatedSection className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-headline uppercase tracking-tighter text-slate-900">
            Business <span className="text-blue-600">Verticals</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {businessVerticalsData.map((vertical, idx) => (
            <VerticalCard key={idx} vertical={vertical} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/about-overview"
            className="inline-flex items-center px-12 py-5 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-md shadow-2xl hover:bg-blue-700 transition-all hover:scale-105"
          >
            Explore All →
          </Link>
        </div>
      </div>
    </section>
  )
}

function VerticalCard({ vertical }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -15 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-[2px] rounded-3xl overflow-hidden group h-[400px] shadow-sm hover:shadow-2xl transition-all"
    >
      {/* Spinning Border Effect */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, rotate: 360 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-[-50%] inset-y-[-50%] z-0"
            style={{
              background: 'conic-gradient(from 0deg, transparent, #f97316, transparent 40%)',
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full h-full bg-[#111] rounded-[22px] bg-slate-950 overflow-hidden flex flex-col items-center p-8 text-center justify-between">
        {/* <div className="absolute inset-0 z-0">
          <img src={vertical.img} alt={vertical.title} className="w-full h-full object-cover opacity-20 grayscale transition-all group-hover:grayscale-0 group-hover:scale-110 duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/80 to-transparent" />
        </div> */}

        <div className="relative z-10 pt-10">
          <h4 className="text-3xl font-black font-headline uppercase tracking-tighter text-white mb-6 group-hover:text-blue-600 transition-colors">
            {vertical.title}
          </h4>
          <p className="text-white/60 text-sm font-light leading-relaxed line-clamp-6">
            {vertical.desc}
          </p>
        </div>

        <Link
          to="/about-overview"
          className="relative z-10 bg-blue-800 hover:bg-blue-700 text-white font-black px-10 py-4 rounded-xl text-xs uppercase tracking-widest transition-all hover:scale-105"
        >
          Read More
        </Link>
      </div>
    </motion.div>
  )
}

function IntegratedSolutionsSection() {
  const [activeTab, setActiveTab] = useState('Iron and Steel', 'Aluminium', 'Stainless Steel')

  return (
    <section className="py-24 bg-[#EDF1F5] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <AnimatedSection className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
            Integrated <span className="text-blue-700">Steel Solutions</span>
          </h2>
        </AnimatedSection>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/5 mb-12 overflow-x-auto no-scrollbar">
          {Object.keys(integratedSolutionsData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 font-black uppercase tracking-widest text-[12px] whitespace-nowrap transition-all relative
                ${activeTab === tab ? 'text-blue-700' : 'text-blue-700/70 hover:text-blue-700/70'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700" />
              )}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="contents"
            >
              {integratedSolutionsData[activeTab].map((product, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)" }}
                  className="group bg-white p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-700 transition-all relative overflow-hidden"
                >
                  <Link to={product.link} className="block">
                    <div className="space-y-4">
                      <h4 className="text-[12px] font-black uppercase tracking-widest text-slate-700 group-hover:text-blue-700 transition-colors">
                        {product.name}
                      </h4>
                      <div className="flex items-end justify-between gap-4">
                        <div className="bg-blue-700 w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                          <span className="material-symbols-outlined text-white text-sm">chevron_right</span>
                        </div>
                        <div className="w-32 h-20 rounded-xl overflow-hidden bg-white flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                          <img src={product.img} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Explore All Button */}
        <div className="mt-16 text-center">
          <Link
            to="/about-overview"
            className="inline-flex items-center px-12 py-5 bg-blue-700 text-white font-black text-xs uppercase tracking-[0.2em] rounded-md shadow-2xl hover:bg-blue-600 transition-all hover:scale-105"
          >
            Explore All →
          </Link>
        </div>
      </div>
    </section>
  )
}

function FootprintSection() {
  const [selectedPlant, setSelectedPlant] = useState(plantData[0])
  const [hoveredPlantId, setHoveredPlantId] = useState(null)

  return (
    <section className="bg-[#EDF1F5] overflow-hidden">
      {/* Title Banner */}
      <div className="py-6 text-center">
        <h2 className="text-2xl md:text-5xl font-black font-headline uppercase tracking-widest text-black">
          Presence Across <span className="text-blue-700 italic">Continents</span>
        </h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* Main Content Area */}
          <div className="flex-1 space-y-6">
            <div className="flex justify-between items-end mb-8">
              <div className="space-y-2">
                <span className="text-blue-700 font-bold text-3xl uppercase tracking-widest block">Footprint</span>
                <p className="text-slate-400 text-md font-semibold uppercase tracking-tight">Metric Verified Data (2024-25)</p>
              </div>
              <Link
                to="/contact-us"
                className="bg-blue-700 hover:bg-blue-600 text-white font-black px-8 py-5 rounded-xl text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-105"
              >
                View Global Presence
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-4 items-stretch">
              {/* World Map Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-700">
                  <span className="material-symbols-outlined text-md">language</span>
                  <span className="font-headline font-black text-[13px] uppercase tracking-widest">Global Export Footprint</span>
                </div>
                <WorldMap />
              </div>

              {/* India Map Column */}
              <div className="space-y-4 ">
                <div className="flex items-center gap-3 text-blue-700">
                  <span className="material-symbols-outlined text-md">factory</span>
                  <span className="font-headline font-black text-[13px] uppercase tracking-widest">Our Manufacturing Plants</span>
                </div>
                <IndiaMap selectedId={selectedPlant.id} hoveredId={hoveredPlantId} />
              </div>
            </div>
          </div>

          {/* Sidebar Plant List */}
          <div className="lg:w-60 w-full space-y-1">
            <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden h-full">
              <div className="flex items-center gap-3 text-blue-700 mb-8 px-2">
                <span className="material-symbols-outlined text-xl">list_alt</span>
                <span className="font-headline font-black text-[13px] uppercase tracking-widest">Our Plants</span>
              </div>
              <div className="space-y-1 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                {plantData.map((plant) => (
                  <motion.div
                    key={plant.id}
                    onClick={() => setSelectedPlant(plant)}
                    onMouseEnter={() => setHoveredPlantId(plant.id)}
                    onMouseLeave={() => setHoveredPlantId(null)}
                    className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-300 group flex justify-between items-center
                      ${selectedPlant.id === plant.id
                        ? 'bg-white border-blue-700 shadow-lg'
                        : 'bg-white/50 border-transparent hover:border-blue-700'}`}
                  >
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-tighter text-blue-600 group-hover:text-blue-700 transition-colors">{plant.state}</p>
                      <h4 className={`font-headline font-black text-sm uppercase tracking-tight transition-colors
                        ${selectedPlant.id === plant.id ? 'text-black' : 'text-slate-600'}`}>
                        {plant.name.replace(' PLANT', '')}
                      </h4>
                    </div>
                    {(selectedPlant.id === plant.id || hoveredPlantId === plant.id) && (
                      <span className="material-symbols-outlined text-blue-700 text-sm animate-bounce">location_on</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AccreditationsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  return (
    <section className="py-12 bg-surface-container-low border-t border-[#0145F2]/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AnimatedSection>
            <span className="font-bold text-md tracking-[0.3em] uppercase text-[#0145F2] mb-4 block">Recognition</span>
            <h2 className="text-5xl md:text-6xl font-black font-headline uppercase leading-none mb-8 text-on-surface">ACCREDITATIONS &<br /><span className="text-[#0145F2]">ACHIEVEMENTS</span></h2>
            <p className="text-slate-600 text-md tracking-tight">Recognized by industry leaders and endorsed by global platforms, our journey is defined by trust, quality, and performance. At Shyam Metalics, excellence is not merely a pursuit but a way of life, reflected in every process, product, and partnership we build. Our state-of-the-art facilities, commitment to innovation, and focus on operational excellence enable us to set new benchmarks in the metals and mining sector. Beyond production, our emphasis on sustainability, employee well-being, and community growth ensures that our progress contributes to a larger purpose creating value that lasts. Our dedication to responsible growth and continuous improvement has earned us recognition from premier national and international institutions. Every award, certification, and endorsement stands as a testament to the credibility we have built and the impact we continue to create across industries.</p>
          </AnimatedSection>
          <div className="relative h-[550px] flex flex-col gap-4">
            <PhotoCollage />
          </div>
        </div>
        <div className="flex justify-center mt-12 pb-12">
          <Link to="/accreditations" className="bg-blue-700 text-white font-black px-12 py-5 rounded-lg uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-2xl hover:-translate-y-1 block">
            View All Accreditations
          </Link>
        </div>
      </div>
    </section>
  )
}

function PhotoCollage() {
  const [index, setIndex] = useState(0);
  const images = [
    "https://www.manufacturingtodayindia.com/cloud/2025/06/06/Shyam-Metalics-Foundation-Honoured-with-CSR-Contribution-Award-by-Hurun-.jpg",
    "https://shyammetalics.com/static/media/Award1%20(1).eb51aeb280ecd35d5e38_11zon.a4d2f3381960d8b99bb9.webp",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaRINKIi-rM0A4asnLcxh6DVjzzCudGYEs4w&s"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Simplified cyclic indices
  const pos1 = index % 3;
  const pos2 = (index + 1) % 3;
  const pos3 = (index + 2) % 3;

  return (
    <div className="relative w-full h-full flex flex-col gap-4">
      {/* Top Large Image */}
      <div className="relative h-[430px] w-full rounded-[40px] overflow-hidden shadow-2xl border border-blue-600/10">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={images[pos1]}
            src={images[pos1]}
            initial={{ opacity: 0, scale: 1.1, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -50 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
      </div>

      {/* Bottom Small Images Row */}
      <div className="flex gap-4 h-[150px] justify-center">
        <div className="relative w-[150px] h-[150px] rounded-[30px] overflow-hidden shadow-xl border border-blue-600/10">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={images[pos2]}
              src={images[pos2]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
        <div className="relative w-[150px] h-[150px] rounded-[30px] overflow-hidden shadow-xl border border-blue-600/10">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={images[pos3]}
              src={images[pos3]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}


// function CSRSection() {
//   const [hoveredIndex, setHoveredIndex] = useState(null)
//   return (
//     <section className="py-32 bg-surface relative overflow-hidden">
//       <div className="container mx-auto px-6 md:px-12">
//         <AnimatedSection className="text-center mb-20"><h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-on-surface">Building Communities, <span className="text-[#0145F2]">Empowering Lives</span></h2></AnimatedSection>
//         <div className="flex flex-col md:flex-row gap-4 h-[600px]">
//           {[1, 2, 3, 4].map((i) => (
//             <motion.div key={i} onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)} animate={{ flex: hoveredIndex === i ? 4 : hoveredIndex === null ? 1 : 0.8 }} className="relative rounded-[40px] overflow-hidden glass-card border border-[#0145F2]/10 transition-all cursor-pointer">
//               <img src={`https://images.unsplash.com/photo-${i === 1 ? '1488521787991-ed7bbaae773c' : '1593113598332-cd288d649433'}?auto=format&fit=crop&q=80&w=1200`} className="w-full h-full object-cover" />
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

function TestimonialsSection() {
  return (
    <section className="py-12 bg-surface-container-low border-t border-[#0145F2]/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-20">
          <span className="font-bold text-xl tracking-[0.3em] uppercase text-[#0145F2] mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-on-surface">What Our <span className="text-[#0145F2]">Customer Says</span></h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 w-full  gap-8 mb-6">
          {testimonialsData.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(37, 99, 235, 0.15)" }}
              className="p-6 md:p-10 bg-white rounded-[45px] border-2 border-slate-100 shadow-sm transition-all relative overflow-hidden flex flex-col group h-full"
            >
              {/* User Icon Header */}
              <div className="flex items-center gap-6 mb-4">
                <div className="w-12 h-12 rounded-2xl border-2 border-slate-900 flex items-center justify-center text-slate-900 flex-shrink-0">
                  <span className="material-symbols-outlined text-4xl">person</span>
                </div>
                <div>
                  <h4 className="font-black font-headline uppercase text-slate-900 text-lg leading-none">{t.name}</h4>
                  <div className="flex gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-yellow-500 text-[16px] !leading-none" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial text */}
              <p className="text-slate-500 italic text-sm leading-relaxed mb-7 flex-grow">
                "{t.text}"
              </p>

              {/* Bottom Decorative Line */}
              <div className="h-0.5 w-full bg-slate-50 relative rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  transition={{ duration: 2.5, ease: "easeOut" }}
                  className="absolute inset-0 bg-blue-300 rounded-full"
                />
              </div>

              {/* Read More link */}
              <div className="flex justify-end mt-4">
                <Link to="/testimonials" className="text-blue-600 font-black text-xs uppercase tracking-widest hover:translate-x-2 transition-transform inline-flex items-center gap-2">
                  Read Profile <span className="material-symbols-outlined text-sm">arrow_outward</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Explore More Button */}
        <div className="flex justify-center">
          <Link to="/testimonials" className="group flex items-center gap-4 bg-blue-700 text-white px-12 py-5 rounded-lg font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 text-center">
            Explore All Reviews
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">trending_flat</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function PhysicsPartnersSection() {
  const containerRef = useRef(null)
  const [resetKey, setResetKey] = useState(0)
  const engineRef = useRef(null)
  const runnerRef = useRef(null)
  const bodiesRef = useRef([])
  const requestRef = useRef(null)

  // Use the partners data
  const physicsItems = partners.map((p, i) => ({ ...p, type: 'logo', id: `partner-${i}` }))

  const allItems = [...physicsItems]

  useEffect(() => {
    if (!containerRef.current) return

    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Events, Body } = Matter

    // Create engine
    const engine = Engine.create()
    engineRef.current = engine
    const world = engine.world
    engine.gravity.y = 0.3 // Very low gravity for smooth, slow falling

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight

    // Boundaries (Ground, Walls, Ceiling)
    const thickness = 100
    const boundaries = [
      Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, { isStatic: true, label: 'ground' }), // Bottom
      Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true, label: 'left-wall' }), // Left
      Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, { isStatic: true, label: 'right-wall' }), // Right
      Bodies.rectangle(width / 2, -thickness / 2, width, thickness, { isStatic: true, label: 'ceiling' }) // Top
    ]
    Composite.add(world, boundaries)

    // Create bodies for all items
    const bodies = allItems.map((item, i) => {
      const x = Math.random() * (width - 200) + 100
      const y = Math.random() * (height - 200) + 100
      const w = item.type === 'text' ? 120 : 140
      const h = item.type === 'text' ? 40 : 80

      const body = Bodies.rectangle(x, y, w, h, {
        restitution: 0.5,
        friction: 0.1,
        frictionAir: 0.08, // Higher friction for smooth "underwater" like movement
        chamfer: { radius: 15 },
        label: item.id
      })

      // Random initial "float" velocity
      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 6,
        y: (Math.random() - 0.5) * 6
      })
      Body.setAngle(body, (Math.random() - 0.5) * 0.5)

      return body
    })

    bodiesRef.current = bodies
    Composite.add(world, bodies)

    // Mouse Interaction
    const mouse = Mouse.create(containerRef.current)

    // Disable capturing wheel events so page scrolling works
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.1,
        render: { visible: false }
      }
    })
    Composite.add(world, mouseConstraint)

    // Removed global attraction logic to prevent clumping

    // Runner
    const runner = Runner.create()
    runnerRef.current = runner
    Runner.run(runner, engine)

    // Sync loop
    const sync = () => {
      bodies.forEach((body, i) => {
        const el = document.getElementById(allItems[i].id)
        if (el) {
          const w = allItems[i].type === 'text' ? 120 : 140
          const h = allItems[i].type === 'text' ? 40 : 80
          el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`
        }
      })
      requestRef.current = requestAnimationFrame(sync)
    }
    requestRef.current = requestAnimationFrame(sync)

    // Clean up
    return () => {
      Runner.stop(runner)
      Engine.clear(engine)
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [resetKey]) // Only re-run on reset

  const handleReset = () => {
    setResetKey(prev => prev + 1)
  }

  return (
    <section className="py-12 bg-surface-container-low overflow-hidden relative min-h-[600px] flex flex-col">
      {/* Decorative background elements - White with Blue-700 dots */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundColor: 'bg-surface-container-low',
        backgroundImage: 'radial-gradient(#1d4ed8 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        opacity: 0.4
      }}>
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-white via-transparent to-white" />

      <div className="container mx-auto px-6 text-center mb-10 relative z-20">
        <AnimatedSection>
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-700 animate-pulse mr-2"></span>
            <span className="text-[10px] font-black text-blue-700 uppercase tracking-[0.2em]">Strategic Ecosystem</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black font-headline uppercase text-slate-900 tracking-widest leading-none mb-4">
            Our Strategic <span className="text-blue-700">Partners</span>
          </h2>
          {/* <p className="text-slate-500 font-medium uppercase tracking-[0.3em] text-[12px] opacity-70">
            Interaction: Drag & Toss Elements
          </p> */}
        </AnimatedSection>
      </div>

      {/* Physics Interactive Zone */}
      <div
        ref={containerRef}
        className="relative flex-grow w-full select-none"
        style={{ touchAction: 'pan-y' }}
      >
        {allItems.map((item, i) => (
          <div
            key={`${item.id}-${resetKey}`}
            id={item.id}
            className={`absolute top-0 left-0 transition-shadow duration-300 cursor-grab active:cursor-grabbing ${item.type === 'logo'
              ? 'w-[140px] h-[80px] bg-white rounded-2xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center p-3 hover:border-blue-700/50 hover:shadow-[0_20px_40px_rgba(29,78,216,0.1)]'
              : 'w-[120px] h-[40px] bg-blue-50 rounded-full border border-blue-100 shadow-sm flex items-center justify-center'
              }`}
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              userSelect: 'none',
              pointerEvents: 'auto'
            }}
          >
            {item.type === 'logo' ? (
              <>
                <div className="w-30 h-18 bg-white rounded-lg p-1.5 mb-2 shadow-inner">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-contain pointer-events-none"
                  />
                </div>
                {/* <p className="text-[7px] font-black uppercase text-slate-400 tracking-tighter text-center line-clamp-1">
                  {item.name}
                </p> */}
              </>
            ) : (
              <span className="text-[10px] font-black text-blue-700 tracking-[0.2em] uppercase">
                {item.name}
              </span>
            )}

            {/* Visual shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-[inherit] pointer-events-none transition-opacity" />
          </div>
        ))}

        {/* Instructions overlay (fades out) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em] pointer-events-none animate-pulse">
          Grab & Toss Elements
        </div>
      </div>
    </section>
  )
}

function LatestNewsHomeSection() {
  const news = [
    {
      title: 'International Women\'s Day Celebration at Jamuria Plant',
      date: '8th March, 2026',
      desc: 'On 8th March, the Jamuria Plant came together to celebrate International Women’s Day, honouring the incredible women who contribute to the strength and...',
      img: 'https://shyam-metalics-document.s3.us-east-1.amazonaws.com/event-news/3c4d2f8c-1016-4614-8c44-c399a06dc8a3-WhatsApp%20Image%202026-03-11%20at%2011.19.41%20AM.webp'
    },
    {
      title: 'Tribute to Dedication at Corporate Head Office',
      date: '8th March, 2026',
      desc: 'On the occasion of International Women’s Day, we came together at our Head Office on 8th March to celebrate the remarkable women who contribute to our workplac...',
      img: 'https://shyam-metalics-document.s3.us-east-1.amazonaws.com/event-news/d7deaeb3-a940-43cd-8876-05f94b0573ba-WhatsApp%20Image%202026-03-11%20at%2016.04.31.webp'
    },
    {
      title: 'Impactful Evening at ICC Centenary Session',
      date: '4th March, 2026',
      desc: 'An impactful evening at the ICC Centenary Session with Padma Bhushan Shri Kumar Mangalam Birla, Chairman, Aditya Birla Groupa leader globally respected for his...',
      img: 'https://shyam-metalics-document.s3.us-east-1.amazonaws.com/event-news/a2abb8af-55b5-4871-adaf-a53779eadd19-IMG_9476.webp'
    },
  ]
  return (
    <section className="py-12 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-2">
            <h2 className="text-5xl md:text-6xl font-black font-headline uppercase tracking-tighter text-slate-900 leading-none">
              Latest <span className="text-blue-700">News</span>
            </h2>
            <p className="text-blue-700 font-black text-xl md:text-2xl mt-2">
              Innovating Today, Leading Tomorrow
            </p>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12, boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.1)" }}
              className="bg-blue-50 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full group"
            >
              {/* Card Image */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Card Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  <span className="text-[8px] uppercase font-black tracking-widest text-slate-500">
                    BY Shyam Metalics
                  </span>
                </div>

                <h3 className="text-xl text-black font-black font-headline uppercase mb-4 leading-tight group-hover:text-blue-700 transition-colors line-clamp-2 min-h-[50px]">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                  {item.desc}
                </p>

                <div className="mt-auto">
                  <Link
                    to="/news"
                    className="text-blue-400 hover:text-blue-700 font-black text-xs uppercase flex items-center gap-2 group-hover:gap-3 transition-all tracking-widest"
                  >
                    Read More <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <Link
            to="/news"
            className="bg-blue-700 text-white font-black px-8 py-4 rounded-md uppercase tracking-widest hover:bg-blue-600 transition-all text-sm"
          >
            View All News
          </Link>
        </div>
      </div>
    </section>
  )
}

function SharePriceSection() {
  return (
    <section className="py-14 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass-card p-12 rounded-[48px] border-l-8 border-[#0145F2] bg-white/50 backdrop-blur shadow-2xl relative">
          <div className="absolute top-8 right-12 text-right">
            <span className="text-[13px] font-black uppercase text-[#0145F2] block tracking-widest">Share Price</span>
            <p className="text-on-surface-variant text-[9px] font-bold uppercase mt-1">Last Updated: 04/04/2026, 13:28</p>
          </div>
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-4 h-48 rounded-3xl overflow-hidden glass-card"><img src="https://img.freepik.com/free-photo/dynamic-data-visualization-3d_23-2151904310.jpg?semt=ais_hybrid&w=740&q=80" className="w-full h-full object-cover" /></div>
            <div className="md:col-span-8 grid grid-cols-2 gap-12">
              <div className="space-y-2"><h4 className="text-6xl font-black font-headline tracking-tighter text-on-surface">₹792.65</h4><div className="flex items-center gap-2"><span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full font-black text-[10px] uppercase tracking-widest">NSE</span><span className="text-on-surface-variant text-[10px] font-bold uppercase">LIVE MONITOR</span></div></div>
              <div className="space-y-2"><h4 className="text-6xl font-black font-headline tracking-tighter text-on-surface">₹793.00</h4><div className="flex items-center gap-2"><span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full font-black text-[10px] uppercase tracking-widest">BSE</span><span className="text-on-surface-variant text-[10px] font-bold uppercase">LIVE MONITOR</span></div></div>
            </div>
          </div>
          <p className="mt-12 text-on-surface-variant text-sm font-semibold max-w-2xl leading-relaxed">Our share monitor allows investors and analysts to track our share price history in the stock exchanges where we are listed.</p>
        </div>
      </div>
    </section>
  )
}

// function SubscribeSection() {
//   return (
//     <section className="py-32 bg-[#0145F2] relative overflow-hidden">
//       <div className="absolute inset-0 industrial-mesh opacity-10"></div>
//       <div className="container mx-auto px-6 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-20 items-center">
//           <div><h2 className="text-5xl md:text-7xl font-black font-headline text-white uppercase tracking-tighter mb-8 leading-none">Subscribe to Our<br />News Alerts</h2><p className="text-white/70 font-light text-xl max-w-xl">Join our community of visionaries and stay updated on the latest shifts in the metal and industrial energy landscape.</p></div>
//           <div className="space-y-12">
//             <div className="relative group"><input type="email" placeholder="Email Id" className="w-full bg-transparent border-b-2 border-white/30 py-6 text-2xl text-white outline-none focus:border-white transition-all uppercase font-medium placeholder:text-white/20" /><button className="absolute right-0 bottom-6 molten-gradient text-white font-black px-12 py-3 rounded uppercase tracking-widest text-xs shadow-xl">Subscribe</button></div>
//             <div className="flex justify-between items-center py-6 border-t border-white/10">
//               <div className="flex gap-6">
//                 {['Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'YouTube'].map(s => (<Link key={s} to="#" className="text-white/60 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{s}</Link>))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden pt-8 bg-[#EDF1F5]">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-[#0145F2]/8 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[#0145F2]/5 rounded-full blur-[100px]"></div>
          <div className="absolute inset-0 industrial-mesh opacity-20"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <AnimatedSection delay={0.2}><div className="inline-flex text-black items-center px-3 py-1 rounded-full bg-surface-container-high border border-[#0145F2]/20"><span className="w-2 h-2 rounded-full bg-[#0145F2] animate-pulse mr-2"></span><span className="font-label text-xs uppercase tracking-widest font-bold">Global Leader in Metal</span></div></AnimatedSection>
              <AnimatedSection delay={0.4}><h1 className="text-6xl font-black font-headline leading-[1.0] tracking-tighter text-on-surface uppercase">EMPOWERING NATION<br />BUILDING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0145F2] via-[#5B8EF7] to-[#0145F2]">LEGACIES</span></h1></AnimatedSection>
              <AnimatedSection delay={0.6}><p className="text-xl text-on-surface-variant font-light max-w-xl leading-relaxed">The Strength Behind Tomorrow — a billion-dollar conglomerate redefining industrial excellence.</p></AnimatedSection>
              <div className="flex flex-wrap gap-4 pt-1"><Link to="/iron-and-steel" className="molten-gradient text-white font-bold px-8 py-4 rounded-md shadow-xl uppercase tracking-tight text-xs">EXPLORE PRODUCTS</Link><Link to="/leadership" className="bg-white border border-[#0145F2]/20 text-on-surface font-bold px-8 py-4 rounded-md uppercase tracking-tight text-xs">OUR LEGACY</Link></div>
            </div>
            <div className="relative hidden lg:block"><img alt="Steel coil" className="relative z-10 w-full h-[600px]" src="/stell_coil.png" /></div>
          </div>
        </div>
      </section>
      <section className="py-10 border-y border-[#0145F2]/10 relative z-10">
        <div className="container mx-auto px-6 md:px-12"><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><StatCard value="17,500" label="Workforce strength" type="workforce" suffix="+" /><StatCard value="83" label="Captive Power Infrastructure" type="export" suffix="%" /><StatCard value="16.78" label="Aggregated Capacity" type="capacity" suffix=" MTPA" /></div></div>
      </section>
      <VisionMissionSection />
      <IntroOverviewSection />
      <ShyamJourneySection />
      <BusinessVerticalsSection />
      <IntegratedSolutionsSection />
      <FootprintSection />
      <AccreditationsSection />
      {/* <CSRSection /> */}
      <TestimonialsSection />
      <PhysicsPartnersSection />
      <LatestNewsHomeSection />
      <SharePriceSection />
      {/* <SubscribeSection /> */}
    </>
  )
}
