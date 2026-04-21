import { motion } from 'framer-motion';

const facts = [
  { title: "Total Capacity", subtitle: "Installed capacity: 600+ MW", detail: "Ensuring energy independence for our operations", icon: "factory" },
  { title: "Plant Types", subtitle: "Thermal & WHR", detail: "Utilizing Waste Heat Recovery to maximize efficiency", icon: "local_fire_department" },
  { title: "Reliability", subtitle: "Uptime: 99.8%", detail: "Consistent, uninterrupted power supply for critical manufacturing", icon: "verified_user" },
  { title: "Technology", subtitle: "CFBC Boilers", detail: "Circulating Fluidized Bed Combustion for emissions control", icon: "account_tree" },
  { title: "Heat Recovery", subtitle: "Optimized Efficiency", detail: "Turning industrial waste heat into operational energy", icon: "recycling" },
  { title: "Scale", subtitle: "Integrated Operations", detail: "Powering multiple heavy-industry facilities simultaneously", icon: "dynamic_form" }
];

const features = [
  { icon: "bolt", title: "Uninterrupted Power Supply", desc: "Our 600+ MW captive power plants guarantee that core manufacturing processes never stop." },
  { icon: "thermostat", title: "Waste Heat Recovery (WHR)", desc: "Harnessing exhaust heat from kilns and furnaces to generate electricity, reducing fossil fuel dependence." },
  { icon: "engineering", title: "CFBC Technology", desc: "Advanced boilers that minimize SOx/NOx emissions while maximizing thermal efficiency." },
  { icon: "settings_input_component", title: "Grid Independence", desc: "Protecting our massive manufacturing scale from external grid fluctuations." },
  { icon: "eco", title: "Resource Optimization", desc: "Using by-products of metallurgical processes as viable energy sources." },
  { icon: "shield", title: "Robust Infrastructure", desc: "Designed to operate at 99.8% uptime in rigorous industrial conditions." }
];

const highlights = [
  { title: "Strategic Energy Security", desc: "Creating a self-reliant manufacturing ecosystem that acts as a buffer against volatile external power tariffs." },
  { title: "Sustainable Integration", desc: "Our Waste Heat Recovery plants capture thermal energy that would otherwise be lost, drastically lowering the overall carbon footprint per ton of steel produced." },
  { title: "Operational Margin Protection", desc: "By owning the power generation stack, Shyam Metalics successfully controls one of the highest variable costs in metallurgical operations." }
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
  { title: "Renewable Power", desc: "Sustainable energy solutions spanning 20 MW of solar and wind installations.", path: "/renewable-power" },
  { title: "Railway Wagons", desc: "Durable railway wagons for efficient transportation of steel products and materials.", path: "/railway-wagons" }
];

export default function CaptivePower() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-blue-700 selection:text-white">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] min-h-[500px] w-full bg-black overflow-hidden flex items-center">
         <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&w=1920&q=80" 
            alt="Captive Power Plant" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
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
                    <span className="material-symbols-outlined text-[14px]">factory</span> Integrated Infrastructure
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-white leading-[1.1] mb-8 uppercase tracking-tighter">
                   Powering Industrial <br/> <span className="text-blue-500 italic">Independence</span>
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
                    Energy security is the backbone of heavy metallurgical processing. Shyam Metalics safeguards its operations with colossal automated Captive Power generation infrastructure.
                 </motion.p>
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-600 leading-loose mb-8 text-lg"
                 >
                    Boasting an operating scale exceeding 600 MW, our thermal and Waste Heat Recovery (WHR) power plants allow us to operate independently of erratic regional grids. Captive power generation provides dual benefits: it mitigates operational risk and heavily dictates our cost competitiveness on a global scale. We're able to continuously produce iron, steel, and aluminum products without sudden disruptions, minimizing downtime to near zero.
                 </motion.p>
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-600 leading-loose text-lg"
                 >
                    Particulary focusing on our WHR mechanisms, we have aggressively deployed technology that captures sensible heat exhausted from sponge iron kilns and other direct reduction operations. Instead of releasing this energy into the atmosphere, we route it into generating crucial electric capacity.
                 </motion.p>
             </div>
             
             {/* Right Image Grid */}
             <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full min-h-[400px]">
                 <motion.img 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    src="https://images.unsplash.com/photo-1517424075132-75d1dfdc7ca6?auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-full object-cover rounded-3xl"
                 />
                 <motion.img 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    src="https://images.unsplash.com/photo-1533038622179-8802d2bfaf21?auto=format&fit=crop&w=800&q=80" 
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
                    Self-reliance isn't merely an operational tactic; it's the fundamental architecture of our profitability and unmatched consistency.
                </p>
             </div>
             <div className="flex flex-col justify-center">
                 <p className="text-slate-400 text-lg leading-relaxed mb-6">
                    Our Captive Power facilities employ CFBC (Circulating Fluidized Bed Combustion) boilers. This advanced thermodynamic asset allows fuel flexibility while naturally reducing environmental pollutants. The technology actively traps sulfur during the combustion cycle, significantly dropping SOx output compared to conventional fossil-fuel grids. 
                 </p>
                 <p className="text-blue-400 font-bold text-lg leading-relaxed">
                    By synergizing our own power production with the raw metallurgical pipeline, Shyam Metalics enjoys complete vertical integration. It’s an engine of growth that acts as an impassable shield against supply variability.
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
                  We adhere strictly to global environmental and operational norms, validated by these prestigious ISO certifications.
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
                       <div className="absolute inset-0 flex items-center justify-center opacity-5">
                            <span className="material-symbols-outlined text-[200px]">workspace_premium</span>
                       </div>

                       <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative z-10 bg-gradient-to-b from-white via-white to-transparent">
                            <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-3xl">verified</span>
                            </div>
                            <span className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-2 text-[10px]">Certificate of Approval</span>
                            <h4 className="font-black text-2xl text-slate-800 uppercase tracking-wider mb-4 leading-tight">{cert.split(' - ')[0]}</h4>
                            <p className="text-blue-700 font-bold tracking-widest uppercase text-xs">{cert.split(' - ')[1] || 'Shyam Metalics'}</p>
                       </div>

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
