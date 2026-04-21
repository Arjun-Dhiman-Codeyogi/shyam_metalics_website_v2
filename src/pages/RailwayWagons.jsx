import { motion } from 'framer-motion';

const facts = [
    { title: "Wagon Types", subtitle: "BOXN-HL & BCACM", detail: "Heavy-load specialized wagons engineered for extreme freight", icon: "train" },
    { title: "Capacity", subtitle: "70+ Tonnes/Wagon", detail: "Maximizing material transport volumes efficiently", icon: "scale" },
    { title: "Certifications", subtitle: "RDSO Certified", detail: "Meeting stringent Indian Railways safety parameters", icon: "verified" },
    { title: "Design Core", subtitle: "High Tensile Steel", detail: "Using proprietary metallurgical grades to prevent wear", icon: "hardware" },
    { title: "Logistics", subtitle: "Supply Chain", detail: "Seamless inter-state raw material transit integration", icon: "route" },
    { title: "Manufacturing", subtitle: "In-House Casting", detail: "Complete end-to-end component traceability", icon: "precision_manufacturing" }
];

const features = [
    { icon: "conveyor_belt", title: "Heavy Foundry Casting", desc: "Our massive foundry capacity produces advanced bogies and couplers for the wagons internally." },
    { icon: "verified_user", title: "RDSO Alignment", desc: "Designed, engineered, and certified strictly by the RDSO (Research Designs & Standards Organisation)." },
    { icon: "balance", title: "Optimized Payload Ratio", desc: "Use of specialized alloys minimizes the wagon's tare weight to increase freight carrying capability." },
    { icon: "network_check", title: "Reduced Transit Bottlenecks", desc: "Private wagon ownership ensures Shyam Metalics never faces raw material shortages due to logistics." },
    { icon: "shield", title: "Corrosion Resistance", desc: "Treated with premium heavy-duty marine-grade coatings ensuring longevity regardless of the climate." },
    { icon: "settings", title: "Modular Serviceability", desc: "Designed for immediate heavy-repair turnarounds, reducing offline period during maintenance cycles." }
];

const highlights = [
    { title: "Strategic Logistics Control", desc: "Operating a privately owned fleet of Boxn-style wagons protects us from standard freight shortages and fluctuating availability." },
    { title: "Material Traceability", desc: "Because we cast our own wheels, axles, and bogies, the structural integrity of the wagons mirrors the quality of our primary steel products." },
    { title: "Vertical Integration Milestone", desc: "Constructing railway logistics vehicles marks an evolution from simple alloy producer to integrated heavy transportation engineer." }
];

const certificates = [
    "ISO 9001 - SMEL",
    "ISO 14001 - SMEL",
    "RDSO - TYPE A",
    "RDSO - TYPE B",
    "ISO 9001:2015 - Shyam SEL",
    "ISO 14001:2015 - Shyam SEL",
    "AAR Compliant",
    "G105 Approval"
];

const related = [
    { title: "Captive Power", desc: "Integrated power generation solutions for industrial applications and energy independence.", path: "/captive-power" },
    { title: "Renewable Power", desc: "Sustainable energy solutions spanning 20 MW of solar and wind installations.", path: "/renewable-power" }
];

export default function RailwayWagons() {
    return (
        <div className="bg-white min-h-screen font-sans selection:bg-blue-700 selection:text-white">



            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] min-h-[500px] w-full bg-black overflow-hidden flex items-center">
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "easeOut" }}
                    src="data:image/webp;base64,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"
                    alt="Railway Wagons Logistics"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[0.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/50 to-black/90"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>

                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-blue-700 text-white font-black text-[10px] tracking-widest uppercase mb-6">
                            <span className="material-symbols-outlined text-[14px]">train</span> Logistics Division
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-white leading-[1.1] mb-8 uppercase tracking-tighter">
                            Engineered for <br /> <span className="text-blue-500 italic">Heavy Transit</span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Main Intro Body */}
            <section className="py-24 px-6 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left Text */}
                    <div className="lg:col-span-7">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-xl md:text-2xl text-slate-800 font-medium leading-relaxed mb-8"
                        >
                            Advanced wagon manufacturing signifies Shyam Metalics' transition into heavy infrastructure engineering, built specifically for massive industrial freight demands.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-slate-600 leading-loose mb-8 text-lg"
                        >
                            Built entirely using our internally manufactured high-tensile steel, these BOXN-HL and BCACM heavy haulers are designed to withstand the brutal cyclic loading patterns of iron ore, coal, and metallurgical transit. By controlling the exact alloy chemistry inside our own foundries, we can construct wagons with an optimized lighter tare weight while retaining immensely high gross payload capacities.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-600 leading-loose text-lg"
                        >
                            Approved tightly under RDSO (Research Designs and Standards Organisation) specifications, every unit passing off the assembly floor demonstrates the apex of Indian heavy manufacturing prowess, bridging raw material extraction sites directly to our blast furnaces entirely within our own controlled logistics web.
                        </motion.p>
                    </div>

                    {/* Right Image Grid */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full min-h-[400px]">
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            src="https://images.unsplash.com/photo-1541888085-36427301c23f?auto=format&fit=crop&w=800&q=80"
                            className="w-full h-full object-cover rounded-3xl"
                        />
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=800&q=80"
                            className="w-full h-[80%] pt-[20%] object-cover rounded-3xl"
                        />
                    </div>
                </div>
            </section>

            {/* Detailed Manifesto */}
            <section className="py-24 px-6 bg-black text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 blur-3xl pointer-events-none">
                    <div className="w-[800px] h-[800px] bg-blue-700 rounded-full blur-[100px] absolute -top-40 -left-40"></div>
                </div>
                <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <span className="material-symbols-outlined text-blue-500 text-6xl mb-6">format_quote</span>
                        <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light font-headline tracking-tighter text-slate-200">
                            Controlling logistics eliminates uncertainty. By owning the fleet, we own our delivery timeline.
                        </p>
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            Our robust manufacturing capability isn't just about shaping steel, but about solving massive macro-economic puzzles like material transport. Developing these wagons in-house demonstrates a profound engineering maturity. They are built tough, designed entirely to survive the abrasive nature of metallurgical raw materials.
                        </p>
                        <p className="text-blue-400 font-bold text-lg leading-relaxed">
                            We cast our own bogies, we forge our own axles, and we roll our own structural plates. This is the definition of complete, uncompromising industrial integration.
                        </p>
                    </div>
                </div>
            </section>

            {/* Facts Grid */}
            <section className="py-24 px-6 max-w-[1440px] mx-auto bg-white">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-black">A Commitment in Numbers</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {facts.map((fact, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-slate-50 border-2 border-slate-100 p-8 rounded-[2rem] hover:border-blue-700 hover:shadow-2xl transition-all duration-500 group"
                        >
                            <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-700 group-hover:text-white transition-all duration-500">
                                <span className="material-symbols-outlined text-3xl">{fact.icon}</span>
                            </div>
                            <h3 className="text-2xl font-black text-black uppercase tracking-tight mb-2">{fact.title}</h3>
                            <h4 className="text-blue-700 font-bold tracking-widest text-xs uppercase mb-4">{fact.subtitle}</h4>
                            <p className="text-slate-600 font-medium">{fact.detail}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Key Features & Highlights Split */}
            <section className="py-24 px-6 bg-slate-50 border-t border-slate-200">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Features List */}
                    <div className="lg:col-span-7">
                        <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black mb-12">Key Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {features.map((feat, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shrink-0 shadow-sm text-blue-700">
                                        <span className="material-symbols-outlined">{feat.icon}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-black mb-2">{feat.title}</h4>
                                        <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Highlights Accordion/Stack */}
                    <div className="lg:col-span-5 bg-black p-10 md:p-14 rounded-[3rem] shadow-2xl text-white">
                        <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter mb-12"><span className="text-blue-500">Highlights</span></h2>
                        <div className="flex flex-col gap-8 text-left">
                            {highlights.map((hl, i) => (
                                <div key={i} className="border-b border-white/20 pb-8 last:border-0 last:pb-0">
                                    <h4 className="text-xl font-bold uppercase tracking-tight mb-4text-white mb-3">{hl.title}</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{hl.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Certified Excellence Custom Slider */}
            <section className="py-32 px-6 max-w-[1440px] mx-auto overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-black">Certified <br /><span className="text-blue-700 font-light italic">Excellence</span></h2>
                    </div>
                    <p className="text-slate-500 max-w-sm md:text-right font-medium">
                        We adhere strictly to global engineering standards and critical railway compliance protocols.
                    </p>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-12 pt-4 hide-scrollbar snap-x px-4 -mx-4 cursor-grab active:cursor-grabbing">
                    {certificates.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="min-w-[280px] md:min-w-[320px] h-[400px] bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col snap-center hover:-translate-y-3 transition-transform duration-500 group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 flex items-center justify-center opacity-5">
                                <span className="material-symbols-outlined text-[200px]">workspace_premium</span>
                            </div>

                            <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative z-10 bg-gradient-to-b from-white via-white to-transparent">
                                <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-3xl">verified</span>
                                </div>
                                <span className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-2 text-[10px]">Certificate of Approval</span>
                                <h4 className="font-black text-2xl text-slate-800 uppercase tracking-wider mb-4 leading-tight">{cert.split(' - ')[0]}</h4>
                                <p className="text-blue-700 font-bold tracking-widest uppercase text-xs">{cert.split(' - ')[1] || 'Shyam Metalics'}</p>
                            </div>

                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-700 hover:bg-black text-white p-6 flex flex-col gap-2 rounded-b-3xl transition-all duration-300 relative z-20 group-hover:py-8"
                            >
                                <div className="flex items-center justify-between w-full">
                                    <span className="font-black text-sm tracking-widest uppercase">View Certificate</span>
                                    <span className="material-symbols-outlined text-white transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform">arrow_outward</span>
                                </div>
                                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-2">
                                    <div className="w-0 h-full bg-white group-hover:w-full transition-all duration-700 ease-out"></div>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Related Products */}
            <section className="py-24 px-6 bg-black text-white rounded-t-[3rem] mt-12">
                <div className="max-w-[1440px] mx-auto">
                    <h2 className="text-sm font-bold tracking-widest uppercase text-slate-500 mb-12">Related Offerings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {related.map((prod, i) => (
                            <a key={i} href={prod.path} className="group block border-b border-white/20 pb-8 hover:border-blue-500 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-3xl md:text-5xl font-black font-headline uppercase leading-none text-white group-hover:text-blue-500 transition-colors">{prod.title}</h3>
                                    <span className="material-symbols-outlined text-4xl text-slate-500 group-hover:text-blue-500 group-hover:rotate-45 transition-all">arrow_outward</span>
                                </div>
                                <p className="text-slate-400 font-medium max-w-md group-hover:text-slate-300 transition-colors">{prod.desc}</p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
