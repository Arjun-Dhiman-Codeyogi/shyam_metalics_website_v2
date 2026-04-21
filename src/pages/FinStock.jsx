import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const specSlides = [
    [
        { 
            title: "Technical Specifications", 
            headers: ["Property", "Industrial Standard"], 
            rows: [
                ["Alloy Grade", "AA8011 / 3003 / 7072"],
                ["Thickness Range", "0.08 mm to 0.20 mm"],
                ["Thickness Tolerance", "± 5% (Precision Rolling)"],
                ["Width Range", "50 mm minimum (Custom Slit)"],
                ["Width Tolerance", "± 1 mm (< 1000 mm)"],
                ["Coating Ready", "Hydrophilic / Epoxy / PCM / Bare"]
            ] 
        },
        { 
            title: "Mechanical Properties", 
            headers: ["Temper", "UTS (MPa)", "Elongation (%)"], 
            rows: [
                ["O (Fully Annealed)", "85 – 115 MPa", "≥ 25%"],
                ["H24 (Half Hard)", "105 – 145 MPa", "≥ 15%"],
                ["H26 (Hardened)", "125 – 160 MPa", "≥ 10%"],
                ["H18 (Fully Hard)", "≥ 160 MPa", "≥ 5%"],
                ["Stamping Quality", "Excellent Formability", "Verified"],
                ["Surface Quality", "Degreased / Clean", "Controlled"]
            ] 
        }
    ],
    [
        { 
            title: "Coating Technology", 
            headers: ["Coating Type", "Performance Benefit"], 
            rows: [
                ["Hydrophilic (Blue/Gold)", "Prevents water bridging, improves airflow"],
                ["Epoxy / Resin", "Enhanced corrosion resistance in salty air"],
                ["Bare (Uncoated)", "Immediate heat transfer for dry systems"],
                ["PCM Coated", "Phase change support for specialized HVAC"],
                ["Adhesion", "Cross-cut test compliant", "Grade 0"],
                ["Corrosion Resistance", "Salt Spray Test ≥ 500 Hours", "Verified"]
            ] 
        },
        { 
            title: "Automotive & HVAC Edge", 
            headers: ["Application", "Technical Advantage"], 
            rows: [
                ["Vehicle Radiators", "Maximum thermal exchange efficiency"],
                ["Condenser Units", "Climatic resistance against humidity"],
                ["Evaporator Coils", "Optimized frost resistance properties"],
                ["Industrial HVAC", "High-tonnage supply chain reliability"],
                ["OEM Compliance", "Global automotive standards met"],
                ["Sustainability", "100% Recyclable high-purity alloy"]
            ] 
        }
    ]
];

const certItems = [
    {
        title: "ISO 9001:2015",
        img: "https://shyammetalics.com/static/media/9001-2015-1.624e0a562a2635015842.webp",
        desc: "International standard for Quality Management Systems (QMS) ensuring consistent product excellence.",
        pdf: "https://shyammetalics.com/static/media/9001-2015.d10c26c237e70808653a.pdf"
    },
    {
        title: "ISO 14001:2015",
        img: "https://shyammetalics.com/static/media/14001-2015-1.d2b006811a818768902f.webp",
        desc: "Environmental Management System (EMS) certification for sustainable and eco-friendly manufacturing.",
        pdf: "https://shyammetalics.com/static/media/14001-2015.d3f93b4f2f6957e5beb8.pdf"
    },
    {
        title: "ISO 45001:2018",
        img: "https://shyammetalics.com/static/media/45001-2018-1.3dac4908580f6ffe45b6.webp",
        desc: "Occupational Health and Safety Management System certification for a safe working environment.",
        pdf: "https://shyammetalics.com/static/media/45001-2018.d712a5015150377ae762.pdf"
    },
    {
        title: "DMF Certificate",
        img: "https://shyammetalics.com/static/media/DMF-1.5864638f14252b9029c6.webp",
        desc: "Drug Master File compliance for pharmaceutical-grade packaging readiness and safety compliance.",
        pdf: "https://shyammetalics.com/static/media/DMF.dd3e075283828c0dcc20.pdf"
    }
];

const related = [
    {
        title: "Battery Foil",
        desc: "High-purity aluminium foil designed for superior conductivity and durability in battery manufacturing.",
        img: "https://shyammetalics.com/static/media/battery-grade-aluminum-foil.f62000d4e8f38ddf5a86.webp",
        path: "/aluminium/battery-foil"
    },
    {
        title: "Kitchen Foil",
        desc: "High-quality, food-grade aluminium foil for households and HoReCa sectors under SEL Tiger brand.",
        img: "https://shyammetalics.com/static/media/BannerFoil.8445960f40e13a4f248a.webp",
        path: "/aluminium/kitchen-foil"
    },
    {
        title: "Bare Aluminium Foil",
        desc: "High-quality bare aluminium foil for industrial applications and manufacturing processes.",
        img: "https://shyammetalics.com/static/media/bare%20aluminum%20foil%20(1).7eaa4303a9102105b98d.webp",
        path: "/aluminium/bare-aluminium"
    }
];

export default function FinStock() {
    const [selectedCert, setSelectedCert] = useState(null);
    const [specSlideIdx, setSpecSlideIdx] = useState(0);

    const nextSpecSlide = () => setSpecSlideIdx((prev) => (prev + 1) % specSlides.length);
    const prevSpecSlide = () => setSpecSlideIdx((prev) => (prev - 1 + specSlides.length) % specSlides.length);

    return (
        <div className="min-h-screen bg-white font-sans overflow-x-hidden selection:bg-blue-700 selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative h-screen min-h-[500px] mt-16 flex items-center overflow-hidden">
                <motion.div
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.6 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1549196568-d65fae3e7f45?auto=format&fit=crop&w=1920&q=80" 
                        alt="Fin Stock Aluminium" 
                        className="w-full h-full object-cover grayscale brightness-50"
                    />
                </motion.div>

                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white border-1 border-blue-600/80 text-blue-600 font-bold text-xs tracking-widest uppercase mb-6">
                            Heat Exchange Excellence
                        </span>
                        <h1 className="text-6xl font-black font-headline text-black leading-tight mb-8">
                            High Precision <br />
                            <span className="text-blue-700 italic">Fin Stock</span>
                        </h1>
                        <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
                            Advanced aluminium alloys engineered for critical air conditioning and automotive cooling systems. Superior thermal conductivity with industry-leading coating technology.
                        </p>
                    </motion.div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <span className="material-symbols-outlined text-blue-800 text-4xl">expand_more</span>
                </div>
            </section>

            {/* 2. DESCRIPTION SECTION */}
            <section className="py-20 px-6 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-black mb-10 uppercase tracking-tighter">
                            Thermal <span className="text-blue-700">Conductivity</span>
                        </h2>
                        <div className="space-y-6 text-sm text-slate-600 leading-loose">
                            <p>
                                Precision-engineered aluminum fin stocks designed to form the critical heat exchange barrier in industrial HVAC and automotive systems. Our products are meticulously cold-rolled to tight tolerances, offering unparalleled formability and thermal exchange efficiency.
                            </p>
                            <p>
                                Treated with high-grade hydrophilic and epoxy coatings, our fin stock rolls resist structural degradation from continuous water condensation, making them the preferred material for high-end air conditioning units and vehicle radiators globally.
                            </p>
                            <p className="p-6 bg-slate-50 border-l-4 border-blue-700 font-medium italic">
                                "Our advanced coating ensures optimal airflow and prevents water bridging, significantly enhancing the longevity and performance of HVAC hardware."
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        <div className="absolute -inset-4 bg-blue-600/10 rounded-[3rem] blur-2xl group-hover:bg-blue-500/10 transition-all duration-700"></div>
                        <img
                            src="https://shyammetalics.com/static/media/fin3.98d1593196f88948d804.webp"
                            className="relative w-full aspect-[1.1/1] object-cover rounded-[2.5rem] shadow-2xl"
                            alt="Fin Stock Detail"
                        />
                    </motion.div>
                </div>
            </section>

            {/* 3. UNIFIED SPECS CAROUSEL */}
            <section className="py-24 bg-black text-white px-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-700/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-700/50 to-transparent"></div>
                
                <div className="max-w-[1440px] mx-auto relative px-4 md:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-5xl md:text-7xl font-black font-headline uppercase tracking-tighter text-white leading-none">
                                Technical <br /> <span className="text-blue-500 italic">Metrics</span>
                            </h2>
                        </div>
                        <div className="flex gap-4">
                            <button 
                                onClick={prevSpecSlide}
                                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-700 hover:border-blue-700 transition-all group"
                            >
                                <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
                            </button>
                            <button 
                                onClick={nextSpecSlide}
                                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-700 hover:border-blue-700 transition-all group"
                            >
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>

                    <div className="relative min-h-[600px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={specSlideIdx}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                            >
                                {specSlides[specSlideIdx].map((card, idx) => (
                                    <div key={idx} className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 flex flex-col h-full shadow-2xl relative group overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700/5 blur-3xl group-hover:bg-blue-700/10 transition-all"></div>
                                        
                                        <h3 className="text-2xl md:text-3xl font-black text-blue-500 uppercase tracking-tight mb-8 border-b border-white/10 pb-6">
                                            {card.title}
                                        </h3>

                                        <div className="flex-1 overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="border-b border-white/20">
                                                        {card.headers.map((h, i) => (
                                                            <th key={i} className="py-4 px-2 text-xs uppercase tracking-[0.2em] font-black text-slate-400">{h}</th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-white/5">
                                                    {card.rows.map((row, rIdx) => (
                                                        <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
                                                            {row.map((cell, cIdx) => (
                                                                <td key={cIdx} className={`py-5 px-2 text-sm md:text-base leading-relaxed ${cIdx === 0 ? 'font-bold text-white' : 'text-slate-400'}`}>
                                                                    {cell}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-center mt-12 gap-3">
                        {specSlides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setSpecSlideIdx(i)}
                                className={`h-2 rounded-full transition-all duration-500 ${i === specSlideIdx ? 'w-12 bg-blue-600' : 'w-2 bg-slate-800'}`}
                            ></button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. MANUFACTURING EDGE */}
            <section className="py-24 bg-slate-50 px-6">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter mb-12">Industrial <span className="text-blue-700">Capabilities</span></h2>
                        <div className="space-y-4">
                            {[
                                { title: "Thermal Transfer", desc: "Highest rate of heat dissipation for high-intensity cooling systems.", icon: "thermostat" },
                                { title: "Corrosion Shield", desc: "Hydrophilic coating guarantees longevity in salty and humid air.", icon: "water_drop" },
                                { title: "Precision Stamping", desc: "Engineered with strict tolerances to prevent assembly line jamming.", icon: "settings" },
                                { title: "Automotive Grade", desc: "OEM compliant for vehicle engine cooling and transmission units.", icon: "directions_car" }
                            ].map((s, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="flex gap-6 items-center p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
                                >
                                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 shrink-0 uppercase font-black">
                                        <span className="material-symbols-outlined">{s.icon}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-black uppercase">{s.title}</h4>
                                        <p className="text-slate-500 font-medium">{s.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-black p-14 rounded-[3rem] text-white flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700/20 blur-3xl"></div>
                        <h3 className="text-3xl md:text-4xl font-headline font-black mb-8 italic text-blue-500">Advanced Coating Technology for Global HVAC Leaders</h3>
                        <p className="text-xl text-slate-400 leading-loose">
                            Shyam Metalics provides scalable production capacity with high-tonnage cold rolling mills dedicated exclusively to the HVAC and Automotive sectors. We deliver consistent supply chain stability for global giants.
                        </p>
                        <img src="https://images.unsplash.com/photo-1563207153-f4cba55b85dc?auto=format&fit=crop&w=800&q=80" className="mt-12 rounded-2xl w-full h-48 object-cover opacity-50 contrast-125 shadow-2xl" alt="HVAC System" />
                    </div>
                </div>
            </section>

            {/* 5. CERTIFIED EXCELLENCE SECTION */}
            <section className="py-24 bg-white px-6 overflow-hidden">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl md:text-6xl font-bold text-black uppercase tracking-tighter leading-none">
                                Certified <br /> <span className="text-blue-700 italic font-bold font-headline">Excellence</span>
                            </h2>
                        </motion.div>
                        <p className="text-slate-500 max-w-sm font-medium">
                            Our metallurgical processes are verified by international certifications ensuring mechanical and chemical consistency.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {certItems.map((cert, i) => {
                            const isActive = selectedCert === i;
                            return (
                                <motion.div
                                    key={i}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => setSelectedCert(isActive ? null : i)}
                                    className={`relative rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-500 border-2 
                                        ${isActive ? 'border-blue-700 shadow-2xl ring-4 ring-blue-700/10' : 'border-slate-100 bg-slate-50 hover:border-blue-200'}
                                    `}
                                >
                                    <div className="p-4 bg-white flex flex-col items-center">
                                        <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-100 relative group">
                                            <img
                                                src={cert.img}
                                                alt={cert.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        </div>
                                    </div>
                                    <div className={`p-6 flex justify-between items-center transition-colors duration-500
                                        ${isActive ? 'bg-blue-700 text-white' : 'bg-slate-50 text-black'}
                                    `}>
                                        <h4 className="font-black text-sm uppercase tracking-wider">{cert.title}</h4>
                                        <motion.span
                                            animate={{ rotate: isActive ? 180 : 0 }}
                                            className="material-symbols-outlined text-xl"
                                        >
                                            {isActive ? 'close' : 'expand_more'}
                                        </motion.span>
                                    </div>
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden bg-white"
                                            >
                                                <div className="p-6 pt-0 space-y-4">
                                                    <p className="text-slate-600 text-xs font-medium leading-relaxed border-t border-slate-100 pt-4">
                                                        {cert.desc}
                                                    </p>
                                                    <a
                                                        href={cert.pdf}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="w-full py-4 bg-blue-700 text-white rounded-xl font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-black transition-colors"
                                                    >
                                                        View Certificate <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                                                    </a>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. RELATED PRODUCTS */}
            <section className="py-24 text-white px-6">
                <div className="max-w-[1440px] mx-auto">
                    <div className="flex justify-between items-end mb-16 px-4">
                        <h2 className="text-5xl font-black text-black uppercase tracking-tighter">Industrial <br /> <span className="text-blue-700 italic">Portfolio</span></h2>
                        <p className="text-blue-700 font-bold uppercase tracking-[0.2em] text-xs">Related Offerings</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {related.map((prod, i) => (
                            <Link key={i} to={prod.path} className="group cursor-pointer block">
                                <div className="relative aspect-video rounded-3xl overflow-hidden mb-8">
                                    <img
                                        src={prod.img}
                                        alt={prod.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <h3 className="text-2xl font-black uppercase mb-4 text-black group-hover:text-blue-500 transition-colors">{prod.title}</h3>
                                <p className="text-slate-500 group-hover:text-black transition-colors line-clamp-2 font-medium">{prod.desc}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
