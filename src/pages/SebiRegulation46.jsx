import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const sebiData = [
    { title: "Details of Business", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Memorandum of Association and Articles of Association", date: "01/12/2025", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Brief Profile of Board of Directors including Directorship and Full-time Positions in Body Corporates", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Terms of Appointment of Independent Directors", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Composition of various committees of board of directors", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Code of conduct of board of directors and senior management personnel", date: "01/12/2025", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Details of establishment of vigil mechanism/Whistle Blower policy", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Policy on dealing with related party transactions", date: "01/12/2025", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Policy for determining ‘material’ subsidiaries", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Details of familiarization programmes imparted to directors", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Email address for grievance redressal and other relevant details", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Contact information of the designated officials responsible for assisting and handling investor grievances", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Notice of meeting of the Board of Directors where financial results shall be discussed", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Financial results approved at the Board Meeting", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Complete copy of the Annual Report including Balance Sheet, Profit and Loss Account, Directors’ Report, Corporate Governance Report, etc.", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Shareholding Pattern", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Schedule of analyst or institutional investor meet", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Presentations made to analysts or institutional investors", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Audio or video recordings of post-earnings/quarterly calls", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Transcripts of post-earnings/quarterly calls", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Items under sub-regulation (1) of Regulation 47", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "All credit ratings obtained for outstanding instruments", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Separate audited financial statements of each subsidiary of the listed entity in respect of a relevant financial year", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Secretarial Compliance Report", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Policy for determination of materiality of events/information", date: "01/12/2025", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Contact details of Key Managerial Personnel authorized for determining materiality of events/information", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Dividend Distribution Policy", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "Annual Return", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Disclosure required under Regulation 30(8)", date: "", pdfUrl: "/dummy.pdf", hasDownload: false },
    { title: "Criteria of making payments to non-executive directors", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "SMEL Performance ESOP scheme – “Sub-plan” or “ESOP 2023”", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "SMEL Loyalty ESOP scheme – “Sub-plan” or “ESOP II - 2023”", date: "", pdfUrl: "/dummy.pdf", hasDownload: true },
    { title: "SMEL Employee Stock Incentive Plan 2023", date: "", pdfUrl: "/dummy.pdf", hasDownload: true }
];

export default function SebiRegulation46() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDocs = sebiData.filter(doc => 
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (doc.date && doc.date.includes(searchTerm))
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
                        className="max-w-5xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">gavel</span> SEBI Compliance
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            Regulation 46 <br /> <span className="text-blue-700 italic text-3xl md:text-5xl lg:text-6xl block mt-2">SEBI (LODR) Regulations, 2015</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-3xl leading-relaxed">
                            Disclosures as per Regulation 46 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-24 pb-10 px-6 max-w-[1440px] mx-auto min-h-[60vh]">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                            Compliance <br /><span className="text-blue-700 font-black italic">Folders</span>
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
                                placeholder="Search folders..."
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
                             Showing <span className="text-blue-700 font-bold">{filteredDocs.length}</span> folders
                        </p>
                    </div>
                </div>

                {filteredDocs.length > 0 ? (
                    <motion.div 
                        layout 
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {filteredDocs.map((item, index) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    key={item.title + index}
                                    className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.01)] border-2 hover:border-slate-900 border-slate-100 flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(1,69,242,0.04)] transition-all duration-300 group overflow-hidden"
                                >
                                    <div className="p-8 flex-1 relative">
                                        {/* Watermark Icon */}
                                        <div className="absolute right-[-20px] top-[-20px] opacity-[0.03] text-black group-hover:text-blue-700 group-hover:opacity-[0.05] transition-colors duration-500 pointer-events-none">
                                            <span className="material-symbols-outlined text-[180px]">folder_copy</span>
                                        </div>

                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300 shadow-sm shrink-0">
                                                <span className="material-symbols-outlined text-3xl">folder</span>
                                            </div>
                                            {item.date && (
                                                <div>
                                                    <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] block mb-1">
                                                        Updated
                                                    </span>
                                                    <span className="text-slate-900 font-bold font-mono text-sm tracking-tight">
                                                        {item.date}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <h4 className="font-bold text-xl text-slate-800 tracking-tight leading-tight line-clamp-4 relative z-10 group-hover:text-black transition-colors mb-2">
                                            {item.title}
                                        </h4>
                                    </div>

                                    <div className={`p-4 bg-slate-50 border-t border-slate-100 grid ${item.hasDownload ? 'grid-cols-2' : 'grid-cols-1'} gap-3 relative z-20 mt-auto`}>
                                        <a
                                            href={item.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm tracking-wider uppercase hover:bg-slate-100 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            View
                                        </a>
                                        {item.hasDownload && (
                                            <a
                                                href={item.pdfUrl}
                                                download
                                                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-700 text-white font-bold text-sm tracking-wider uppercase hover:bg-black hover:shadow-lg hover:shadow-blue-700/30 transition-all duration-300"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">download</span>
                                                Download
                                            </a>
                                        )}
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
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No folders found</h3>
                        <p className="text-slate-500">We couldn't find any compliance folders matching "{searchTerm}".</p>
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
