import React from "react"
import BgCircle2 from "../assets/images/bg-circle2.png"
import BgDots2 from "../assets/images/bg-dots-2.png"
import OurProductsImg from "../assets/images/our-products.png"
import { motion } from "framer-motion"

const OurProducts = () => {
    const slideX = {
        hidden: (x) => ({
            opacity: 0,
            x,
        }),
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    }
    return (
        <section className="relative overflow-hidden py-16 sm:py-20  ">
            {/* Background images */}
            <motion.img
                src={BgCircle2}
                alt=""
                variants={slideX}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={80}
                className="absolute right-[-10%] top-[15%] w-[500px] sm:w-[650px]"
            />
            <motion.img
                src={BgDots2}
                alt=""
                variants={slideX}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={-60}
                className="absolute left-0 top-0 w-[120px] sm:w-[150px]"
            />

            {/* Container */}
            <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
                {/* Heading */}
                <motion.div
                    variants={slideX}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={-80}
                    className="flex flex-col items-center text-center gap-4 mb-16"
                >

                    <span className="bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] bg-clip-text text-transparent text-sm sm:text-base xl:text-lg">
                        features and benefits.
                    </span>
                    <h1 className="text-3xl sm:text-4xl xl:text-5xl font-semibold">
                        Our Products
                    </h1>
                </motion.div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left content */}
                    <motion.div
                        variants={slideX}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={-100}
                        className="space-y-6"
                    >

                        <button className="inline-flex items-center justify-center px-6 py-3 rounded-full 
              bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] text-white font-bold">
                            DocSim
                        </button>

                        <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold leading-snug max-w-xl">
                            AI-Powered Document Similarity Engine
                        </h2>

                        <div className="space-y-4 text-gray-600 max-w-xl">
                            <div>
                                <p className="font-semibold text-gray-800 mb-2">Features:</p>
                                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                                    <li>Detects near-duplicates and tampered documents.</li>
                                    <li>Identifies fraudulent patterns across large repositories.</li>
                                    <li>Multi-language support for global adaptability.</li>
                                </ul>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-800 mb-2">Benefits:</p>
                                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                                    <li>Save 30% time on manual checks.</li>
                                    <li>Reduce document fraud by up to 40%.</li>
                                </ul>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-wrap gap-4 pt-4"
                        >
                            <button className="px-8 py-3 rounded-full bg-[#3E6EB4] text-white font-medium hover:opacity-90 transition">
                                Learn More
                            </button>
                            <button className="px-8 py-3 rounded-full bg-[#3E6EB4] text-white font-medium hover:opacity-90 transition">
                                Schedule a Demo
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right image placeholder */}
                    <motion.div
                        variants={slideX}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={100}
                        className="flex justify-center lg:justify-end"
                    >
                        {/* <div className="w-full max-w-md xl:max-w-lg rounded-2xl bg-gradient-to-br from-[#0B1F36] to-[#0E2C4F] aspect-square" /> */}
                        <img src={OurProductsImg} alt="" />
                    </motion.div>
                </div>
            </div>
        </section >
    )
}

export default OurProducts
