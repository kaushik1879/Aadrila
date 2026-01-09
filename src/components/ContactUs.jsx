import React from "react"
import PinIcon from "../assets/images/pin-icon.png"
import BgDots2 from "../assets/images/bg-dots-2.png"
import { motion } from "framer-motion"

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: "easeOut" },
    },
}

const ContactUs = () => {
    return (
        <section className="w-full bg-white relative ">
            {/* MAIN CONTENT */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-16 relative">
                <img
                    src={BgDots2}
                    alt=""
                    className="absolute left-[-8%] top-0 w-[120px] sm:w-[250px]"
                />

                {/* GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* LEFT CONTENT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <h1 className="font-semibold text-4xl sm:text-5xl mb-4">
                            Contact Us
                        </h1>

                        <div className="text-base sm:text-lg bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] bg-clip-text text-transparent mb-8">
                            <p>Lorem Ipsum is simply dummy text of the printing and</p>
                            <p>typesetting industry. Lorem Ipsum has been the industry's</p>
                        </div>

                        {/* US OFFICE */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-2">
                                <img src={PinIcon} alt="" className="w-[11px] h-[16px]" />
                                <p className="underline font-bold">U.S. Office</p>
                            </div>
                            <p className="text-sm leading-relaxed">
                                Aadrila Technologies INC,
                                <br />
                                8 The Green, Ste R, in the City of Dover County of Kent Zip Code
                                19901.
                            </p>
                        </div>

                        {/* INDIA OFFICE */}
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <img src={PinIcon} alt="" className="w-[11px] h-[16px]" />
                                <p className="underline font-bold">India Office</p>
                            </div>
                            <p className="text-sm leading-relaxed">
                                Aadrila Technologies Private Limited,
                                <br />
                                Unit 707, Lotus Trade Centre, Sahakar Nagar, New Link Road, Near
                                D.N. Nagar, Andheri West,
                                <br />
                                Mumbai, Maharashtra 400053.
                            </p>
                        </div>
                    </motion.div>

                    {/* RIGHT FORM (OVERLAPPING) */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-20 lg:-mb-40"
                    >
                        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
                            <form className="space-y-6 py-12">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <input
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4]"
                                        placeholder="Full Name"
                                    />
                                    <input
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4]"
                                        placeholder="Email"
                                    />
                                    <input
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4]"
                                        placeholder="Phone Number"
                                    />
                                    <input
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4]"
                                        placeholder="Company Name"
                                    />
                                </div>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4]"
                                    placeholder="Inquiry Type"
                                />

                                <textarea
                                    rows="5"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E6EB4] resize-none"
                                    placeholder="Message"
                                />

                                <button className="w-full bg-[#3E6EB4] text-white py-3 rounded-full font-medium">
                                    Send Inquiry
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="w-full bg-[#3E6EB4] text-white relative z-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
                    <p className="text-sm mb-3">
                        © 2025 by Aadrila Technologies Private Limited
                        <span className="block sm:inline"> CIN U74999UP2017PTC094688</span>
                    </p>

                    <p className="text-sm leading-relaxed max-w-3xl">
                        Registered Address: B-1, 127/K, Sector-K Aliganj, Lucknow,
                        <br />
                        Lucknow, Uttar Pradesh, India, 226024
                    </p>
                </div>
            </footer>
        </section>
    )
}

export default ContactUs
