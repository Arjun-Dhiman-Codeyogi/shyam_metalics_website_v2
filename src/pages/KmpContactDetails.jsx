import { motion } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

export default function KmpContactDetails() {
    const kmp = {
        name: "Birendra Kumar Jain",
        designation: "Company Secretary and Compliance Officer",
        phone: "+91-9748337000",
        email: "bkjain@shyamgroup.com",
        photo: "/birendra_kumar_jain_profile_1776795711605.png" // Using the generated image
    };

    return (
        <div className="py-26 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white relative overflow-hidden">
            
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[50vw] h-full bg-slate-100/50 skew-x-[-15deg] origin-top translate-x-[20%] -z-10" />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 max-w-[1440px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                        <span className="material-symbols-outlined text-[14px]">contact_page</span> KMP Details
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                        Executive <br /> <span className="text-blue-700 italic">Contact</span>
                    </h1>
                    <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                        Contact details of Key Managerial Personnel for compliance and institutional inquiries.
                    </p>
                </motion.div>
            </section>

            {/* Profile Section */}
            <section className="pb-32 px-6 max-w-[1440px] mx-auto">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden group"
                >
                    <div className="flex flex-col lg:flex-row">
                        
                        {/* Image Column */}
                        <div className="lg:w-2/5 relative overflow-hidden">
                            <motion.img 
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.8 }}
                                src={kmp.photo} 
                                alt={kmp.name}
                                className="w-full h-[400px] lg:h-[600px] object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                            <div className="absolute bottom-6 left-6 text-white lg:hidden">
                                <h2 className="text-3xl font-black font-headline uppercase">{kmp.name}</h2>
                                <p className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mt-1">{kmp.designation}</p>
                            </div>
                        </div>

                        {/* Details Column */}
                        <div className="flex-1 p-10 md:p-20 flex flex-col justify-center">
                            <div className="hidden lg:block mb-10">
                                <span className="text-blue-700 font-black text-sm uppercase tracking-[0.25em] mb-4 block">Key Managerial Personnel</span>
                                <h2 className="text-5xl lg:text-6xl font-black font-headline text-black uppercase leading-tight tracking-tighter">
                                    {kmp.name}
                                </h2>
                                <div className="h-2 w-24 bg-blue-700 mt-6" />
                            </div>

                            <div className="space-y-12">
                                {/* Designation */}
                                <div className="flex items-start gap-6 group/item">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/item:bg-blue-700 group-hover/item:text-white transition-all duration-300">
                                        <span className="material-symbols-outlined text-3xl">badge</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Designation</p>
                                        <p className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                                            {kmp.designation}
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-6 group/item">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/item:bg-blue-700 group-hover/item:text-white transition-all duration-300">
                                        <span className="material-symbols-outlined text-3xl">call</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Contact Number</p>
                                        <a href={`tel:${kmp.phone}`} className="text-xl md:text-2xl font-bold text-blue-700 hover:text-black transition-colors font-mono">
                                            {kmp.phone}
                                        </a>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-start gap-6 group/item">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/item:bg-blue-700 group-hover/item:text-white transition-all duration-300">
                                        <span className="material-symbols-outlined text-3xl">mail</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Email Address</p>
                                        <a href={`mailto:${kmp.email}`} className="text-xl md:text-2xl font-bold text-blue-700 hover:text-black transition-colors break-all">
                                            {kmp.email}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="mt-16 pt-10 border-t border-slate-100 flex items-center gap-4"
                            >
                                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Official Compliance Channel</span>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </section>

            <WaveCanvas height={200} flip={false} intensity={1.0} />
        </div>
    );
}
