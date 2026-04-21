import { motion } from 'framer-motion';

const facts = [
  { title: "Solar Power", subtitle: "Installed capacity: 15 MW", detail: "Contributes to 17,500 MWh of renewable energy annually (approx.)", icon: "solar_power" },
  { title: "Wind Power", subtitle: "Installed capacity: 5.1 MW", detail: "Contributes to 6500 MWh of renewable energy annually(approx.)", icon: "wind_power" },
  { title: "Energy Output", subtitle: "Total: Expected 24,000 MWh", detail: "Generated from renewables annually", icon: "electric_bolt" },
  { title: "Certifications", subtitle: "GreenPro certified", detail: "Aligns with globally recognised eco standards", icon: "verified" },
  { title: "Technology", subtitle: "PM10 & PM2.5 control", detail: "High-end systems and zero liquid discharge", icon: "water_drop" },
  { title: "Future Plans", subtitle: "Capacity Expansion", detail: "Working actively to increase renewable operations", icon: "monitoring" }
];

const features = [
  { icon: "wb_sunny", title: "Robust Solar Infrastructure", desc: "Large-scale renewable generation supported by 15 MW of solar power." },
  { icon: "air", title: "Dedicated Wind Energy Systems", desc: "Clean, stable energy backed by 5.1 MW of wind-generated power." },
  { icon: "bolt", title: "High Renewable Energy Output", desc: "24,000 MWh of green energy generated annually (approx.)" },
  { icon: "co2", title: "Significant Emission Reductions", desc: "Prevents 20,000 Tons of CO₂ emissions per year." },
  { icon: "verified_user", title: "GreenPro Certified Operations", desc: "Aligns with globally recognised eco-friendly standards for industrial practices." },
  { icon: "cloud", title: "Advanced Air Quality Systems", desc: "Equipped with PM10 and PM2.5 control technologies for cleaner emissions." }
];

const highlights = [
  { title: "Proven Impact on Climate Goals", desc: "Helps cut more than 4.2 million metric tons of CO₂ each year. Supports both national and international climate commitments, and SDG milestones." },
  { title: "Certified Sustainability Leadership", desc: "GreenPro-certified operations that reflect global environmental standards. Industry-leading adoption of air and water management technologies." },
  { title: "Future-Ready Clean Energy Investment", desc: "Committed to scaling renewable power for long-term energy security. Solar and wind energy integration designed for industrial efficiency and low emissions." }
];

const certificates = [
  "ISO 9001 - SMEL",
  "ISO 14001 - SMEL",
  "ISO 9001 - SSPL",
  "ISO 14001 - SSPL",
  "ISO 9001:2015 - Shyam SEL",
  "ISO 14001:2015 - Shyam SEL",
  "ISO 1470 - Mangalpur",
  "ISO 1470 - Sambalpur"
];

const related = [
  { title: "Captive Power", desc: "Integrated power generation solutions for industrial applications and energy independence.", path: "/captive-power" },
  { title: "Railway Wagons", desc: "Durable railway wagons for efficient transportation of steel products and materials.", path: "/railway-wagons" }
];

export default function RenewablePower() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-blue-700 selection:text-white">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] min-h-[500px] w-full bg-black overflow-hidden flex items-center">
         <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1920&q=80" 
            alt="Wind Turbines" 
            className="absolute inset-0 w-full h-full object-cover opacity-50"
         />
         <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
         
         <div className="relative z-10 px-6 max-w-[1440px] mx-auto w-full">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="max-w-4xl"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-blue-700 text-white font-black text-[10px] tracking-widest uppercase mb-6">
                    <span className="material-symbols-outlined text-[14px]">eco</span> Sustainable Energy
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-white leading-[1.1] mb-8 uppercase tracking-tighter">
                   Leading the <br/> <span className="text-blue-500 italic">Renewable Energy</span> Shift
                </h1>
            </motion.div>
         </div>
      </section>

      {/* Main Intro Body */}
      <section className="py-24 px-6 max-w-[1440px] mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
             {/* Left Text */}
             <div className="lg:col-span-7">
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-xl md:text-2xl text-slate-800 font-medium leading-relaxed mb-8"
                 >
                    Shyam Metalics and Energy Ltd., as a leading integrated metal manufacturing company in India, is committed to sustainable energy, decarbonization, and supporting the country’s green & clean energy mission.
                 </motion.p>
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-600 leading-loose mb-8 text-lg"
                 >
                    With a total installed capacity of about 20 MW of Renewable Energy generation from Solar & Wind sources & we are contributing to maintain an eco-friendly environment by offsetting approximately 20,000 tons of CO2 emissions equivalent to the CO2 absorbed by 8 Lacs trees per year. The company is further endeavoring to blend renewable energy from large scale projects to fulfil its commitment towards implementation of 100 MW renewal energy adoption at their Manufacturing Facilities & Offices.
                 </motion.p>
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-600 leading-loose text-lg"
                 >
                    This strategic shift enables significant carbon footprint reduction in conformity with global sustainability norms and India's clean energy goals. GreenPro certification-backed, Shyam Metalics uses green technologies such as Zero Liquid Discharge (ZLD) systems and particulate matter emission controls to conserve water resources and improve air quality.
                 </motion.p>
             </div>
             
             {/* Right Image Grid */}
             <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full min-h-[400px]">
                 <motion.img 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-full object-cover rounded-3xl"
                 />
                 <motion.img 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-[80%] pt-[20%] object-cover rounded-3xl"
                 />
             </div>
         </div>
      </section>

      {/* Detailed Manifesto */}
      <section className="py-24 px-6 bg-black text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 blur-3xl pointer-events-none">
             <div className="w-[800px] h-[800px] bg-blue-700 rounded-full blur-[100px] absolute -top-40 -left-40"></div>
         </div>
         <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
             <div>
                <span className="material-symbols-outlined text-blue-500 text-6xl mb-6">format_quote</span>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light font-headline tracking-tighter text-slate-200">
                    At Shyam Metalics, sustainability is not just an aspiration it is central to how we design, build, and grow.
                </p>
             </div>
             <div className="flex flex-col justify-center">
                 <p className="text-slate-400 text-lg leading-relaxed mb-6">
                    The solar installations at our manufacturing facilities are a testament to our commitment to energy efficiency, innovation, and long-term value creation. As we progress toward our 100 MW renewable energy goal, each project reinforces our belief that industrial growth and environmental stewardship can go hand in hand. 
                 </p>
                 <p className="text-slate-400 text-lg leading-relaxed mb-6">
                    This is not only about reducing emissions; it's about setting new benchmarks for responsible manufacturing in India. We are building an ecosystem that is resilient, future-ready, and aligned with the nation’s clean energy vision.
                 </p>
                 <p className="text-blue-400 font-bold text-lg leading-relaxed">
                    We at Shyam Metalics are reimagining the future of steel with innovation that puts the planet first. Through our renewable energy adoption, we will continue building strength that supports both the Industry and the Earth.
                 </p>
             </div>
         </div>
      </section>

      {/* Facts Grid */}
      <section className="py-24 px-6 max-w-[1440px] mx-auto bg-white">
         <div className="mb-16 text-center">
             <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-black">A Commitment in Numbers</h2>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {facts.map((fact, i) => (
                 <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="bg-slate-50 border-2 border-slate-100 p-8 rounded-[2rem] hover:border-blue-700 hover:shadow-2xl transition-all duration-500 group"
                 >
                     <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-700 group-hover:text-white transition-all duration-500">
                         <span className="material-symbols-outlined text-3xl">{fact.icon}</span>
                     </div>
                     <h3 className="text-2xl font-black text-black uppercase tracking-tight mb-2">{fact.title}</h3>
                     <h4 className="text-blue-700 font-bold tracking-widest text-xs uppercase mb-4">{fact.subtitle}</h4>
                     <p className="text-slate-600 font-medium">{fact.detail}</p>
                 </motion.div>
             ))}
         </div>
      </section>

      {/* Key Features & Highlights Split */}
      <section className="py-24 px-6 bg-slate-50 border-t border-slate-200">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Features List */}
              <div className="lg:col-span-7">
                  <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-black mb-12">Key Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {features.map((feat, i) => (
                          <div key={i} className="flex gap-4">
                              <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shrink-0 shadow-sm text-blue-700">
                                  <span className="material-symbols-outlined">{feat.icon}</span>
                              </div>
                              <div>
                                  <h4 className="font-bold text-black mb-2">{feat.title}</h4>
                                  <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              {/* Highlights Accordion/Stack */}
              <div className="lg:col-span-5 bg-black p-10 md:p-14 rounded-[3rem] shadow-2xl text-white">
                  <h2 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter mb-12"><span className="text-blue-500">Highlights</span></h2>
                  <div className="flex flex-col gap-8 text-left">
                      {highlights.map((hl, i) => (
                         <div key={i} className="border-b border-white/20 pb-8 last:border-0 last:pb-0">
                             <h4 className="text-xl font-bold uppercase tracking-tight mb-4text-white mb-3">{hl.title}</h4>
                             <p className="text-slate-400 text-sm leading-relaxed">{hl.desc}</p>
                         </div>
                      ))}
                  </div>
              </div>

          </div>
      </section>

      {/* Certified Excellence Custom Slider */}
      <section className="py-32 px-6 max-w-[1440px] mx-auto overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                  <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tighter text-black">Certified <br/><span className="text-blue-700 font-light italic">Excellence</span></h2>
              </div>
              <p className="text-slate-500 max-w-sm md:text-right font-medium">
                  We adhere strictly to global environmental norms, validated by these prestigious ISO certifications.
              </p>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-12 pt-4 hide-scrollbar snap-x px-4 -mx-4 cursor-grab active:cursor-grabbing">
              {certificates.map((cert, index) => (
                  <motion.div 
                     key={index} 
                     initial={{ opacity: 0, x: 50 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: index * 0.05 }}
                     className="min-w-[280px] md:min-w-[320px] h-[400px] bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col snap-center hover:-translate-y-3 transition-transform duration-500 group relative overflow-hidden"
                  >
                       {/* Background Certificate Watermark Layer */}
                       <div className="absolute inset-0 flex items-center justify-center opacity-5">
                            <span className="material-symbols-outlined text-[200px]">workspace_premium</span>
                       </div>

                       {/* Inner content */}
                       <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative z-10 bg-gradient-to-b from-white via-white to-transparent">
                            <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-3xl">verified</span>
                            </div>
                            <span className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-2 text-[10px]">Certificate of Approval</span>
                            <h4 className="font-black text-2xl text-slate-800 uppercase tracking-wider mb-4 leading-tight">{cert.split(' - ')[0]}</h4>
                            <p className="text-blue-700 font-bold tracking-widest uppercase text-xs">{cert.split(' - ')[1] || 'Shyam Metalics'}</p>
                       </div>

                       {/* Action Button matching user screenshot layout but with blue theme */}
                       <a 
                          href="#" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="bg-blue-700 hover:bg-black text-white p-6 flex flex-col gap-2 rounded-b-3xl transition-all duration-300 relative z-20 group-hover:py-8"
                       >
                           <div className="flex items-center justify-between w-full">
                               <span className="font-black text-sm tracking-widest uppercase">View Certificate</span>
                               <span className="material-symbols-outlined text-white transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform">arrow_outward</span>
                           </div>
                           <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-2">
                               <div className="w-0 h-full bg-white group-hover:w-full transition-all duration-700 ease-out"></div>
                           </div>
                       </a>
                  </motion.div>
              ))}
          </div>
      </section>

      {/* Related Products */}
      <section className="py-24 px-6 bg-black text-white rounded-t-[3rem] mt-12">
          <div className="max-w-[1440px] mx-auto">
              <h2 className="text-sm font-bold tracking-widest uppercase text-slate-500 mb-12">Related Offerings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                  {related.map((prod, i) => (
                      <a key={i} href={prod.path} className="group block border-b border-white/20 pb-8 hover:border-blue-500 transition-colors">
                          <div className="flex justify-between items-start mb-4">
                              <h3 className="text-3xl md:text-5xl font-black font-headline uppercase leading-none text-white group-hover:text-blue-500 transition-colors">{prod.title}</h3>
                              <span className="material-symbols-outlined text-4xl text-slate-500 group-hover:text-blue-500 group-hover:rotate-45 transition-all">arrow_outward</span>
                          </div>
                          <p className="text-slate-400 font-medium max-w-md group-hover:text-slate-300 transition-colors">{prod.desc}</p>
                      </a>
                  ))}
              </div>
          </div>
      </section>

      
    </div>
  );
}
