import { motion } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const attendees = [
    { name: "Mr. Shashi Kumar", attendance: "Yes", progFY: "2", progCum: "4", hoursFY: "2", hoursCum: "8" },
    { name: "Mr. Nand Gopal Khaitan", attendance: "Yes", progFY: "2", progCum: "4", hoursFY: "2", hoursCum: "8" },
    { name: "Mr. Chandra Shekhar Verma", attendance: "Yes", progFY: "2", progCum: "2", hoursFY: "2", hoursCum: "4" },
    { name: "Mr. Kishan Gopal Baldwa", attendance: "Yes", progFY: "2", progCum: "8", hoursFY: "2", hoursCum: "16" },
    { name: "Mr. Malay Kumar De", attendance: "Yes", progFY: "2", progCum: "4", hoursFY: "2", hoursCum: "8" },
    { name: "Ms. Rajni Mishra", attendance: "Yes", progFY: "2", progCum: "8", hoursFY: "2", hoursCum: "16" }
];

export default function FamiliarizationProgramme() {
    return (
        <div className="py-20 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">

            {/* Hero Section */}
            <section className="relative h-[50vh] md:h-[60vh] min-h-[400px] w-full overflow-hidden flex items-center">

                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full mt-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-5xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">school</span> Independent Directors
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            Familiarisation <br /> <span className="text-blue-700 italic">Programme</span>
                        </h1>
                        <div className="flex flex-col gap-1 text-slate-500 text-sm font-medium border-l border-blue-700/30 pl-6">
                            <p>SHYAM METALICS AND ENERGY LIMITED</p>
                            <p>CIN: L40101WB2002PLC095491</p>
                            <p>Regd. Off: Trinity Tower, 7th Floor, 83 Topsia Road, Kolkata-700 046</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24 px-6 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Left Side: Preamble & Objectives */}
                    <div className="lg:col-span-12 space-y-20">

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-200 p-10 md:p-16 rounded-[40px] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12"
                        >
                            <div className="md:w-1/2">
                                <h2 className="text-xl font-black text-blue-700 uppercase tracking-[0.2em] mb-6">01. Preamble</h2>
                                <p className="text-slate-600 text-lg leading-relaxed italic font-medium">
                                    "In accordance with Regulation 25(7) read with Regulation 46(2) of the SEBI (LODR) Regulations, 2015, the Company familiarizes independent directors with their roles, responsibilities, and company operations."
                                </p>
                            </div>
                            <div className="md:w-1/2 bg-slate-50 p-10 rounded-3xl border border-slate-100">
                                <h2 className="text-xl font-black text-slate-900 uppercase tracking-[0.2em] mb-6">02. Purpose & Objective</h2>
                                <p className="text-slate-500 leading-relaxed text-lg">
                                    The familiarization programme helps internalize the Company’s business insights, effectively contributing to decision-making at Board and Committee meetings.
                                </p>
                            </div>
                        </motion.div>

                        {/* Process Overview */}
                        <div className="space-y-12 px-4">
                            <div className="flex items-center gap-4 mb-12">
                                <div className="h-[2px] w-12 bg-blue-700"></div>
                                <h2 className="text-4xl font-black font-headline uppercase tracking-tighter text-black">Process Overview</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="group"
                                >
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center font-black text-lg group-hover:bg-blue-700 transition-colors">A</div>
                                        <h3 className="text-2xl font-bold text-black uppercase tracking-tight">Induction for New Directors</h3>
                                    </div>
                                    <ul className="space-y-6 text-slate-500 text-lg leading-relaxed border-l-2 border-slate-100 pl-8">
                                        <li><strong className="text-slate-900 block mb-1">Appointment Letters:</strong> Incorporating roles, duties, tenure, evaluation, and D&O liability insurance.</li>
                                        <li><strong className="text-slate-900 block mb-1">Structured Induction:</strong> Orientation including interactive sessions with executive directors and plant visits.</li>
                                        <li><strong className="text-slate-900 block mb-1">Induction Kit:</strong> Presentations on Company details, subsidiaries, Code of Conduct, and internal policies.</li>
                                    </ul>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="group"
                                >
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center font-black text-lg group-hover:bg-blue-700 transition-colors">B</div>
                                        <h3 className="text-2xl font-bold text-black uppercase tracking-tight">Regular Modules</h3>
                                    </div>
                                    <ul className="space-y-6 text-slate-500 text-lg leading-relaxed border-l-2 border-slate-100 pl-8">
                                        <li><strong className="text-slate-900 block mb-1">Business Presentations:</strong> board meetings updates on strategy, operations, vision, and mission.</li>
                                        <li><strong className="text-slate-900 block mb-1">Information Access:</strong> Complete access for directors to any information relating to the Company.</li>
                                        <li><strong className="text-slate-900 block mb-1">Regulatory Updates:</strong> Prompt updates on SEBI regulations, Companies Act, and other developments.</li>
                                        <li><strong className="text-slate-900 block mb-1">Interactive Freedom:</strong> Freedom to interact with management at any time based on need-based training.</li>
                                    </ul>
                                </motion.div>
                            </div>
                        </div>

                        {/* Table Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="pt-10"
                        >
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                                        Attendance <br /><span className="text-blue-700 italic">Financial Year 2024-25</span>
                                    </h2>
                                </div>
                                <div className="px-6 py-3 bg-blue-100 text-blue-700 rounded-2xl font-bold text-sm tracking-widest uppercase">
                                    Last Updated: 9.05.2025
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-[32px] border-4 border-black shadow-2xl bg-black">
                                <div className="overflow-x-auto overflow-y-hidden">
                                    <table className="w-full text-left border-collapse min-w-[1000px]">
                                        <thead>
                                            <tr className="bg-black text-white">
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10">Name of Independent Director</th>
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10 text-center">Date & Attendance</th>
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10 text-center">Programmes (FY 24-25)</th>
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10 text-center">Cumulative (Till Date)</th>
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10 text-center">Hours Spent (FY 24-25)</th>
                                                <th className="p-8 font-black uppercase text-xs tracking-widest border-b border-white/10 text-center">Cumulative Hours</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {attendees.map((director, idx) => (
                                                <motion.tr
                                                    key={director.name}
                                                    whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                                                    className="group transition-colors"
                                                >
                                                    <td className="p-8 text-white font-bold text-lg">{director.name}</td>
                                                    <td className="p-8 text-center">
                                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-lg text-sm font-bold">
                                                            9.05.2025 <span className="bg-green-400 w-1.5 h-1.5 rounded-full pulse"></span> Yes
                                                        </div>
                                                    </td>
                                                    <td className="p-8 text-center text-slate-300 font-mono text-xl">{director.progFY}</td>
                                                    <td className="p-8 text-center text-slate-300 font-mono text-xl">{director.progCum}</td>
                                                    <td className="p-8 text-center text-blue-400 font-mono text-xl font-bold">{director.hoursFY}</td>
                                                    <td className="p-8 text-center text-blue-400 font-mono text-xl font-bold">{director.hoursCum}</td>
                                                </motion.tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>

                        {/* PDF Download Section */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-blue-700 rounded-[40px] p-8 md:p-12 text-center text-white relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-5xl font-black font-headline uppercase mb-6">Direct Document Access</h2>
                                <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                                    Access the complete Familiarisation Programme report for the Financial Year 2024-25 in digital format.
                                </p>
                                <a
                                    href="https://shyammetalics.com/static/media/familiarisation-programme_2024-25.153a9c1a4002c9e440f8.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-4 bg-white text-blue-700 px-10 py-4 rounded-2xl font-black text-sm tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300 shadow-xl hover:-translate-y-2"
                                >
                                    <span className="material-symbols-outlined">description</span>
                                    Download Full PDF Report
                                </a>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>


            <style jsx>{`
                .pulse {
                    animation: pulse-animation 2s infinite;
                }
                @keyframes pulse-animation {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
                }
            `}</style>
        </div>
    );
}
