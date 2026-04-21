import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const categories = [
    {
        id: 'iron-steel',
        title: 'Iron & Steel',
        desc: 'Wide range of Steel products',
        image: 'https://shyammetalics.com/static/media/iron$steel1.7e974dbbe4c5ee7032f0.webp',
        tabs: ['Ferro Alloys', 'Carbon Steel', 'Stainless Steel', 'Flat Steel'],
        products: {
            'Stainless Steel': [
                { name: 'Stainless Steel Billets', img: 'https://shyammetalics.com/static/media/SSBILLETS.b07709982b2256fe73c2.webp' },
                { name: 'Stainless Steel Rebars', img: 'https://shyammetalics.com/static/media/SSREBAR.5808b82267435f962a72.webp' },
                { name: 'SS Hot Rolled Bar', img: 'https://shyammetalics.com/static/media/Sshotrolled.8a8b29437c5cccb1e872.webp' },
                { name: 'Bright Bar', img: 'https://shyammetalics.com/static/media/SSBRIGHTBAR.72e21e41ec020bbba356.webp' },
                { name: 'SS Wires', img: 'https://shyammetalics.com/static/media/SS%20wire%202.8cc98171236e997f6bb5.webp' },
                { name: 'SS Welding Wires', img: 'https://shyammetalics.com/static/media/SsweldingWire2.84feb6215356ecce6ab8.webp' },
                { name: 'SS Wire Rod', img: 'https://shyammetalics.com/static/media/Wire%20Rod%20(1).d3c22562947b6f28bd25.webp' },
            ],
            'Ferro Alloys': [
                { name: 'Ferro Alloys', img: 'https://shyammetalics.com/static/media/ferroalloy.a0d95dd6aa93a824668f.webp' },
                { name: 'Ferro Chrome', img: 'https://shyammetalics.com/static/media/Ferro%20chrom2.bec31eb75ade219294c7.webp' },
                { name: 'Ferro Manganese', img: 'https://shyammetalics.com/static/media/ferro%20Magniess%20(1).b4a168200466794c66f8.webp' },
            ],
            'Carbon Steel': [
                { name: 'Pellet', img: 'https://shyammetalics.com/static/media/IRONPELLET.2987a385c95cf22ea352.webp' },
                { name: 'Sponge Iron', img: 'https://shyammetalics.com/static/media/SPONGERON.bb64efc91973911fc9e7.webp' },
                { name: 'Pig Iron', img: 'https://shyammetalics.com/static/media/PIGIRON.a667b214415e6edcf0bc.webp' },
                { name: 'Billet', img: 'https://shyammetalics.com/static/media/BILLETS.6b62783822cf4f0d5a88.webp' },
                { name: 'Crash Barrier', img: 'https://shyammetalics.com/static/media/CrashBarrier.98c498108c59d716403f.webp' },
                { name: 'Structure Steel', img: 'https://shyammetalics.com/static/media/STRUCTURALSTEeEl.a277927527e9ab0bbca6.webp' },
                { name: 'Wire Rod', img: 'https://shyammetalics.com/static/media/WireRod.d3c22562947b6f28bd25.webp' },
            ],
            'Flat Steel': [
                { name: 'Galvanized Sheets', img: 'https://shyammetalics.com/static/media/galva.380ef6c855295a240c23.webp' },
                { name: 'Galvalume Sheets', img: 'https://shyammetalics.com/static/media/galvalumesheets2.cfc9e1584c1178b1a574.webp' },
                { name: 'Pre-painted Galvalume Sheets (PPGI)', img: 'https://shyammetalics.com/static/media/ppgi2.ee01cf16c2ae2b8c0a76.webp' },
                { name: 'Pre-painted Galvanized Sheets (PPGL)', img: 'https://shyammetalics.com/static/media/ppgl.1b9f423ece8cbb5cfba3.webp' },
                { name: 'CRFH/CRCA', img: 'https://shyammetalics.com/static/media/crfca.0149cf2fb9ca6d668fd0.webp' },
                { name: 'Cold Rolled Coils', img: 'https://shyammetalics.com/static/media/coil.752bceda94dd75e50caf.webp' },
            ]
        }
    },
    {
        id: 'aluminium',
        title: 'Aluminium',
        desc: 'Wide range of Aluminium products',
        image: 'https://shyammetalics.com/static/media/aluminium-img.706c1b601f770a70fe7b.webp',
        tabs: [],
        products: {
            'default': [
                { name: 'Bare Aluminium Foil', img: 'https://shyammetalics.com/static/media/bare1.7eaa4303a9102105b98d.webp' },
                { name: 'Sell Tiger Foil', img: 'https://shyammetalics.com/static/media/food2.f0828b0de471a40d257f.webp' },
                { name: 'Fin Stock', img: 'https://shyammetalics.com/static/media/fin3.98d1593196f88948d804.webp' },
                { name: 'Battery Foil', img: 'https://shyammetalics.com/static/media/batery4.f62000d4e8f38ddf5a86.webp' },
            ]
        }
    },
    {
        id: 'energy',
        title: 'Energy and Others',
        desc: 'Wide range of Energy products',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        tabs: [],
        products: {
            'default': [
                { name: 'Renewable Power', img: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=400&q=80' },
                { name: 'Captive Power', img: 'https://shyammetalics.com/static/media/captive%20power%2013.7df5775b15e82fb2dec7.webp' },
                { name: 'Railway Wagons', img: 'https://shyammetalics.com/static/media/Railway%20wagon%2014.65f2ee7bc5242213244f.webp' },
            ]
        }
    }
];

export default function BusinessOverview() {
    // State for tracking active tab of each category
    const [activeTabs, setActiveTabs] = useState({
        'iron-steel': 'Stainless Steel'
    });

    const handleTabChange = (categoryId, tabName) => {
        setActiveTabs(prev => ({ ...prev, [categoryId]: tabName }));
    };

    return (
        <div className="relative pt-32 pb-24 bg-surface min-h-screen">
            <div className="px-6 md:px-12 max-w-[1440px] mx-auto mb-16">
                <AnimatedSection className="grid md:grid-cols-12 gap-8 md:gap-16 items-center">
                    <div className="md:col-span-5">
                        <span className="font-black font-headline text-blue-700 tracking-[0.3em] uppercase block mb-4 text-xs">Our Products</span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-black tracking-tighter leading-[0.85] text-black uppercase">
                            Diverse <br />Product <br /><span className="text-blue-700 italic">Offerings</span>
                        </h1>
                    </div>
                    <div className="md:col-span-7 space-y-10 md:border-l-4 border-blue-300 md:pl-6">
                        <p className="text-xl md:text-xl text-black font-bold leading-relaxed">
                            Shyam Metalics offers one of the most comprehensive product portfolios in India's metal industry covering finished products, raw materials, and value-added metals.
                        </p>
                        <p className="text-lg text-black font-medium leading-relaxed opacity-80">
                            With a strong focus on quality, versatility, and sector relevance, we serve diverse industries including <span className="text-blue-700 font-bold">infrastructure, construction, automotive, engineering, railways, and renewables</span>.
                        </p>
                    </div>
                </AnimatedSection>
            </div>

            <div className="space-y-24 px-6 md:px-12 max-w-[1440px] mt-28 mx-auto">
                {categories.map((category, idx) => {
                    const currentCategoryTab = activeTabs[category.id] || (category.tabs.length > 0 ? category.tabs[0] : 'default');
                    const currentProducts = category.products[currentCategoryTab] || category.products['default'] || [];

                    return (
                        <AnimatedSection key={category.id}>
                            <div className="bg-white rounded-[2.5rem] md:rounded-[4rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500">
                                <div className="grid md:grid-cols-4 lg:grid-cols-5 min-h-[300px]">

                                    {/* Left Sidebar (Image + Text) */}
                                    <div className="md:col-span-1 lg:col-span-1 bg-slate-50 flex flex-col items-center justify-center p-8 relative overflow-hidden group border-r border-slate-100">
                                        {/* Background blur image for aesthetic */}
                                        <div className="absolute inset-0 bg-slate-200 z-0 overflow-hidden">
                                            <img src={category.image} className="w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" />
                                        </div>
                                        <div className="relative z-10 w-full text-center md:text-left h-full flex flex-col justify-center">
                                            <motion.img
                                                initial={{ scale: 0.9, opacity: 0 }}
                                                whileInView={{ scale: 1, opacity: 1 }}
                                                transition={{ duration: 0.5 }}
                                                src={category.image}
                                                alt={category.title}
                                                className="w-full h-48 object-cover rounded-3xl mb-8 shadow-md border-[4px] border-white/50"
                                            />
                                            <h2 className="text-xl md:text-lg font-black font-headline text-slate-900 mb-3 uppercase tracking-wide leading-tight">
                                                <span className="text-[#0145F2]">{category.title.split(' ')[0]}</span> {category.title.split(' ').slice(1).join(' ')}
                                            </h2>
                                            <p className="text-slate-500 font-medium text-sm leading-relaxed border-l-2 border-[#0145F2] pl-4 text-left hidden md:block">
                                                {category.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right Content Space (Tabs + Products) */}
                                    <div className="md:col-span-3 lg:col-span-4 p-8 md:p-6 relative bg-white">

                                        {/* Tabs Header */}
                                        {category.tabs.length > 0 && (
                                            <div className="flex flex-wrap gap-6 md:gap-10 border-b border-slate-100 mb-3 pb-1">
                                                {category.tabs.map(tab => {
                                                    const isActive = currentCategoryTab === tab;
                                                    return (
                                                        <button
                                                            key={tab}
                                                            onClick={() => handleTabChange(category.id, tab)}
                                                            className={`relative pb-4 text-[12px] md:text-sm font-bold tracking-wide uppercase transition-colors outline-none ${isActive ? 'text-[#0145F2]' : 'text-slate-400 hover:text-slate-700'}`}
                                                        >
                                                            {tab}
                                                            {isActive && (
                                                                <motion.div
                                                                    layoutId={`activeBlock-${category.id}`}
                                                                    className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-lg bg-[#0145F2]"
                                                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                                />
                                                            )}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        )}

                                        {/* Product Cards Grid */}
                                        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                            <AnimatePresence mode="wait">
                                                {currentProducts.map((product, pIdx) => (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.9 }}
                                                        transition={{ duration: 0.3, delay: pIdx * 0.05 }}
                                                        key={`${currentCategoryTab}-${product.name}`}
                                                        className="group cursor-pointer bg-white rounded-3xl border border-slate-100 p-3 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(1,69,242,0.08)] hover:border-[#0145F2]/20 transition-all duration-300 flex flex-col h-full relative"
                                                    >
                                                        <div className="bg-white rounded-2xl overflow-hidden relative flex items-center justify-center border border-slate-200/50">
                                                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-[#0145F2]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                                                            <img
                                                                src={product.img}
                                                                alt={product.name}
                                                                className="w-[90%] h-[90%] object-cover mix-blend-multiply group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-400"
                                                            />
                                                        </div>
                                                        <div className="mt-auto px-2 pb-2 flex items-center justify-between">
                                                            <h4 className="font-bold text-slate-800 text-[14px] leading-snug group-hover:text-[#0145F2] transition-colors">
                                                                {product.name}
                                                            </h4>
                                                            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                                                <span className="material-symbols-outlined text-[#0145F2] text-sm font-bold">
                                                                    arrow_forward
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {/* Click Ripple Area indicator */}
                                                        <div className="absolute inset-0 rounded-3xl group-active:bg-[#0145F2]/5 transition-colors pointer-events-none" />
                                                    </motion.div>
                                                ))}
                                            </AnimatePresence>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    );
                })}

            </div>

        </div>
    );
}
