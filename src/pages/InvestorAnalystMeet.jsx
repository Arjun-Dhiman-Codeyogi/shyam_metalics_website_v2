import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const categories = [
    {
        id: 'investors-meet',
        title: 'Investors/Analyst Meet',
        items: [
            { title: "Outcome of Investors Meet", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of investor meet", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of investor meet", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Con Call - 10.11.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Con Call - 16.09.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Con Call - 23.07.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 10.06.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investor Meet - 03.06.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Con Call - 29.05.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 11.02.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 22.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 13.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 13.09.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 12.08.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Recording of Con Call - 31.07.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 30.05.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 25.05.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 04.04.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investors Meet - 24.08.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Con Call - 28.07.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Q1 FY24 Con Call Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation - July, 2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Con Cal Intimation - 24.07.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Con Call - 25.05.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Q4 Results Concall Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Revised Investors Presentation - May, 2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Revised Press Release", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Press Release", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Earnings Conference Call - 23.05.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - May, 2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Conference Call on 15.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Con call (Audio Recording) - 15.02.2023.", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Audio Recording Q3 - 15.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 14.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Conference Call Intimation-13.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of the Con Call - 10.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investor Call - 10.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Q2 Conference Call Recording", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor's Presentation - 09.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Revised Con Call Intimation 07.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Con. Call Invitation - November, 2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of the Investors’ Conference Call 03.08.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Audio recording of the Investors’ Conference Call 03.08.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Q1FY23 Call Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation August, 2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Conference Call Intimation 03.08.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript - Investor/Analyst Con. Call", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor/Analyst Con. Call Audio Recording", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL - Q4 Concall Invite", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL - 16 March Call Invite", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - Q2 FY22", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Analyst/Investor Meeting - Intimation", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Earnings Call Transcript Q2 FY22", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation Q2 FY22", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Earning Conference Call Invite for Q2 results", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation on Analyst/Institutional Investor Meet to be held on 8th October, 2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation on Analyst/Institutional Investor Meeting", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics & Enerygy Limited - Investor Release", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics & Energy Limited - Investor Presentation", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics & Enerygy Limited - Investor Release", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Earnings Call Invite Q4FY21", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of schedule of analyst meet-09.03.2026", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of Investor meet-09.03.2026", status: "Active", pdfUrl: "/dummy.pdf" }
        ]
    },
    {
        id: 'presentation',
        title: 'Investor Presentation',
        items: [
            { title: "Investor Presentation - Q2 FY26", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation 23.07.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation 09.06.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation 09.05.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation 28.01.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 07.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 30.07.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 15.05.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 30.01.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 11.11.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 10.11.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Presentation - 19.08.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 28.07.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 25.05.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 24.05.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation - 14.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 09.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 02.08.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 18.05.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 15.03.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 10.02.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 16.11.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation - 08.11.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 06.09.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors-Presentation-21.07.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation 08.07.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Presentation Q3 FY26", status: "Active", pdfUrl: "/dummy.pdf" }
        ]
    },
    {
        id: 'transcript',
        title: 'Transcript',
        items: [
            { title: "Transcript of Con Call - Q4 - 2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Con Call - Q3 - 2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Con Call - Q2 - 2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Con Call - 05.08.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Conference Call-31.12.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of SMEL AGM - 21.09.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of Conference Call on 03.08.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Transcript of Con Call - 31.05.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Con Call Transcript - 21.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of the Con Call - 15.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of the conference call - 09.08.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript - Investor/Analyst Con. Call - 24.05.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Capex Con call 16 Mar 2022 Transcript", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Transcript of the conference call Q3", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Outcome of con call Q3", status: "Active", pdfUrl: "/dummy.pdf" }
        ]
    },
    {
        id: 'intimation',
        title: 'Investor Call Intimation',
        items: [
            { title: "Investors Meet Intimation - 11.09.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 08.08.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 16.07.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 29.05.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 23.05.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 02.05.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 13.03.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investors Meet Intimation - 28.02.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Investor Meet Intimation - 06.02.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 20.01.2025", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 09.12.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 14.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 07.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Con Call Intimation - 04.11.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 23.09.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 09.09.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 07.08.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 28.07.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 29.03.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Con Call - 26.03.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Con Call - 25.01.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 20.11.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Con Call - 26.09.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet - 18.08.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation Meet Intimation 07.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation Meet Intimation 04.11.2022", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation Meet Intimation 03.11.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation Meet Intimation 08.10.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation Meet Intimation 06.09.2021", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of schedule of analyst meet", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investor Meet - 27.01.2026", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Intimation of Investors Meet-15-12-2025", status: "Active", pdfUrl: "/dummy.pdf" }
        ]
    },
    {
        id: 'recording',
        title: 'Investor Call Recording',
        items: [
            { title: "Shyam Metalics Q2 FY26 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics Q1 FY26 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics Q4 FY25 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics Q3 FY25 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics Q2 FY25 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Recording of Con Call - 31.07.2024", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Shyam Metalics Q3 FY24 Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Q2 Conference Call Recording", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL SMEL - Q4 Concall Invite Q1FY23 Call Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Audio Recording Q3 - 15.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Q2 Conference Call Recording", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL SMEL - Q4 Concall Invite Q1FY23 Call Audio", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "SMEL Audio Recording Q3 - 15.02.2023", status: "Active", pdfUrl: "/dummy.pdf" },
            { title: "Con call Audio Q3", status: "Active", pdfUrl: "/dummy.pdf" }
        ]
    }
];

export default function InvestorAnalystMeet() {
    const [activeTab, setActiveTab] = useState(categories[0].id);
    const [searchTerm, setSearchTerm] = useState('');

    const activeCategory = categories.find(cat => cat.id === activeTab);

    const filteredDocs = activeCategory?.items.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.status.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const handleTabChange = (id) => {
        if (id !== activeTab) {
            setActiveTab(id);
            setSearchTerm(''); // Reset search when switching tabs
        }
    };

    return (
        <div className="py-18 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">

            {/* Hero Section */}
            <section className="relative h-[40vh] md:h-[50vh] min-h-[350px] w-full overflow-hidden flex items-center">
                {/* <div className="absolute inset-0 z-0">
                    <WaveCanvas height={200} flip={false} intensity={1.5} />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div> */}

                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">groups</span> Investor Relations
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            Investor & Analyst <br /> <span className="text-blue-700 italic">Meet</span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Navigation Tabs */}
            <section className="px-6 pt-10 max-w-[1440px] mx-auto mt-[-40px] relative z-20">
                <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-wrap md:flex-nowrap gap-2 justify-between overflow-x-auto hide-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleTabChange(cat.id)}
                            className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === cat.id
                                ? 'bg-blue-700 text-white shadow-lg'
                                : 'bg-transparent text-slate-500 hover:bg-slate-50 hover:text-blue-700'
                                }`}
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                {cat.id === 'investors-meet' ? 'handshake' :
                                    cat.id === 'presentation' ? 'co_present' :
                                        cat.id === 'transcript' ? 'description' :
                                            cat.id === 'intimation' ? 'event_note' : 'mic'}
                            </span>
                            {cat.title}
                        </button>
                    ))}
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-16 pb-10 px-6 max-w-[1440px] mx-auto min-h-[60vh]">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                            Latest <br /><span className="text-blue-700 font-black italic">Updates</span>
                        </h2>
                        <p className="text-slate-500 text-lg mt-2 font-medium">
                            {activeCategory?.title} documentation
                        </p>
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
                                placeholder={`Search in ${activeCategory?.title}...`}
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
                            Showing <span className="text-blue-700 font-bold">{filteredDocs.length}</span> of {activeCategory?.items.length} documents
                        </p>
                    </div>
                </div>

                {filteredDocs.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode='popLayout'>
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
                                            <span className="material-symbols-outlined text-[180px]">folder_open</span>
                                        </div>

                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300 shadow-sm shrink-0">
                                                <span className="material-symbols-outlined text-3xl">picture_as_pdf</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] block mb-1">
                                                    Status
                                                </span>
                                                <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">
                                                    {item.status}
                                                </span>
                                            </div>
                                        </div>

                                        <h4 className="font-bold text-xl text-slate-800 tracking-tight leading-tight line-clamp-4 relative z-10 group-hover:text-black transition-colors mb-2">
                                            {item.title}
                                        </h4>
                                    </div>

                                    <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-2 gap-3 relative z-20 mt-auto">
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
                        <p className="text-slate-500">We couldn't find any {activeCategory?.title} documents matching "{searchTerm}".</p>
                        <button
                            onClick={() => setSearchTerm('')}
                            className="mt-6 px-6 py-2.5 bg-blue-50 text-blue-700 font-bold tracking-wide uppercase text-sm rounded-xl hover:bg-blue-100 transition-colors"
                        >
                            Clear Search
                        </button>
                    </motion.div>
                )}
            </section>
        </div>
    );
}
