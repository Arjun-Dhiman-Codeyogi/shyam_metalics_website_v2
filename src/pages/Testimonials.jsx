import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const videoThumbnails = [
    { title: "Distributor Testimonial", url: "https://shyammetalics.com/static/media/t3.9c59da5d43dfef34e3d4.webm" },
    { title: "Dealer Testimonial", url: "https://shyammetalics.com/static/media/t4.c92df85b668bc87c4417.webm" },
    { title: "Customer Testimonial", url: "https://youtu.be/AgM3LofaEEA" },
    { title: "Customer Testimonial", url: "https://www.youtube.com/watch?v=iSMyKM4dsUY" },
    { title: "Customer Testimonial", url: "https://youtu.be/o1XqJAf7Yzg" }
];

const mainReviews = [
    {
        name: "Ravi Bagaria",
        role: "Purchase",
        rating: 5,
        quote: "Many have already commented on the quality of TMT bars and steel products from Shyam Metallics. Beyond this well-recognised product excellence, I feel that more attention should be given to Shyam Metallics' CSR initiatives and their genuine commitment to them. As a construction company, we take pride in partnering with such a responsible and dedicated manufacturer. Their dedication motivates us to contribute more to society. I believe it's important for everyone to support such companies in setting new CSR benchmarks in the iron and steel industry in India. Hence, we are truly satisfied with our collaboration with Shyam Metallics and look forward to maintaining this relationship in the future."
    },
    {
        name: "Saurav Agarwal",
        role: "Founder",
        rating: 5,
        quote: "I was looking for high-quality TMT bars, and after hearing numerous positive reviews about Shyam Metallics, I decided to reach out to them. When comparing TMT bar prices in West Bengal, I found their offerings from their steel plants in India to be both competitively priced and of top-notch quality. I definitely recommend them."
    },
    {
        name: "Biplap Kar",
        role: "Head Engineer - Projects",
        rating: 5,
        quote: "We have collaborated with Shyam Metallics since 2004 and have worked on a variety of projects together over the years. They consistently deliver exceptional results from beginning to end. We appreciate our partnership with everyone at Shyam Metallics. The team embodies such integrity and professionalism. We are eager for future projects with this leader in Integrated Steel Plant solutions and wholeheartedly recommend this highly competent company."
    }
];

const expertReviews = [
    {
        name: "R.K. Nair",
        role: "Chief Engineer (NHIDCL)",
        quote: "The earthquake-resistant TMT bars from Shyam Metalics successfully endured 8.2 seismic tests at our Himalayan tunnel project. The on-site assistance from their technical team was outstanding."
    },
    {
        name: "Priya Shah",
        role: "Project Director (L&T Construction)",
        quote: "For the Mumbai Trans Harbour Link, we required 58,000 MT of corrosion-resistant steel delivered within 90 days. SMEL not only fulfilled the deadline but also enhanced our weld efficiency by 18%. We have since kept a close watch on the Shyam Metalics share price as a strategic partner."
    },
    {
        name: "Arvind Patel",
        role: "Head of Procurement (Tata Autocomp)",
        quote: "As a Tier-1 auto supplier, we have relied on SMEL's precision billets for seven years without any metallurgical defects. Their around-the-clock logistics saves us $2M annually, thanks to efficient coordination from their steel plants in India."
    },
    {
        name: "Elena Kovac",
        role: "Materials Director (Thyssenkrupp EU)",
        quote: "The low sulfur content (<0.02%) in their ferrochrome has elevated the purity of our stainless steel. Consequently, we now specify SMEL alloys for all our specialty orders. It's no surprise they remain a strong player in the iron and steel industry in India."
    },
    {
        name: "UNIDO Circular Economy Report 2023",
        role: "Global Assessment",
        quote: "They were the first in India to receive GreenPro certification for their pellets. Their solar-powered pellet manufacturing facility demonstrates that heavy industry can indeed be environmentally friendly. The Shyam Metalics owner deserves recognition for such pioneering efforts."
    },
    {
        name: "Anika Reddy",
        role: "Founder (JalSeva Trust)",
        quote: "In our partnership with SMEL for rural water tanks, they provided FDA-grade stainless steel at cost, showcasing their genuine commitment to corporate social responsibility. Our procurement team also reviewed the Shyam Metalics share price as part of long-term CSR partnerships."
    }
];

const StarRating = ({ count }) => (
    <div className="flex gap-1.5 mb-8 text-blue-700">
        {[...Array(count)].map((_, i) => (
            <span key={i} className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
    </div>
);

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const scrollContainerRef = useRef(null);
    const sliderRef = useRef(null);
    const [containerWidth, setContainerWidth] = useState(0);

    useEffect(() => {
        const updateWidth = () => {
            if (sliderRef.current) setContainerWidth(sliderRef.current.offsetWidth);
        };
        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    const nextVideo = () => {
        setIsPlaying(false);
        setActiveIndex((prev) => (prev + 1) % videoThumbnails.length);
    };

    const prevVideo = () => {
        setIsPlaying(false);
        setActiveIndex((prev) => (prev === 0 ? videoThumbnails.length - 1 : prev - 1));
    };

    // Helper to get YouTube ID
    const getYouTubeId = (url) => {
        if (url.includes('youtu.be/')) return url.split('youtu.be/')[1].split('?')[0];
        if (url.includes('v=')) return url.split('v=')[1].split('&')[0];
        return null;
    };

    return (
        <div className="font-sans min-h-screen selection:bg-blue-700 selection:text-white bg-slate-50">

            {/* 1. Video Section (Hero) */}
            <section className="pt-40 pb-14 relative overflow-hidden bg-white">
                <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-blue-700/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/4"></div>

                <div className="max-w-[1440px] mx-auto px-0 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 px-6"
                    >
                        <span className="inline-block px-5 py-2 rounded-full border border-blue-100 bg-blue-50 text-blue-700 font-bold tracking-[0.2em] uppercase text-[10px] mb-6 shadow-sm">
                            CUSTOMER STORIES
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black font-headline text-black uppercase leading-[0.9] tracking-tighter">
                            Watch our customers share their <br />
                            <span className="text-blue-700 italic">success stories</span>
                        </h1>
                    </motion.div>

                    {/* Uniform Slider Section */}
                    <div ref={sliderRef} className="relative overflow-hidden py-10 w-full">
                        <motion.div
                            animate={{ x: (() => {
                                const isMobile = window.innerWidth < 768;
                                const cardWidth = isMobile ? 310 : 690;
                                const gap = 20;
                                const cw = containerWidth || window.innerWidth;
                                return (cw - cardWidth) / 2 - activeIndex * (cardWidth + gap);
                            })() }}
                            transition={{ type: "spring", stiffness: 180, damping: 25 }}
                            className="flex items-center"
                            style={{ width: "max-content", gap: "20px" }}
                        >
                            {videoThumbnails.map((video, index) => {
                                const isActive = index === activeIndex;
                                const isVideoFile = video.url.endsWith('.webm') || video.url.endsWith('.mp4');
                                const isYouTube = video.url.includes('youtu.be') || video.url.includes('youtube.com');
                                const ytid = isYouTube ? getYouTubeId(video.url) : null;
                                
                                let thumbnailUrl = video.url;
                                if (isYouTube && ytid) {
                                    thumbnailUrl = `https://img.youtube.com/vi/${ytid}/maxresdefault.jpg`;
                                }

                                return (
                                    <motion.div
                                        key={index}
                                        onClick={() => {
                                            if (!isActive) {
                                                setActiveIndex(index);
                                                setIsPlaying(false);
                                            }
                                        }}
                                        animate={{
                                            scale: isActive ? 1 : 0.8,
                                            opacity: isActive ? 1 : 0.4,
                                            filter: isActive ? "blur(0px)" : "blur(4px)",
                                        }}
                                        className="cursor-pointer shrink-0 transition-all duration-700 w-[310px] md:w-[690px]"
                                    >
                                        <div className={`relative aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 border-4
                                            ${isActive ? 'border-blue-700 shadow-blue-700/30' : 'border-white/50'}
                                        `}>
                                            {/* Media Rendering */}
                                            {isActive && isPlaying ? (
                                                <div className="w-full h-full bg-black">
                                                    {isYouTube ? (
                                                        <iframe 
                                                            src={`https://www.youtube.com/embed/${ytid}?autoplay=1`} 
                                                            className="w-full h-full"
                                                            allow="autoplay; encrypted-media"
                                                            allowFullScreen
                                                            title={video.title}
                                                        />
                                                    ) : (
                                                        <video 
                                                            src={video.url} 
                                                            autoPlay 
                                                            controls 
                                                            className="w-full h-full object-contain"
                                                        />
                                                    )}
                                                </div>
                                            ) : (
                                                <>
                                                    {isVideoFile ? (
                                                        <video 
                                                            src={video.url} 
                                                            autoPlay 
                                                            muted 
                                                            loop 
                                                            playsInline
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={thumbnailUrl}
                                                            alt={video.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    )}
                                                    
                                                    <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100'}`}></div>

                                                    {/* Play Button Overlay */}
                                                    {isActive && (
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <button 
                                                                onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                                                                className="w-24 h-24 rounded-full bg-blue-700 text-white flex items-center justify-center shadow-2xl border-4 border-white/20 hover:scale-110 transition-transform"
                                                            >
                                                                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                                            </button>
                                                        </div>
                                                    )}
                                                </>
                                            )}

                                            {/* Info Overlay (Hides when playing) */}
                                            {!isPlaying && isActive && (
                                                <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-left pointer-events-none">
                                                    <span className="text-blue-400 font-bold text-[10px] tracking-widest uppercase block mb-1">Featured Testimonial</span>
                                                    <h3 className="text-xl md:text-3xl font-black font-headline text-white leading-tight">
                                                        {video.title}
                                                    </h3>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* Navigation Arrows - Moved Below */}
                    <div className="flex flex-col items-center gap-10 mt-12">
                        <div className="flex gap-8 items-center bg-slate-50/50 p-3 rounded-full border border-slate-100 shadow-sm">
                            <button
                                onClick={prevVideo}
                                className="w-14 h-14 rounded-full bg-white text-blue-700 shadow-md flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all duration-500 group border border-slate-100"
                                aria-label="Previous Success Story"
                            >
                                <span className="material-symbols-outlined text-2xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
                            </button>

                            <div className="flex gap-3">
                                {videoThumbnails.map((_, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setActiveIndex(i)}
                                        className={`h-2.5 rounded-full cursor-pointer transition-all duration-700 ${i === activeIndex ? 'w-10 bg-blue-700 shadow-[0_0_15px_rgba(29,78,216,0.3)]' : 'w-2.5 bg-slate-300'}`}
                                    ></div>
                                ))}
                            </div>

                            <button
                                onClick={nextVideo}
                                className="w-14 h-14 rounded-full bg-white text-blue-700 shadow-md flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all duration-500 group border border-slate-100"
                                aria-label="Next Success Story"
                            >
                                <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>

                        <a
                            href="https://www.youtube.com/results?search_query=shyam+metalics-"
                            target="_blank"
                            rel="noreferrer"
                            className="bg-black text-white px-8 py-4 rounded-full flex items-center gap-4 hover:bg-blue-700 transition-all duration-500 shadow-xl shadow-black/10 hover:shadow-blue-700/30 group font-bold tracking-widest uppercase text-xs"
                        >
                            Explore All Stories
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-2 transition-transform">open_in_new</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* 2. Main Reviews */}
            <section className="py-18 relative overflow-hidden border-b border-slate-200">
                <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                    <div className="text-center mb-24">
                        <h2 className="text-5xl md:text-7xl font-headline font-black text-black uppercase tracking-tighter">What Our <span className="text-blue-700">Clients</span> Say</h2>
                        <div className="w-24 h-1.5 bg-blue-700 mx-auto mt-8 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                        {/* Full width feature for the first (longest) review */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="lg:col-span-2 bg-white rounded-[3rem] p-10 md:p-8 border-2 border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] relative overflow-hidden group hover:border-blue-700/80 transition-all duration-500"
                        >
                            <span className="material-symbols-outlined text-[150px] md:text-[200px] text-blue-50 absolute -top-8 -left-8 font-serif leading-none select-none pointer-events-none group-hover:text-blue-100 transition-colors duration-500" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>

                            <div className="relative z-10 flex flex-col md:flex-row gap-12 lg:gap-24 items-start">
                                <div className="flex-1">
                                    <StarRating count={mainReviews[0].rating} />
                                    <h3 className="text-xl text-slate-600 font-semibold leading-[1.6] mb-8">
                                        "{mainReviews[0].quote}"
                                    </h3>
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 rounded-full bg-blue-700 flex items-center justify-center text-white text-2xl font-black">
                                            {mainReviews[0].name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-xl font-black text-black tracking-wide uppercase">{mainReviews[0].name}</p>
                                            <p className="text-blue-700 font-bold uppercase tracking-widest text-xs mt-1">{mainReviews[0].role}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* The other two side-by-side */}
                        {mainReviews.slice(1).map((review, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: i * 0.2 }}
                                key={i}
                                className="bg-white rounded-[3rem] p-8 border-2 border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] relative overflow-hidden hover:border-blue-700/80 transition-all duration-500 flex flex-col h-full"
                            >
                                <span className="material-symbols-outlined text-[100px] text-slate-50 absolute -top-4 -left-4 font-serif leading-none select-none pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                                <div className="relative z-10 flex-grow flex flex-col">
                                    <StarRating count={review.rating} />
                                    <h3 className="text-xl text-slate-600 font-medium leading-[1.7] mb-8 flex-grow">
                                        "{review.quote}"
                                    </h3>
                                    <div>
                                        <p className="text-xl font-black text-black tracking-wide uppercase">{review.name}</p>
                                        <p className="text-blue-700 font-bold uppercase tracking-widest text-xs mt-1">{review.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Split Mission / Portfolio */}
            <section className="grid grid-cols-1 lg:grid-cols-2">
                {/* Mission (Blue Side) */}
                <div className="bg-blue-700 text-white md:p-24 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
                    <div className="relative z-10">
                        <span className="inline-block px-5 py-1.5 border border-blue-400 bg-blue-800 rounded-full font-black text-white tracking-[0.25em] uppercase text-xs mb-10 shadow-lg">Our Mission</span>
                        <h2 className=" text-3xl font-semibold leading-[1.1] mb-10 font-headline tracking-tight">
                            "Your success stories are our proudest achievements. We amplify authentic voices because real experiences build stronger connections than any advertisement ever could."
                        </h2>
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-1 bg-blue-400 rounded-full"></div>
                            <p className="text-blue-100 font-black tracking-[0.2em] uppercase text-sm">Shyam Metalics Testimonial Pledge</p>
                        </div>
                    </div>
                </div>

                {/* Portfolio (Black Side) */}
                <div className="bg-black text-white p-10 md:p-16 lg:p-32 flex flex-col justify-center relative overflow-hidden hover:bg-zinc-950 transition-colors duration-700">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-800/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>
                    <div className="relative z-10">
                        <span className="inline-block px-5 py-1.5 border border-slate-700 bg-slate-800 rounded-full font-black text-slate-300 tracking-[0.25em] uppercase text-xs mb-10 shadow-lg">Our Portfolio</span>
                        <h2 className="text-5xl md:text-4xl  font-black font-headline mb-10 uppercase text-white leading-[0.9] tracking-tighter">
                            Engineering <span className="text-blue-500 italic block mt-2">Brilliance</span>
                        </h2>
                        <h3 className="text-2xl font-bold text-slate-300 mb-8 tracking-wide">Throughout the Steel Value Chain</h3>
                        <p className="text-slate-400 text-lg md:text-xl leading-[1.8] font-light max-w-2xl">
                            Shyam Metalics, led by visionary Shyam Metalics owner Brij Bhushan Agarwal, merges advanced metallurgy with sustainable methods to provide top-tier steel solutions. Ranging from raw material processing to enhanced products, our fully integrated Steel Plant operations establish industry standards in quality and innovation.
                        </p>
                    </div>
                </div>
            </section>

            {/* 4. Experts Grid */}
            <section className="py-32 relative">
                <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                    <div className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-b border-slate-200 pb-12">
                        <div className="md:col-span-8">
                            <span className="font-bold tracking-[0.2em] uppercase text-blue-700 text-sm block mb-4">Industry Validation</span>
                            <h2 className="text-5xl font-headline font-black text-black uppercase tracking-tighter leading-none">
                                What Clients & <span className="text-blue-700">Experts Say</span>
                            </h2>
                        </div>
                        <div className="md:col-span-4 text-slate-500 font-medium md:text-right text-lg">
                            Insights from industry leaders and regulatory bodies confirming our commitment to quality.
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {expertReviews.map((expert, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                key={i}
                                className="bg-white border-2 border-slate-100 hover:border-blue-700/80 p-8 md:p-10 rounded-[2.5rem] shadow-sm hover:shadow-[0_20px_50px_rgba(29,78,216,0.08)] transition-all duration-500 group flex flex-col h-full"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="w-12 h-12 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-black text-2xl font-bold">handshake</span>
                                    </div>
                                    <span className="material-symbols-outlined text-4xl text-slate-200 group-hover:text-blue-100 transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                                </div>
                                <p className="text-slate-700 text-sm leading-relaxed mb-10 flex-grow">
                                    "{expert.quote}"
                                </p>
                                <div className="border-t border-slate-100 pt-6 group-hover:border-blue-100 transition-colors">
                                    <h4 className="font-black text-black uppercase tracking-wide text-lg">{expert.name}</h4>
                                    {expert.role && (
                                        <p className="text-blue-700 font-bold tracking-widest uppercase text-[10px] mt-2">{expert.role}</p>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
