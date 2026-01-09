import React, { useEffect, useState } from "react"
import Logo from "../assets/images/logo.svg"
import { motion } from "framer-motion"

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
            ${scrolled
                    ? "bg-white/80 backdrop-blur-md shadow-sm"
                    : "bg-white/10 backdrop-blur-md"
                }`}
        >
            <div className="mx-auto max-w-[1440px] h-[72px] sm:h-[85px]
                px-4 sm:px-8 lg:px-20
                flex items-center justify-between"
            >
                {/* LOGO */}
                <motion.img
                    src={Logo}
                    alt="Logo"
                    layoutId="logo"
                    transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20,
                    }}
                    className="w-[140px] sm:w-[160px] lg:w-[179px]"
                />

                {/* DESKTOP NAV */}
                <motion.ul
                    initial="hidden"
                    animate="show"
                    variants={{
                        hidden: {},
                        show: {
                            transition: { staggerChildren: 0.08, delayChildren: 0.6 },
                        },
                    }}
                    className="hidden lg:flex items-center gap-8"
                >
                    {[
                        "Home",
                        "Industries",
                        "Products",
                        "Blog",
                        "Contact Us",
                        "About Us",
                    ].map((item, i) => (
                        <motion.li
                            key={item}
                            variants={{
                                hidden: { y: -10, opacity: 0 },
                                show: { y: 0, opacity: 1 },
                            }}
                        >
                            <a>{item}</a>
                        </motion.li>
                    ))}
                </motion.ul>

                {/* DESKTOP CTA */}
                <motion.button
                    initial={{ x: 10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="hidden lg:block px-8 py-3 rounded-full bg-[#3E6EB4]
    text-white font-medium hover:opacity-90 transition"
                >
                    Get a Demo
                </motion.button>

                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setOpen(!open)}
                    className="relative w-8 h-8 lg:hidden"
                >
                    {/* Top line */}
                    <span
                        className={`absolute left-0 w-8 h-[2px] bg-black rounded-full
        transition-all duration-300
        ${open
                                ? "top-1/2 rotate-45"
                                : "top-2 rotate-0"
                            }`}
                    />

                    {/* Middle line */}
                    <span
                        className={`absolute left-0 top-1/2 w-8 h-[2px] bg-black rounded-full
        transition-all duration-300
        ${open ? "opacity-0" : "opacity-100"}
        `}
                    />

                    {/* Bottom line */}
                    <span
                        className={`absolute left-0 w-8 h-[2px] bg-black rounded-full
        transition-all duration-300
        ${open
                                ? "top-1/2 -rotate-45"
                                : "bottom-2 rotate-0"
                            }`}
                    />
                </button>
            </div>

            {/* MOBILE MENU */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300
                ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}
            >
                <div className="px-6 py-6 bg-white/90 backdrop-blur-md">
                    <ul className="flex flex-col gap-4 text-center">
                        {[
                            "Home",
                            "Industries",
                            "Products",
                            "Blog",
                            "Contact Us",
                            "About Us",
                        ].map((item, i) => (
                            <li key={i}>
                                <a
                                    href="#"
                                    className={`block py-2 text-base transition
                                    ${item === "Home"
                                            ? "text-[#3E6EB4] font-medium"
                                            : "text-black/80 hover:text-[#3E6EB4]"
                                        }`}
                                    onClick={() => setOpen(false)}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.4 }}
                        whileTap={{ scale: 0.96 }}
                        className="mt-6 w-full py-3 rounded-full bg-[#3E6EB4]
    text-white font-medium"
                    >
                        Get a Demo
                    </motion.button>
                </div>
            </div>
        </header>
    )
}

export default Navbar
