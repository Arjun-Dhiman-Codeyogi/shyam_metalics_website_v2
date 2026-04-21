import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import WaveCanvas from '../components/WaveCanvas';

const qipData = [
    { title: "Allotment of Shares - 05.01.2024", status: "Active", pdfUrl: "/dummy.pdf" },
    { title: "Monitoring Agency Report - 31.03.2024", status: "Active", pdfUrl: "/dummy.pdf" },
    { title: "Outcome of QIP Committee - Closing of Issue & Adoption of PD", status: "Active", pdfUrl: "/dummy.pdf" },
    { title: "Placement Document", status: "Active", pdfUrl: "/dummy.pdf" },
    { title: "QIP Intimation 02-01-2024", status: "Active", pdfUrl: "/dummy.pdf" },
    { title: "SMEL PPD", status: "Active", pdfUrl: "/dummy.pdf" }
];

export default function QipDocuments() {
    const [searchTerm, setSearchTerm] = useState('');
    const [isAgreed, setIsAgreed] = useState(false);
    const navigate = useNavigate();

    const filteredDocs = qipData.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="py-26 bg-slate-50 min-h-screen font-sans selection:bg-blue-700 selection:text-white">
            {/* Hero Section */}
            <section className="relative h-[40vh] md:h-[50vh] min-h-[350px] w-full overflow-hidden flex items-center">
                <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700 text-blue-700 font-bold text-[11px] tracking-widest uppercase mb-6 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-[14px]">account_balance</span> Investor Relations
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-headline text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                            QIP <br /> <span className="text-blue-700 italic">Documents</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                            List of documents related to QIP (Qualified Institutional Placements).
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-16 pb-10 px-6 max-w-[1440px] mx-auto min-h-[60vh]">
                <AnimatePresence mode="wait">
                    {!isAgreed ? (
                        <motion.div
                            key="disclaimer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                            transition={{ duration: 0.4 }}
                            className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
                        >
                            <div className="bg-red-50 border-b border-red-100 p-6 md:p-8 flex items-start gap-4">
                                <span className="material-symbols-outlined text-red-600 text-4xl mt-1">warning</span>
                                <div>
                                    <h2 className="text-xl md:text-2xl font-black text-red-700 uppercase tracking-tight leading-tight">
                                        IMPORTANT: YOU MUST READ AND AGREE WITH THE TERMS AND CONDITIONS OF THE FOLLOWING DISCLAIMER BEFORE CONTINUING.
                                    </h2>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 bg-slate-50">
                                <div className="h-[400px] overflow-y-auto pr-4 custom-scrollbar text-sm font-medium text-slate-700 space-y-4 leading-relaxed">
                                    <p>
                                        PLEASE READ THIS NOTICE CAREFULLY. IT APPLIES TO ALL PERSONS WHO VIEW THIS WEBSITE. VIEWING THIS INFORMATION MAY NOT BE LAWFUL IN CERTAIN JURISDICTIONS. PLEASE NOTE THAT THE DISCLAIMER SET OUT BELOW MAY BE ALTERED OR UPDATED. YOU SHOULD READ IT IN FULL EACH TIME YOU VISIT THE WEBSITE. BY ACCESSING THIS INFORMATION ON THIS WEBSITE, YOU AGREE TO THE TERMS AND CONDITIONS BELOW, INCLUDING ANY MODIFICATIONS THAT MAY BE MADE TO THEM FROM TIME TO TIME.
                                    </p>
                                    <p>
                                        THESE MATERIALS ARE NOT DIRECTED AT OR INTENDED TO BE ACCESSED BY PERSONS LOCATED IN THE UNITED STATES OR OTHER JURISDICTIONS OUTSIDE INDIA AND ARE INTENDED FOR DISTRIBUTION TO, AND USE BY, RESIDENTS OF INDIA ONLY.
                                    </p>
                                    <p>
                                        THESE MATERIALS ARE BEING MADE AVAILABLE ON THIS WEBSITE BY SHYAM METALICS AND ENERGY LIMITED (THE "COMPANY") SOLELY TO COMPLY WITH SECURITIES AND EXCHANGE BOARD OF INDIA (ISSUE OF CAPITAL AND DISCLOSURE REQUIREMENTS) REGULATIONS, 2018, AS AMENDED ("SEBI ICDR REGULATIONS") AND THE COMPANIES ACT, 2013, AS AMENDED AND THE RULES MADE THEREUNDER ("COMPANIES ACT").
                                    </p>
                                    <p>
                                        MAKING THE PRELIMINARY PLACEMENT DOCUMENT DATED JANUARY 2, 2024 (THE "PRELIMINARY PLACEMENT DOCUMENT") AVAILABLE IN ELECTRONIC FORMAT ON THIS WEBSITE DOES NOT CONSTITUTE AN OFFER TO SELL OR THE SOLICITATION OF AN OFFER TO BUY EQUITY SHARES OF THE COMPANY ("EQUITY SHARES") IN THE PROPOSED QUALIFIED INSTITUTIONS PLACEMENT ("ISSUE") IN ANY JURISDICTION.
                                    </p>
                                    <p>
                                        NOTHING HEREIN CONSTITUTES AN OFFER OF SECURITIES FOR SALE IN ANY JURISDICTION WHERE IT IS UNLAWFUL TO DO SO. YOU ARE REMINDED THAT YOU HAVE ACCESSED THE PRELIMINARY PLACEMENT DOCUMENT ON THE BASIS THAT YOU ARE A PERSON INTO WHOSE POSSESSION THE DOCUMENTS MAY BE LAWFULLY DELIVERED IN ACCORDANCE WITH THE LAWS OF THE JURISDICTION IN WHICH YOU ARE LOCATED.
                                    </p>
                                    <p>
                                        THIS DISCLAIMER APPLIES TO ALL PERSONS WHO VIEW THIS WEBSITE. THE FOLLOWING DISCLAIMER APPLIES TO THE PRELIMINARY PLACEMENT DOCUMENT IN RELATION TO THE PROPOSED QUALIFIED INSTITUTIONS PLACEMENT OF EQUITY SHARES (THE "EQUITY SHARES") OF THE COMPANY FILED WITH BSE LIMITED AND THE NATIONAL STOCK EXCHANGE OF INDIA LIMITED (TOGETHER, THE "STOCK EXCHANGES"). YOU ARE ADVISED TO READ THIS DISCLAIMER CAREFULLY BEFORE READING, ACCESSING OR MAKING ANY OTHER USE OF THE PRELIMINARY PLACEMENT DOCUMENT.
                                    </p>
                                    <p>
                                        THE EQUITY SHARES DESCRIBED IN THE PRELIMINARY PLACEMENT DOCUMENT HAVE NOT BEEN, AND WILL NOT BE, REGISTERED UNDER THE U.S. SECURITIES ACT OF 1933, AS AMENDED (THE "SECURITIES ACT"), OR THE SECURITIES LAWS OF ANY STATE OF THE UNITED STATES AND UNLESS SO REGISTERED, MAY NOT BE OFFERED OR SOLD WITHIN THE UNITED STATES. ACCORDINGLY, THE EQUITY SHARES ARE BEING OFFERED AND SOLD OUTSIDE THE UNITED STATES IN OFFSHORE TRANSACTIONS IN RELIANCE ON REGULATION S UNDER THE SECURITIES ACT.
                                    </p>
                                    <p>
                                        THE PRELIMINARY PLACEMENT DOCUMENT PRESENTED HEREIN IS PLACED SOLELY TO COMPLY WITH THE PROVISIONS OF CHAPTER VI OF THE SEBI ICDR REGULATIONS AND SECTION 42 OF THE COMPANIES ACT. ACCESS TO THIS WEBSITE SHALL NOT FORM THE BASIS OF, OR BE RELIED UPON IN CONNECTION WITH, ANY CONTRACT OR COMMITMENT WHATSOEVER. WE ARE NOT SOLICITING ANY ACTION OR DECISION BASED ON THE INFORMATION ON THIS WEBSITE.
                                    </p>
                                    <p>
                                        THE PRELIMINARY PLACEMENT DOCUMENT HAS NOT BEEN AND WILL NOT BE FILED AS A PROSPECTUS WITH ANY REGISTRAR OF COMPANIES IN INDIA UNDER THE COMPANIES ACT. THIS PRELIMINARY PLACEMENT DOCUMENT IS EXCLUSIVE TO THE RECIPIENT AND DOES NOT CONSTITUTE AN OFFER TO THE GENERAL PUBLIC TO SUBSCRIBE TO THE EQUITY SHARES DESCRIBED IN THE PRELIMINARY PLACEMENT DOCUMENT. THE PRELIMINARY PLACEMENT DOCUMENT SHALL BE FILED AS A PRIVATE PLACEMENT OFFER LETTER WITH THE STOCK EXCHANGES. THE PRELIMINARY PLACEMENT DOCUMENT IS NOT INTENDED TO CONSTITUTE AN OFFER OR A SOLICITATION OR INVITATION OF AN OFFER TO SUBSCRIBE TO THE EQUITY SHARES TO ANY PERSON OR CLASS OF INVESTORS OTHER THAN QUALIFIED INSTITUTIONAL BUYERS. THE PRELIMINARY PLACEMENT DOCUMENT HAS NOT BEEN REVIEWED AND APPROVED BY ANY REGULATORY AUTHORITY IN INDIA OR ABROAD, INCLUDING THE SECURITIES AND EXCHANGE BOARD OF INDIA, ANY REGISTRAR OF COMPANIES IN INDIA OR ANY STOCK EXCHANGE IN INDIA. THE PRELIMINARY PLACEMENT DOCUMENT IS NOT AND SHOULD NOT BE CONSTRUED AS AN INVITATION, OFFER OR SALE OF ANY SECURITIES TO THE PUBLIC IN INDIA.
                                    </p>
                                    <p>
                                        NONE OF THE COMPANY AND ICICI SECURITIES LIMITED (THE "BOOK RUNNING LEAD MANAGER") AND ANY OF THEIR RESPECTIVE AFFILIATES, ACCEPTS ANY LIABILITY WHATSOEVER, DIRECT OR INDIRECT, THAT MAY ARISE FROM THE USE OF THE INFORMATION CONTAINED ON THIS WEBSITE. ACCESS TO THIS WEBSITE DOES NOT CONSTITUTE A RECOMMENDATION BY THE COMPANY, THE BOOK RUNNING LEAD MANAGER, ANY OF THEIR RESPECTIVE AFFILIATES OR ANY OTHER PARTY TO SUBSCRIBE TO OR BUY OR SELL THE EQUITY SHARES. MAKING PRESS ANNOUNCEMENTS AND OTHER DOCUMENTS AVAILABLE IN ELECTRONIC FORMAT DOES NOT CONSTITUTE AN OFFER TO SELL OR THE SOLICITATION OF AN OFFER TO BUY EQUITY SHARES IN THE COMPANY.
                                    </p>
                                    <p>
                                        THE PRELIMINARY PLACEMENT DOCUMENT, WILL NOT BE CIRCULATED OR DISTRIBUTED TO THE PUBLIC IN INDIA OR ANY OTHER JURISDICTION, AND WILL NOT CONSTITUTE A PUBLIC OFFER IN INDIA OR ANY OTHER JURISDICTION.
                                    </p>
                                    <p>
                                        THE INFORMATION IN THE PRELIMINARY PLACEMENT DOCUMENT IS AS OF THE DATE THEREOF AND NEITHER THE COMPANY, ITS DIRECTORS NOR THE BOOK RUNNING LEAD MANAGER ARE UNDER ANY OBLIGATION TO UPDATE OR REVISE THE PRELIMINARY PLACEMENT DOCUMENT TO REFLECT CIRCUMSTANCES ARISING AFTER THE DATE THEREOF.
                                    </p>
                                    <p>
                                        THE ISSUE, AND THE DISTRIBUTION OF THIS PRELIMINARY PLACEMENT DOCUMENT IS BEING MADE TO QUALIFIED INSTITUTIONAL BUYERS AS DEFINED UNDER THE SEBI ICDR REGULATIONS ("QIBs") WHICH ARE NOT RESTRICTED FROM PARTICIPATING IN THE ISSUE UNDER THE APPLICABLE LAWS, INCLUDING THE SEBI ICDR REGULATIONS, ARE ELIGIBLE TO INVEST IN THIS ISSUE ("ELIGIBLE QIBs") IN RELIANCE UPON CHAPTER VI OF THE SEBI ICDR REGULATIONS AND OTHER APPLICABLE PROVISIONS OF THE COMPANIES ACT AND SECTION 42 AND 62 OF THE COMPANIES ACT AND THE RULES MADE THEREUNDER. UNLESS A SERIALLY NUMBERED PRELIMINARY PLACEMENT DOCUMENT ACCOMPANIED BY AN APPLICATION FORM HAS BEEN ADDRESSED TO A SPECIFIC QIB INVITING SUCH QIB TO MAKE A BID THROUGH SUCH APPLICATION FORM, NO OFFER AND/OR INVITATION OF OFFER SHALL BE DEEMED TO HAVE BEEN MADE.
                                    </p>
                                    <p>
                                        YOU ACKNOWLEDGE THAT ACCESS TO THE PRELIMINARY PLACEMENT DOCUMENT IS INTENDED FOR USE BY YOU ONLY AND YOU AGREE NOT TO FORWARD THE PRELIMINARY PLACEMENT DOCUMENT ON TO ANY OTHER PERSON, IN WHOLE OR IN PART, OR OTHERWISE PROVIDE ACCESS VIA E-MAIL OR OTHERWISE TO ANY OTHER PERSON.
                                    </p>
                                    <p>
                                        YOU ARE ACCESSING THIS WEBSITE AT YOUR OWN RISK AND IT IS YOUR RESPONSIBILITY TO TAKE PRECAUTIONS TO ENSURE THAT IT IS FREE FROM VIRUSES AND OTHER ITEMS OF A DESTRUCTIVE NATURE. NEITHER THE COMPANY, THE BOOK RUNNING LEAD MANAGER NOR ANY OF THEIR AFFILIATES, THEIR DIRECTORS, OFFICERS AND EMPLOYEES WILL BE LIABLE OR HAVE ANY RESPONSIBILITY OF ANY KIND FOR ANY LOSS OR DAMAGE THAT YOU INCUR IN THE EVENT OF ANY FAILURE OR DISRUPTION OF THIS WEBSITE, OR RESULTING FROM THE ACT OR OMISSION OF ANY OTHER PARTY INVOLVED IN MAKING THIS WEBSITE OR THE DATA CONTAINED THEREIN AVAILABLE TO YOU, OR FROM ANY OTHER CAUSE RELATING TO YOUR ACCESS TO, INABILITY TO ACCESS, OR USE OF THE WEBSITE OR THESE MATERIALS. IT IS YOUR RESPONSIBILITY TO TAKE PRECAUTIONS TO ENSURE THAT IT IS FREE FROM VIRUSES AND OTHER ITEMS OF A DESTRUCTIVE NATURE.
                                    </p>
                                    <p>
                                        THE PRELIMINARY PLACEMENT DOCUMENT MAY CONTAIN STATEMENTS ABOUT FUTURE EVENTS AND EXPECTATIONS THAT CONSTITUTE FORWARD-LOOKING STATEMENTS. THERE CAN BE NO ASSURANCE THAT THE RESULTS AND EVENTS CONTEMPLATED BY THE FORWARD-LOOKING STATEMENTS CONTAINED THERE WILL IN FACT OCCUR. THE COMPANY, ITS DIRECTORS, THE BOOK RUNNING LEAD MANAGERS OR ANY OF THEIR RESPECTIVE AFFILIATES DO NOT MAKE ANY REPRESENTATION OR WARRANTY, EXPRESS OR IMPLIED, AS TO, AND DO NOT ACCEPT ANY RESPONSIBILITY OR LIABILITY WITH RESPECT TO, THE FAIRNESS, ACCURACY, COMPLETENESS OR CORRECTNESS OF ANY INFORMATION OR OPINION IN THE PRELIMINARY PLACEMENT DOCUMENT.
                                    </p>
                                    <p>
                                        IF YOU ACCESS THE PRELIMINARY PLACEMENT DOCUMENT CONTRARY TO THE FOREGOING RESTRICTIONS, YOU WILL BE INELIGIBLE TO PURCHASE THE EQUITY SHARES.
                                    </p>
                                    <p>
                                        INVESTING IN THE EQUITY SHARES DESCRIBED IN THE PRELIMINARY PLACEMENT DOCUMENT PRESENTED HEREIN INVOLVES RISKS AND YOU SHOULD NOT INVEST ANY FUNDS IN THE EQUITY SHARES UNLESS YOU ARE PREPARED TO RISK LOSING ALL OR PART OF YOUR INVESTMENT. YOU ARE ADVISED TO CAREFULLY READ THE RISK FACTORS AND THE OTHER INFORMATION CONTAINED IN THE PRELIMINARY PLACEMENT DOCUMENT PRESENTED HEREIN BEFORE MAKING AN INVESTMENT DECISION. YOU ARE ADVISED TO CONSULT YOUR OWN ADVISORS ABOUT THE PARTICULAR CONSEQUENCES OF INVESTING IN THE EQUITY SHARES DESCRIBED IN THE PRELIMINARY PLACEMENT DOCUMENT.
                                    </p>
                                    <p>
                                        THE PRELIMINARY PLACEMENT DOCUMENT MAY NOT BE DOWNLOADED, DELIVERED, FORWARDED OR DISTRIBUTED, ELECTRONICALLY OR OTHERWISE, IN WHOLE OR IN PART, TO ANY OTHER PERSON AND MAY NOT BE REPRODUCED IN ANY MANNER WHATSOEVER. ANY DOWNLOADING, FORWARDING, DELIVERY, DISTRIBUTION OR REPRODUCTION OF THE PRELIMINARY PLACEMENT DOCUMENT IN WHOLE OR IN PART IS UNAUTHORIZED. FAILURE TO COMPLY WITH THIS DISCLAIMER MAY RESULT IN A VIOLATION OF THE APPLICABLE LAWS.
                                    </p>
                                    <p>
                                        IF YOU ARE NOT PERMITTED TO VIEW THE MATERIALS ON THIS WEBSITE OR ARE IN ANY DOUBT AS TO WHETHER YOU ARE PERMITTED TO VIEW THESE MATERIALS, PLEASE EXIT THIS WEBPAGE.
                                    </p>
                                </div>
                            </div>

                            <div className="p-4 bg-white border-t border-slate-200">
                                <p className="text-slate-600 text-center font-bold mb-6 tracking-wide">
                                    By clicking "I Agree", you confirm that you have read and agree to the terms above.
                                </p>
                                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                                    <button
                                        onClick={() => navigate('/investor-analyst-meet')}
                                        className="w-full md:w-auto px-8 py-2 rounded-lg border-2 border-slate-200 text-slate-600 font-bold tracking-wider uppercase hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
                                    >
                                        I Do Not Agree
                                    </button>
                                    <button
                                        onClick={() => setIsAgreed(true)}
                                        className="w-full md:w-auto px-8 py-2 rounded-lg  bg-blue-700 text-white font-bold tracking-wider uppercase shadow-lg shadow-blue-700/20 hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-700/30 hover:-translate-y-1 transition-all duration-300"
                                    >
                                        I Agree
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black">
                                        Placement <br /><span className="text-blue-700 font-black italic">Documents</span>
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
                                        Showing <span className="text-blue-700 font-bold">{filteredDocs.length}</span> of {qipData.length} documents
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
                                                key={item.title}
                                                className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.01)] border-2 hover:border-slate-900 border-slate-100 flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(1,69,242,0.04)] transition-all duration-300 group overflow-hidden"
                                            >
                                                <div className="p-8 flex-1 relative">
                                                    {/* Watermark Icon */}
                                                    <div className="absolute right-[-20px] top-[-20px] opacity-[0.03] text-black group-hover:text-blue-700 group-hover:opacity-[0.05] transition-colors duration-500 pointer-events-none">
                                                        <span className="material-symbols-outlined text-[180px]">trending_up</span>
                                                    </div>

                                                    <div className="flex items-center gap-4 mb-8">
                                                        <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300 shadow-sm shrink-0">
                                                            <span className="material-symbols-outlined text-3xl">verified</span>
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
                                    <p className="text-slate-500">We couldn't find any QIP documents matching "{searchTerm}".</p>
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="mt-6 px-6 py-2.5 bg-blue-50 text-blue-700 font-bold tracking-wide uppercase text-sm rounded-xl hover:bg-blue-100 transition-colors"
                                    >
                                        Clear Search
                                    </button>
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            <WaveCanvas height={200} flip={false} intensity={1.0} />
        </div>
    );
}
