import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ShoppingCart, Menu, X, ArrowRight, BoxIcon } from "lucide-react";

const PRODUCTS = [
    {
        id: 1,
        name: "The Alchemist",
        category: "Signature",
        price: "18.00",
        img: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?q=80&w=800",
    },
    {
        id: 2,
        name: "Marrow & Rye",
        category: "Classic",
        price: "16.00",
        img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800",
    },
    {
        id: 3,
        name: "Green Spell",
        category: "Vegan",
        price: "14.00",
        img: "https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 4,
        name: "Cured Ritual",
        category: "Deli",
        price: "22.00",
        img: "https://shwetainthekitchen.com/wp-content/uploads/2020/08/IMG_9973.jpg",
    },
];

const App = () => {
    const containerRef = useRef(null);

    // GSAP Smooth Reveal for Images
    useEffect(() => {
        const images = document.querySelectorAll(".product-image");
        images.forEach((img) => {
            gsap.fromTo(
                img,
                { scale: 1.2, filter: "grayscale(100%)" },
                {
                    scale: 1,
                    filter: "grayscale(0%)",
                    duration: 1.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: img,
                        start: "top bottom",
                    },
                },
            );
        });
    }, []);

    return (
        <div
            ref={containerRef}
            className="bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-black selection:text-white"
        >
            {/* --- MINIMAL NAV --- */}
            <nav className="fixed top-0 w-full z-50 mix-blend-difference text-white px-6 py-8 flex justify-between items-center">
                <h1 className="text-xl font-bold tracking-widest uppercase">
                    AJ SandWitch
                </h1>
                <div className="flex items-center gap-8">
                    <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-[0.2em] font-medium">
                        <a href="#shop" className="hover:opacity-50 transition">
                            Shop
                        </a>
                        <a
                            href="#about"
                            className="hover:opacity-50 transition"
                        >
                            Philosophy
                        </a>
                    </div>
                    <button className="relative group">
                        <ShoppingCart size={20} strokeWidth={1.5} />
                        <span className="absolute -top-2 -right-2 bg-black text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center">
                            0
                        </span>
                    </button>
                </div>
            </nav>

            {/* --- HERO: MINIMAL TEXT --- */}
            <section className="h-[90vh] flex flex-col justify-center px-6 md:px-20 border-b border-neutral-200">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="text-[10px] uppercase tracking-[0.4em] mb-4 block opacity-60">
                        Est. 2026 — Solapur
                    </span>
                    <h2 className="text-6xl md:text-[10vw] font-light leading-[0.9] tracking-tighter mb-8">
                        The Art of the <br />{" "}
                        <span className="italic serif font-normal">
                            Sourdough Spell.
                        </span>
                    </h2>
                    <div className="flex items-center gap-4 group cursor-pointer w-fit">
                        <p className="text-sm font-medium border-b border-black pb-1">
                            Explore Menu
                        </p>
                        <ArrowRight
                            size={16}
                            className="group-hover:translate-x-2 transition-transform"
                        />
                    </div>
                </motion.div>
            </section>

            {/* --- ECOM SHOP GRID --- */}
            <section id="shop" className="py-24 px-6 md:px-20">
                <div className="flex justify-between items-end mb-16 border-b border-neutral-100 pb-8">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-neutral-400">
                        Selected Works
                    </h3>
                    <p className="max-w-[200px] text-[10px] leading-relaxed opacity-60">
                        Our menu is curated seasonally, focusing on rare grains
                        and local ferments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20">
                    {PRODUCTS.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[3/4] overflow-hidden bg-neutral-100 mb-6">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="product-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1">
                                        {product.category}
                                    </p>
                                    <h4 className="text-lg font-medium">
                                        {product.name}
                                    </h4>
                                </div>
                                <span className="text-sm font-light">
                                    €{product.price}
                                </span>
                            </div>
                            <button className="mt-4 w-full py-3 border border-neutral-200 text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-500">
                                Add to Order
                            </button>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- PHILOSOPHY: TEXT & WHITESPACE --- */}
            <section
                id="about"
                className="py-40 bg-white px-6 flex justify-center"
            >
                <div className="max-w-3xl text-center">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-2xl md:text-4xl leading-snug font-light text-neutral-800"
                    >
                        "We believe a sandwich is a{" "}
                        <span className="italic">conversation</span> between two
                        slices of heritage grain. No noise. Just pure, organic
                        ingredients ritualistically prepared."
                    </motion.p>
                    <div className="mt-12 h-[1px] w-20 bg-neutral-300 mx-auto" />
                </div>
            </section>

            {/* --- FOOTER: MINIMAL --- */}
            <footer className="py-20 px-6 border-t border-neutral-100">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="space-y-4">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-bold">
                            SandWitch
                        </h4>
                        <p className="text-sm text-neutral-400 max-w-[250px]">
                            Available for delivery and pick-up in the city
                            center.
                        </p>
                    </div>
                    <div className="flex gap-20">
                        <div className="space-y-2">
                            <p className="text-[10px] uppercase text-neutral-400">
                                Social
                            </p>
                            <ul className="text-sm space-y-1">
                                <li>
                                    <a
                                        href="#"
                                        className="hover:line-through transition"
                                    >
                                        BoxIcon
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:line-through transition"
                                    >
                                        Journal
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[10px] uppercase text-neutral-400">
                                Legal
                            </p>
                            <ul className="text-sm space-y-1">
                                <li>
                                    <a
                                        href="#"
                                        className="hover:line-through transition"
                                    >
                                        Privacy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:line-through transition"
                                    >
                                        Terms
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-20 pt-8 border-t border-neutral-50 flex justify-between text-[10px] text-neutral-400 uppercase tracking-widest">
                    <p>© 2026 All Rights Reserved</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
