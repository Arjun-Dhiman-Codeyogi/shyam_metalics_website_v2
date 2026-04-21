import { motion } from 'framer-motion';
import WaveCanvas from '../components/WaveCanvas';

const subsidiariesData = [
  {
    category: "Audited Annual Accounts for the Financial Year March 31, 2025",
    items: [
      { title: "Shree Sikhar Iron & Steel Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Meadow Housing Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "SMEL Steel Structural Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Nirjhar Commodities Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Ramsarup Industries Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "S S Natural Resources Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Shree Venkasteshwara Electrocast Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Whispering Developers Private Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM SEL AND POWER LIMITED", date: "31/03/2025", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Energy Limited", date: "31/03/2025", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "Audited Annual Accounts for the Financial Year March 31, 2024",
    items: [
      { title: "Ramsarup Industries Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Energy Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Metalics Flat Product Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Metalics International DMCC", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Shree Venkasteshwara Electrocast Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Whispering Developers Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Meadow Housing Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Nirjhar Commodities Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "S S Natural Resources Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "Shree Sikhar Iron & Steel Private Limited", date: "31/03/2024", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM SEL AND POWER LIMITED", date: "31/03/2024", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "Audited Financial Statement F.Y ended 31st March, 2023",
    items: [
      { title: "Shree Venkateshwara Electrocast Private Limited", date: "23/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Metalics Flat Products Private Limited", date: "19/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "S.S. Natural Resources Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Shree Sikhar Iron & Steel Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Taurus Estates Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Whispering Developers Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Hrashva Storage and Warehousing Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Meadow Housing Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Nirjhar Commercials Private Limited", date: "16/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Ramsarup Industries Limited", date: "15/05/2023", pdfUrl: "/dummy.pdf" },
      { title: "Platinum Minmet Private Limited", date: "19/04/2023", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM SEL AND POWER LIMITED", date: "31/03/2023", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Energy Limited", date: "31/03/2023", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "Audited Financial Statement F.Y ended 31st March, 2022",
    items: [
      { title: "Shree Venkateshwara Electrocast Private Limited", date: "17/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Meadow Housing Private Limited", date: "14/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Platinum Minmet Private Limited", date: "14/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Shyam Energy Limited", date: "14/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Taurus Estates Private Limited", date: "14/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Whispering Developers Private Limited", date: "14/05/2022", pdfUrl: "/dummy.pdf" },
      { title: "Nirjhar Commercials Private Limited", date: "14/04/2022", pdfUrl: "/dummy.pdf" },
      { title: "Shree Sikhar Iron & Steel Private Limited", date: "14/04/2022", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM SEL AND POWER LIMITED", date: "31/03/2022", pdfUrl: "/dummy.pdf" },
      { title: "Hrashva Storage and Warehousing Private Limited", date: "31/03/2022", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "Audited Annual Accounts for the Financial Year March 31, 2021",
    items: [
      { title: "Meadow Housing Private Limited", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "DAMODAR ALUMINIUM POWER LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "HRASHVA STORAGE AND WAREHOUSING PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "NIRJHAR COMMODITIES PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "RENAISSANCE HYDRO POWER PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "SHREE SIKHAR IRON & STEEL PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM ENERGY LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "SHYAM SEL AND POWER LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "SINGHBHUM STEEL AND POWER PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "TAURUS ESTATES PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "WHISPERING DEVELOPERS PRIVATE LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" },
      { title: "KALINGA INFRA PROJECTS LIMITED", date: "31/03/2021", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "SSPL Financial Statement, March 2020 - 21",
    items: [
      { title: "SHYAM SEL AND POWER LIMITED", date: "30/03/2021", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "SSPL Financial Statement, March 2019 - 20",
    items: [
      { title: "SHYAM SEL AND POWER LIMITED", date: "28/09/2020", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "SSPL Financial Statement, March 2018 - 19",
    items: [
      { title: "SHYAM SEL AND POWER LIMITED", date: "05/10/2018", pdfUrl: "/dummy.pdf" }
    ]
  },
  {
    category: "SSPL Financial Statement, March 2017 - 18",
    items: [
      { title: "SHYAM SEL AND POWER LIMITED", date: "15/05/2018", pdfUrl: "/dummy.pdf" }
    ]
  }
];

export default function FinancialSubsidiaries() {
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
                      Financial of <br /> <span className="text-blue-700 italic">Subsidiaries</span>
                  </h1>
                  <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                      Access audited annual accounts and financial statements of our subsidiary companies, ensuring comprehensive transparency.
                  </p>
              </motion.div>
          </div>
      </section>

      {/* Content Section */}
      <section className="pt-24 pb-10 px-6 max-w-[1440px] mx-auto min-h-[60vh]">
          {subsidiariesData.map((section, secIndex) => (
              <motion.div 
                  key={secIndex}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="mb-24 last:mb-10"
              >
                  {/* Category Header */}
                  <div className="flex items-center gap-6 mb-12">
                      <div className="h-[2px] flex-1 bg-slate-200"></div>
                      <h2 className="text-2xl md:text-4xl font-black tracking-tight text-black text-center max-w-3xl">
                          {section.category}
                      </h2>
                      <div className="h-[2px] flex-1 bg-slate-200"></div>
                  </div>

                  {/* Documents Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {section.items.map((item, index) => (
                          <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.01)] border-2 hover:border-slate-900 border-slate-100 flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(1,69,242,0.04)] transition-all duration-300 group overflow-hidden"
                          >
                              <div className="p-8 flex-1 relative">
                                  {/* Watermark Icon */}
                                  <div className="absolute right-[-20px] top-[-20px] opacity-[0.03] text-black group-hover:text-blue-700 group-hover:opacity-[0.05] transition-colors duration-500 pointer-events-none">
                                      <span className="material-symbols-outlined text-[180px]">domain</span>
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
                  </div>
              </motion.div>
          ))}
      </section>
      
      <WaveCanvas height={200} flip={false} intensity={1.0} />
    </div>
  );
}
