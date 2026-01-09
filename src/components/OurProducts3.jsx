import React from "react"
import BgCircle2 from "../assets/images/bg-circle2.png"
import BgDots2 from "../assets/images/bg-dots-2.png"
import OurProductsImg3 from "../assets/images/our-products3.png"
import { motion } from "framer-motion"

const OurProducts3 = () => {
    const slideX = {
        hidden: (x = 0) => ({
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

    const slideY = {
        hidden: (y = 0) => ({
            opacity: 0,
            y,
        }),
        show: {
            opacity: 1,
            y: 0,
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
                variants={slideY}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={-80}
                className="absolute right-[-10%] top-0 w-[500px] sm:w-[650px]"
            />
            <motion.img
                src={BgDots2}
                alt=""
                variants={slideY}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={60}
                className="absolute left-[12%] top-[7%] w-[120px] sm:w-[250px]"
            />

            {/* Container */}
            <div className="relative max-w-6xl mx-auto px-6 lg:px-12">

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
                            Doxtract
                        </button>

                        <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold leading-snug max-w-xl">
                            Extract, Validate, and Process Documents with Ease
                        </h2>

                        <div className="space-y-4 text-gray-600 max-w-xl">
                            <div>
                                <p className="font-semibold text-gray-800 mb-2">Features:</p>
                                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                                    <li>OCR and NLP-based data extraction.</li>
                                    <li>Handles unstructured documents across industries.</li>
                                    <li>Validates fields using external data sources.</li>
                                </ul>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-800 mb-2">Benefits:</p>
                                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                                    <li>Process 10,000+ documents in minutes.</li>
                                    <li>Achieve 99% data accuracy with AI-driven validation.</li>
                                </ul>
                            </div>
                        </div>

                        <motion.div
                            variants={slideY}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            custom={30}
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
                        <img src={OurProductsImg3} alt="" />
                    </motion.div>
                </div>
            </div>
        </section >
    )
}

export default OurProducts3
