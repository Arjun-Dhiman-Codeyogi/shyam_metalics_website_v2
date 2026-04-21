import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const specSlides = [
    [
        { 
            title: "Technical Specifications", 
            headers: ["Property", "Industrial Standard"], 
            rows: [
                ["Alloy Selection", "8011, 1235, 8079, 1100"],
                ["Thickness Range", "6 µm up to 200 µm"],
                ["Width Capacity", "100mm to 1600mm"],
                ["Core Diameter", "76mm, 152mm (Aluminium/Steel)"],
                ["Surface Finish", "Matte/Bright or Bright/Bright"],
                ["Coating readiness", "Solvent & Water-based compatible"]
            ] 
        },
        { 
            title: "End-Use Conversion", 
            headers: ["Application", "Typical Specs"], 
            rows: [
                ["Blister Backing", "H18 Temper, 20-30 µm"],
                ["Flexible Pouches", "O Temper, 6.35-9 µm"],
                ["Pharma Lidding", "O/H18, 30-40 µm"],
                ["Yogurt Lids", "Soft O, 38-50 µm"],
                ["Cable Wrapping", "O Temper, 50-100 µm"],
                ["Aseptic Packaging", "6.35 µm High Barrier"]
            ] 
        }
    ],
    [
        { 
            title: "Mechanical Profile", 
            headers: ["Temper", "UTS (MPa)", "Elongation"], 
            rows: [
                ["O (Fully Annealed)", "50 - 90 MPa", "≥ 5.0%"],
                ["H18 (Fully Hard)", "≥ 145 MPa", "≤ 1.5%"],
                ["H14 (Half Hard)", "100 - 140 MPa", "≥ 3.0%"],
                ["Pinhole Standard", "Zero at ≥ 15 µm", "Certified"],
                ["Wettability", "Grade A (Standard)", "Verified"],
                ["Surface Oil", "Mill Finish / Degreased", "Controlled"]
            ] 
        },
        { 
            title: "Barrier performance", 
            headers: ["Protection", "Effectiveness"], 
            rows: [
                ["UV Light", "100% Absolute Block"],
                ["Oxygen / Gas", "Total Hermetic Barrier"],
                ["Moisture / Vapor", "Zero Transmission Rate"],
                ["Aroma Retention", "Maximum preserve integrity"],
                ["Bacteria / Mold", "Antiseptic environment"],
                ["Temperature", "Stable -40°C to 250°C"]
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
        title: "Fin-Stock",
        desc: "Specialized aluminium fin stock for heat exchanger and cooling applications.",
        img: "https://shyammetalics.com/static/media/fin3.98d1593196f88948d804.webp",
        path: "/aluminium/finstocks"
    }
];

export default function BareAluminium() {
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
                        src="https://images.unsplash.com/photo-1590457635676-e91b5d6f1fbf?auto=format&fit=crop&w=1920&q=80" 
                        alt="Bare Aluminium Foil" 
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
                            Universal Barrier Solution
                        </span>
                        <h1 className="text-6xl font-black font-headline text-black leading-tight mb-8">
                            Industrial <br />
                            <span className="text-blue-700 italic">Bare Aluminium</span>
                        </h1>
                        <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
                            The foundational starting point for the global converting industry. High-purity bare foil engineered for extreme barrier protection across Pharma, FMCG, and Industrial sectors.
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
                            The Conversion <span className="text-blue-700">Standard</span>
                        </h2>
                        <div className="space-y-6 text-sm text-slate-600 leading-loose">
                            <p>
                                Bare aluminium foil acts as the fundamental building block for secondary converters in the packaging sector. We process it to an incredibly high structural standard, ensuring a surface free from mill residues or macroscopic defects.
                            </p>
                            <p>
                                Whether your downstream process involves lamination with polymers, high-speed printing, or structural cold-forming, our foil guarantees consistent dead-fold characteristics and adherence. It is the ultimate barrier against light, oxygen, moisture, and bacteria.
                            </p>
                            <p className="p-6 bg-slate-50 border-l-4 border-blue-700 font-medium italic">
                                "Our bare foil provides a complete hermetic seal, extending the shelf life of pharmaceutical and food products significantly compared to alternative substrates."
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
                            src="https://images.unsplash.com/photo-1549419137-badd98bcdeef?auto=format&fit=crop&w=1000&q=80"
                            className="relative w-full aspect-[1.1/1] object-cover rounded-[2.5rem] shadow-2xl"
                            alt="Bare Aluminium Roll"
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
                                Technical <br /> <span className="text-blue-500 italic">Research</span>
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
                        <h2 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter mb-12">Key <span className="text-blue-700">Capabilities</span></h2>
                        <div className="space-y-4">
                            {[
                                { title: "Ultimate Barrier", desc: "Completely blocks light, oxygen, moisture, and bacteria.", icon: "shield" },
                                { title: "Dead-fold Characteristic", desc: "Maintains shape perfectly for rigid packaging formation.", icon: "architecture" },
                                { title: "Custom Precision", desc: "Supplied in master rolls or precision slit coils for industrial lines.", icon: "settings" },
                                { title: "Pharma Grade", desc: "Stringent hygiene protocols for medicinal blister backing.", icon: "medication" }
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
                        <h3 className="text-3xl md:text-4xl font-headline font-black mb-8 italic text-blue-500">Scale, Purity, and Supply Chain Dominance</h3>
                        <p className="text-xl text-slate-400 leading-loose">
                            Exporting thousands of metric tons globally, Shyam Metalics demonstrates complete dominance in the bare aluminium sector. Our integrated supply chain ensures that the purity of the metal is maintained from inception to final foil delivery.
                        </p>
                        <img src="https://images.unsplash.com/photo-1574621100236-d25b64dfd60e?auto=format&fit=crop&w=800&q=80" className="mt-12 rounded-2xl w-full h-48 object-cover opacity-50 contrast-125 shadow-2xl" alt="Global Supply" />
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
                            Our industrial foils are certified for pharmaceutical and food safety compliance by international bodies.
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
