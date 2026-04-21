import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const resultsData = [
    { title: "Q3. UNAUDITED RESULT (Quarter ended December,2025 )", date: "24/01/2026", pdfUrl: "/dummy.pdf" },
    { title: "Q2. UNAUDITED RESULT (Quarter ended September,2025 )", date: "30/09/2025", pdfUrl: "/dummy.pdf" },
    { title: "Q1. UNAUDITED RESULT (Quarter ended June 2025 )", date: "22/07/2025", pdfUrl: "/dummy.pdf" },
    { title: "Q4. Audited Financial Results – 31.03.2025", date: "09/05/2025", pdfUrl: "/dummy.pdf" },
    { title: "Q3. UNAUDITED RESULT (Quarter ended December 2024)", date: "28/01/2025", pdfUrl: "/dummy.pdf" },
    { title: "Q2. UNAUDITED RESULT (Quarter ended September 2024)", date: "07/11/2024", pdfUrl: "/dummy.pdf" },
    { title: "Q1. UNAUDITED RESULT (Quarter ended June 2024)", date: "30/07/2024", pdfUrl: "/dummy.pdf" },
    { title: "Q4. AUDITED Financial Results (Quarter & Year Ended 31st March, 2024)", date: "14/05/2024", pdfUrl: "/dummy.pdf" },
    { title: "Q3. UNAUDITED RESULT (Quarter ended December 2023)", date: "30/01/2024", pdfUrl: "/dummy.pdf" },
    { title: "Q2. UNAUDITED RESULT (Quarter ended September 2023)", date: "10/11/2023", pdfUrl: "/dummy.pdf" },
    { title: "Q1. UNAUDITED RESULT (Quarter ended June 2023)", date: "27/07/2023", pdfUrl: "/dummy.pdf" },
    { title: "Q4. AUDITED RESULT (Quarter ended March 2023)", date: "24/05/2023", pdfUrl: "/dummy.pdf" },
    { title: "Q3. UNAUDITED RESULT (Quarter ended December 2022 )", date: "14/02/2023", pdfUrl: "/dummy.pdf" },
    { title: "Q2. UNAUDITED RESULT (Quarter ended September 2022 )", date: "09/11/2022", pdfUrl: "/dummy.pdf" },
    { title: "Q1. UNAUDITED RESULT (Quarter ended June 2022 )", date: "02/08/2022", pdfUrl: "/dummy.pdf" },
    { title: "Q4.AUDITED RESULT (Quarter ended March 2022)", date: "18/05/2022", pdfUrl: "/dummy.pdf" },
    { title: "Q3. UNAUDITED RESULT (Quarter ended December 2021 )", date: "09/02/2022", pdfUrl: "/dummy.pdf" },
    { title: "02. UNAUDITED RESULT (Quarter ended September 2021 )", date: "08/11/2021", pdfUrl: "/dummy.pdf" },
    { title: "Q1. UNAUDITED RESULT (Quarter ended June 2021 )", date: "20/07/2021", pdfUrl: "/dummy.pdf" }
];

export default function FinancialResults() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredResults = resultsData.filter(result => 
        result.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        result.date.includes(searchTerm)
    );

    return (
        <div className="py-26 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">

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
                            Financial <br /> <span className="text-blue-700 italic">Results</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                            Financial results and announcements as per regulatory requirements. Stay updated with our quarterly and annual performance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-24 pb-10 px-6 max-w-[1440px] mx-auto min-h-[60vh]">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                            Quarterly <br /><span className="text-blue-700 font-black italic">Announcements</span>
                        </h2>
                    </div>

                    {/* Search Bar & Counter */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-80 group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-700 transition-colors">
                                <span className="material-symbols-outlined text-[20px]">search</span>
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-11 pr-4 py-3.5 bg-white border-2 border-slate-200 rounded-2xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-700/10 transition-all shadow-sm group-hover:border-slate-300"
                                placeholder="Search documents..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button 
                                    onClick={() => setSearchTerm('')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[18px]">close</span>
                                </button>
                            )}
                        </div>
                        <p className="text-slate-900 font-medium tracking-wide border-l-4 border-blue-700 pl-3 md:pl-0 md:border-l-0 md:border-r-4 md:pr-3 text-sm flex items-center gap-2">
                             Showing <span className="text-blue-700 font-bold">{filteredResults.length}</span> of {resultsData.length} documents
                        </p>
                    </div>
                </div>

                {filteredResults.length > 0 ? (
                    <motion.div 
                        layout 
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {filteredResults.map((item, index) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    key={item.title}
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

                                        <h4 className="font-bold text-xl text-slate-800 tracking-tight leading-tight line-clamp-3 relative z-10 group-hover:text-black transition-colors">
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
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="w-full py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl border-2 border-slate-100 border-dashed"
                    >
                        <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No documents found</h3>
                        <p className="text-slate-500">We couldn't find any financial results matching "{searchTerm}".</p>
                        <button 
                            onClick={() => setSearchTerm('')} 
                            className="mt-6 px-6 py-2.5 bg-blue-50 text-blue-700 font-bold tracking-wide uppercase text-sm rounded-xl hover:bg-blue-100 transition-colors"
                        >
                            Clear Search
                        </button>
                    </motion.div>
                )}
            </section>
            
            <WaveCanvas height={200} flip={false} intensity={1.0} />
        </div>
    );
}
