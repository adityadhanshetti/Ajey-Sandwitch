import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ShoppingBag, Zap, Leaf, Flame, ArrowRight } from "lucide-react";

const SandWitch = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const yRange = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

    // GSAP Magnetic Effect for the CTA button
    const buttonRef = useRef(null);

    useEffect(() => {
        const btn = buttonRef.current;
        const onMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = btn.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
        };
        const onMouseLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.3 });
        };
        btn.addEventListener("mousemove", onMouseMove);
        btn.addEventListener("mouseleave", onMouseLeave);
        return () => {
            btn.removeEventListener("mousemove", onMouseMove);
            btn.removeEventListener("mouseleave", onMouseLeave);
        };
    }, []);

    return (
        <div className="min-h-screen bg-neutral-950 text-white selection:bg-purple-500 overflow-x-hidden">
            {/* --- NAVIGATION --- */}
            <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md bg-black/20">
                <div className="text-2xl font-black tracking-tighter italic text-purple-500">
                    SANDWITCH.
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
                    <a href="#" className="hover:text-purple-400 transition">
                        Menu
                    </a>
                    <a href="#" className="hover:text-purple-400 transition">
                        Our Magic
                    </a>
                    <a href="#" className="hover:text-purple-400 transition">
                        Locations
                    </a>
                </div>
                <button className="bg-white text-black p-2 rounded-full hover:scale-110 transition">
                    <ShoppingBag size={20} />
                </button>
            </nav>

            {/* --- HERO SECTION --- */}
            <section
                ref={heroRef}
                className="relative h-screen flex flex-col justify-center items-center text-center px-4"
            >
                <motion.div
                    style={{ y: yRange }}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-7xl md:text-[12rem] font-black leading-none tracking-tighter uppercase">
                        Taste{" "}
                        <span
                            className="text-transparent border-b-4 border-purple-600 stroke-white"
                            style={{ WebkitTextStroke: "1px white" }}
                        >
                            Magic
                        </span>
                    </h1>
                    <p className="mt-6 text-neutral-400 max-w-md mx-auto text-lg">
                        Enchanted ingredients pressed between sourdough spells.
                        Warning: May cause addiction.
                    </p>
                </motion.div>

                {/* Floating Decorative Elements */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-1/4 right-[10%] w-32 h-32 bg-purple-600/20 blur-3xl rounded-full"
                />
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-1/4 left-[10%] w-40 h-40 bg-indigo-600/20 blur-3xl rounded-full"
                />
            </section>

            {/* --- MENU SECTION --- */}
            <section className="py-24 px-8 bg-neutral-900 rounded-t-[3rem]">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="text-5xl font-bold">
                            The Grimoire <br />
                            <span className="text-purple-500 text-2xl font-light italic">
                                Our Best Sellers
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "The Phoenix",
                                desc: "Spicy buffalo chicken, ghost pepper jack.",
                                price: "$14",
                                icon: <Flame className="text-orange-500" />,
                            },
                            {
                                name: "Forest Spirit",
                                desc: "Roasted portobello, truffle zest, arugula.",
                                price: "$12",
                                icon: <Leaf className="text-emerald-500" />,
                            },
                            {
                                name: "Electric Eel",
                                desc: "Smoked salmon, neon-dill cream, capers.",
                                price: "$16",
                                icon: <Zap className="text-yellow-400" />,
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="group p-8 rounded-3xl bg-neutral-800 border border-neutral-700 hover:border-purple-500 transition-colors"
                            >
                                <div className="mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">
                                    {item.name}
                                </h3>
                                <p className="text-neutral-400 text-sm mb-6">
                                    {item.desc}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="text-xl font-mono">
                                        {item.price}
                                    </span>
                                    <button className="bg-purple-600 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FEATURES / PHILOSOPHY --- */}
            <section className="py-32 px-8 overflow-hidden">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8">
                        <h2 className="text-6xl font-bold tracking-tight">
                            Hand-Crafted <br /> Obsession.
                        </h2>
                        <p className="text-neutral-400 leading-relaxed">
                            Every SandWitch is built on a foundation of 48-hour
                            fermented sourdough. We don't just assemble; we brew
                            flavor profiles that defy the laws of culinary
                            physics.
                        </p>
                        <div className="flex gap-4">
                            <div className="px-4 py-2 bg-neutral-800 rounded-full text-xs uppercase tracking-widest border border-neutral-700">
                                Non-GMO
                            </div>
                            <div className="px-4 py-2 bg-neutral-800 rounded-full text-xs uppercase tracking-widest border border-neutral-700">
                                Artisan Bread
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="w-full aspect-square bg-gradient-to-tr from-purple-900 to-indigo-900 rounded-[4rem] rotate-3 relative overflow-hidden group">
                            {/* Visual Placeholder for a Sandwich Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-8xl group-hover:scale-110 transition-transform duration-700">
                                🥪
                            </div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section className="py-40 flex flex-col items-center justify-center bg-purple-600 text-black">
                <h2 className="text-5xl md:text-8xl font-black uppercase text-center mb-12">
                    Hungry for <br /> Magic?
                </h2>
                <button
                    ref={buttonRef}
                    className="px-12 py-6 bg-black text-white rounded-full text-xl font-bold uppercase tracking-tighter hover:bg-neutral-800 transition-colors"
                >
                    Cast Your Order
                </button>
            </section>

            {/* --- FOOTER --- */}
            <footer className="py-12 px-8 border-t border-neutral-800 text-center text-neutral-500 text-sm">
                <p>
                    &copy; 2026 SANDWITCH ENTERPRISES. STYLED WITH DARK MAGIC.
                </p>
            </footer>
        </div>
    );
};

export default SandWitch;
