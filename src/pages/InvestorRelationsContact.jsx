import { motion } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

export default function InvestorRelationsContact() {
    return (
        <div className="py-20 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">

            {/* Hero Section */}
            <section className="relative h-[50vh] md:h-[70vh] min-h-[300px] w-full overflow-hidden flex items-center">
                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full mt-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">support_agent</span> Contact Us
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            Investor <br /> <span className="text-blue-700 italic">Relations</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                            Official contact channels for retail investors and regulatory inquiries.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pb-20 mt-10 px-6 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

                    {/* Retail Investors Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-[40px] p-10 md:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col items-start"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-10">
                            <span className="material-symbols-outlined text-3xl">person</span>
                        </div>
                        <h2 className="text-sm font-black text-blue-700 uppercase tracking-[0.25em] mb-10">
                            For Retail Investors
                        </h2>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-black text-black uppercase mb-1">Birendra Kumar Jain</h3>
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Company Secretary & Compliance Officer</p>
                            </div>

                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-blue-700 mt-1">location_on</span>
                                <div className="text-slate-600 font-medium leading-relaxed">
                                    <p className="font-bold text-black mb-1">Investor Service Centre</p>
                                    <p>Shyam Metalics And Energy Limited</p>
                                    <p>P-19 (Plate No.: D-403), Taratala Road, CPT Colony</p>
                                    <p>Kolkata - 700088, West Bengal</p>
                                </div>
                            </div>

                            <div className="pt-4 space-y-4">
                                <a href="tel:+913365216521" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-700 group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined text-[20px]">call</span>
                                    </div>
                                    <span className="text-lg font-bold text-slate-900 font-mono">+91 33 6521 6521</span>
                                </a>
                                <a href="mailto:compliance@shyamgroup.com" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-700 group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined text-[20px]">mail</span>
                                    </div>
                                    <span className="text-lg font-bold text-slate-900 break-all">compliance@shyamgroup.com</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* KFin Technologies Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-black rounded-[40px] p-10 md:p-16 shadow-2xl flex flex-col items-start relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700/20 blur-[80px]" />

                        <div className="w-16 h-16 rounded-2xl bg-blue-700 text-white flex items-center justify-center mb-10 relative z-10">
                            <span className="material-symbols-outlined text-3xl">corporate_fare</span>
                        </div>
                        <h2 className="text-sm font-black text-blue-500 uppercase tracking-[0.25em] mb-10 relative z-10">
                            Registrar & Transfer Agent
                        </h2>

                        <div className="space-y-8 relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-white uppercase mb-1">KFin Technologies Ltd</h3>
                                <p className="text-blue-500/60 font-bold uppercase tracking-widest text-xs">Unit: Shyam Metalics and Energy Limited</p>
                            </div>

                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-blue-500 mt-1">location_on</span>
                                <div className="text-slate-400 font-medium leading-relaxed">
                                    <p>Selenium Tower B, Plot 31-32,</p>
                                    <p>Financial District, Nanakramguda</p>
                                    <p>Serilingampally Mandal</p>
                                    <p>Hyderabad - 500032, Telangana</p>
                                </div>
                            </div>

                            <div className="pt-4 space-y-4">
                                <a href="tel:18003094001" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined text-[20px]">headset_mic</span>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Toll Free Call Centre</p>
                                        <span className="text-xl font-bold text-white font-mono leading-none">1800 309 4001</span>
                                    </div>
                                </a>
                                <a href="mailto:einward.ris@kfintech.com" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined text-[20px]">mail</span>
                                    </div>
                                    <span className="text-lg font-bold text-white break-all">einward.ris@kfintech.com</span>
                                </a>
                                <a href="https://www.kfintech.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined text-[20px]">language</span>
                                    </div>
                                    <span className="text-lg font-bold text-white uppercase tracking-tighter">www.kfintech.com</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* KPRISM & Footer Note */}
                <div className="mt-16 grid grid-cols-1 gap-10">

                    {/* KPRISM Panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-blue-700 rounded-[40px] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12 text-white relative overflow-hidden"
                    >
                        <div className="absolute left-[-50px] top-[-50px] w-64 h-64 bg-white/10 rounded-full blur-[80px]" />

                        <div className="lg:w-1/3">
                            <div className="bg-white/20 p-4 rounded-3xl inline-block mb-6">
                                <span className="material-symbols-outlined text-5xl">smartphone</span>
                            </div>
                            <h2 className="text-4xl font-black font-headline uppercase leading-tight mb-2">KPRISM</h2>
                            <span className="text-blue-200 font-bold tracking-[0.2em] uppercase text-xs">Mobile Application</span>
                        </div>

                        <div className="lg:w-2/3 space-y-6">
                            <p className="text-xl md:text-2xl font-medium leading-relaxed">
                                Now you can download the mobile app and see your portfolios serviced by KFINTECH. Check dividend status, request annual reports, change address, update bank mandate and download standard forms.                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                {["Check Dividend Status", "Update Address", "Download Forms", "Bank Mandate"].map(feature => (
                                    <span key={feature} className="px-5 py-2 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Note Box */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-slate-100 rounded-[32px] p-8 border-l-8 border-blue-700"
                    >
                        <div className="flex items-start gap-6">
                            <span className="material-symbols-outlined text-blue-700 text-3xl">info</span>
                            <p className="text-slate-600 text-lg font-medium italic">
                                Please cite the <span className="font-bold text-black">folio numbers</span> (if you hold physical shares) or the <span className="font-bold text-black">DP ID and Client ID</span> (if holdings are dematerialized) in all your correspondence.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

        </div>
    );
}
