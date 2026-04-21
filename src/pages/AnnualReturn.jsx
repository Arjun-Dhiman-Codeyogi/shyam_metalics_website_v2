import { motion } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const returns = [
    {
        title: "SMEL Annual Return F.Y 2024-2025",
        date: "01/04/2024",
        pdfUrl: "/dummy.pdf"
    },
    {
        title: "SMEL Annual Return F.Y 2023-2024",
        date: "01/04/2023",
        pdfUrl: "/dummy.pdf"
    },
    {
        title: "SMEL Annual Return F.Y 2022-2023",
        date: "01/04/2022",
        pdfUrl: "/dummy.pdf"
    },
    {
        title: "SMEL Annual Return F.Y 2021-2022",
        date: "01/04/2021",
        pdfUrl: "/dummy.pdf"
    },
    {
        title: "SMEL Annual Return F.Y 2020-2021",
        date: "01/04/2020",
        pdfUrl: "/dummy.pdf"
    }
];

export default function AnnualReturn() {
    return (
        <div className=" py-26 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">

            {/* Hero Section */}
            <section className="relative h-[50vh] md:h-[60vh] min-h-[400px] w-full overflow-hidden flex items-center">

                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full mt-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">account_balance</span> Investor Relations
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            Annual <br /> <span className="text-blue-700 italic">Return</span>
                        </h1>
                        <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                            Annual returns and related documents as per regulatory requirements. Review our continuous commitment to transparency.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-24 pb-10 px-6 max-w-[1440px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                            Regulatory <br /><span className="text-blue-700 font-black italic">Filings</span>
                        </h2>
                    </div>
                    <p className="text-slate-900 font-medium tracking-wide uppercase text-sm border-l-4 border-blue-700 pl-4">
                        Showing {returns.length} of {returns.length} documents
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {returns.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.01)] border-2 hover:border-slate-900 border-slate-100 flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(1,69,242,0.04)] transition-all duration-300 group overflow-hidden"
                        >
                            <div className="p-8 flex-1 relative">
                                {/* Watermark Icon */}
                                <div className="absolute right-[-20px] top-[-20px] opacity-[0.03] text-black group-hover:text-blue-700 group-hover:opacity-[0.05] transition-colors duration-500 pointer-events-none">
                                    <span className="material-symbols-outlined text-[180px]">description</span>
                                </div>

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300 shadow-sm shrink-0">
                                        <span className="material-symbols-outlined text-3xl">picture_as_pdf</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] block mb-1">
                                            Filing Date
                                        </span>
                                        <span className="text-black font-semibold text-sm">
                                            {item.date}
                                        </span>
                                    </div>
                                </div>

                                <h4 className="font-black text-2xl text-slate-800 uppercase tracking-tight leading-tight line-clamp-3 relative z-10">
                                    {item.title}
                                </h4>
                            </div>

                            <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-2 gap-3 relative z-20">
                                <a
                                    href={item.pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm tracking-wider uppercase hover:bg-slate-100 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                                    View
                                </a>
                                <a
                                    href={item.pdfUrl}
                                    download
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-700 text-white font-bold text-sm tracking-wider uppercase hover:bg-black hover:shadow-lg hover:shadow-blue-700/30 transition-all duration-300"
                                >
                                    <span className="material-symbols-outlined text-[18px]">download</span>
                                    Download
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
            <WaveCanvas height={200} flip={false} intensity={1.0} />
        </div>
    );
}
