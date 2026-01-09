import React from "react"
import BgCircle from "../assets/images/bg-circle.png"
import BgDots1 from "../assets/images/bg-dots-1.png"
import BgDots2 from "../assets/images/bg-dots-2.png"
import InsuranceIcon from "../assets/images/insurance_icon.png"
import LendingIcon from "../assets/images/lending_icon.png"
import HealthcareIcon from "../assets/images/healthcare_icon.png"
import { motion } from "framer-motion"

const Industries = () => {
    const diagonal = {
        hidden: (dir) => ({
            opacity: 0,
            x: dir.x,
            y: dir.y,
            scale: 0.95,
        }),
        show: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: {
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1], // premium easeOut
            },
        },
    }
    return (
        <section className="relative w-full overflow-hidden py-20">
            <div className="relative mx-auto max-w-[1440px] min-h-[720px]">

                {/* BACKGROUNDS (VISIBLE EVERYWHERE) */}
                <motion.img
                    src={BgCircle}
                    alt=""
                    initial={{ opacity: 0, x: -100, y: 100 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="
    absolute left-[-6%] top-[10%]
    w-[260px] sm:w-[320px] xl:w-auto
    opacity-40 sm:opacity-60 xl:opacity-100
    pointer-events-none
  "
                />

                <motion.img
                    src={BgDots1}
                    alt=""
                    initial={{ opacity: 0, x: 30, y: -30 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="
    absolute left-[55%] top-[8%]
    w-[120px] sm:w-[160px] xl:w-auto
    opacity-30 sm:opacity-50 xl:opacity-100
    pointer-events-none
  "
                />

                <motion.img
                    src={BgDots2}
                    alt=""
                    initial={{ opacity: 0, x: 40, y: 40 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="
    absolute right-[-4%] bottom-[6%]
    w-[120px] sm:w-[160px] xl:w-auto
    opacity-30 sm:opacity-50 xl:opacity-100
    pointer-events-none
  "
                />

                {/* HEADING */}
                <motion.div
                    variants={diagonal}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={{ x: -60, y: -40 }}
                    className="
    relative z-10 flex flex-col gap-4 text-center
    px-4 mb-14
    xl:absolute xl:left-[82px] xl:top-[103px] xl:text-left xl:px-0
  "
                >
                    <span className="bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] bg-clip-text text-transparent text-lg sm:text-xl xl:text-2xl">
                        AI-driven innovation for growth.
                    </span>

                    <h1 className="text-3xl sm:text-4xl xl:text-5xl font-semibold">
                        Industries We Empower
                    </h1>
                </motion.div>

                {/* CARDS */}
                <div className="
                    relative z-10 grid gap-8 px-4
                    grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                    xl:block xl:px-0
                ">

                    {/* INSURANCE */}
                    <motion.div
                        variants={diagonal}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={{ x: 80, y: -80 }}
                        className="w-full max-w-[320px] h-[320px] mx-auto
    flex flex-col items-center justify-center gap-4 p-6
    bg-white rounded-[20px]
    shadow-[0px_0px_20px_rgba(0,0,0,0.12)]
    xl:absolute xl:left-[102px] xl:top-[461px]"
                    >
                        <img src={InsuranceIcon} alt="" className="w-[57px] h-[57px]" />
                        <div className="text-center flex flex-col gap-4">
                            <h2 className="text-2xl font-semibold">Insurance</h2>
                            <p className="text-[#696969] font-medium">
                                Automate claims processing with accurate document validation.
                            </p>
                        </div>
                    </motion.div>

                    {/* LENDING */}
                    <motion.div
                        variants={diagonal}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={{ x: 80, y: -80 }}
                        transition={{ delay: 0.1 }}
                        className="w-full max-w-[320px] h-[320px] mx-auto
    flex flex-col items-center justify-center gap-4 p-6
    bg-white rounded-[20px]
    shadow-[0px_0px_20px_rgba(0,0,0,0.12)]
    xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:top-[303px]"
                    >
                        <img src={LendingIcon} alt="" className="w-[57px] h-[57px]" />
                        <div className="text-center flex flex-col gap-4">
                            <h2 className="text-2xl font-semibold">Lending</h2>
                            <p className="text-[#696969] font-medium">
                                Ensure faster loan approvals with fraud detection and instant verification.
                            </p>
                        </div>
                    </motion.div>

                    {/* HEALTHCARE */}
                    <motion.div
                        variants={diagonal}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={{ x: 80, y: -80 }}
                        transition={{ delay: 0.2 }}
                        className="w-full max-w-[320px] h-[320px] mx-auto
    flex flex-col items-center justify-center gap-4 p-6
    bg-white rounded-[20px]
    shadow-[0px_0px_20px_rgba(0,0,0,0.12)]
    xl:absolute xl:right-[120px] xl:top-[99px]"
                    >
                        <img src={HealthcareIcon} alt="" className="w-[57px] h-[57px]" />
                        <div className="text-center flex flex-col gap-4">
                            <h2 className="text-2xl font-semibold">Healthcare</h2>
                            <p className="text-[#696969] font-medium">
                                Streamline patient record management and ensure compliance with HIPAA standards.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section >
    )
}

export default Industries
