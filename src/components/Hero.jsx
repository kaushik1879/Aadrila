import React, { useEffect, useState, useRef } from "react"
import HeroBg from "../assets/images/hero-bg.png"
import Invoice from "../assets/images/invoice.png"
import License from "../assets/images/license.png"
import Doc from "../assets/images/doc.png"
import { useSprings, animated, to } from "@react-spring/web"
import { motion } from "framer-motion"

const images = [
    { src: License, alt: "Driving License" },
    { src: Doc, alt: "Document" },
    { src: Invoice, alt: "Invoice" },
]

const SCAN_DURATION = 2200
const HOLD_AFTER_SCAN = 400

const Hero = () => {
    const [index, setIndex] = useState(0)
    const [scanningIndex, setScanningIndex] = useState(null)
    const timeoutRef = useRef(null)

    /* AUTOPLAY */
    useEffect(() => {
        timeoutRef.current = setTimeout(() => {
            setScanningIndex(index)

            setTimeout(() => {
                setScanningIndex(null)

                setTimeout(() => {
                    setIndex((i) => (i + 1) % images.length)
                }, HOLD_AFTER_SCAN)
            }, SCAN_DURATION)
        }, 2000)

        return () => clearTimeout(timeoutRef.current)
    }, [index])

    /* RESPONSIVE DISTANCE */
    const getOffset = () => {
        if (window.innerWidth < 640) return 180
        if (window.innerWidth < 1024) return 220
        return 260
    }

    const springs = useSprings(
        images.length,
        images.map((_, i) => {
            let position = i - index
            if (position < -1) position += images.length
            if (position > 1) position -= images.length

            const isCenter = position === 0

            return {
                x: position * getOffset(),
                z: isCenter ? 0 : -260,
                scale: isCenter ? 1 : 0.6,
                blur: isCenter ? 0 : 6,
                opacity: Math.abs(position) > 1 ? 0 : 1,
                zIndex: isCenter ? 3 : 1,
                config: { tension: 220, friction: 48 },
            }
        })
    )

    return (
        <section className="relative w-full overflow-hidden py-8">
            {/* BACKGROUND */}
            <img
                src={HeroBg}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.7 }}
                >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                        <span className="bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] bg-clip-text text-transparent">
                            AI-Powered
                        </span>
                        <br />
                        Document Automation
                        <br />& Fraud Detection
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-black/70 max-w-xl">
                        Enhance security, accuracy, and efficiency with our
                        cutting-edge AI solutions for seamless document
                        processing and fraud prevention.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <button className="px-7 py-3 rounded-full bg-[#3E6EB4] text-white">
                            Get a Demo
                        </button>
                        <button className="px-7 py-3 rounded-full bg-[#3E6EB4] text-white">
                            Explore Solutions
                        </button>
                    </div>
                </motion.div>

                {/* RIGHT CAROUSEL */}
                <motion.div
                    initial={{ x: 60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.7 }}
                    className="relative flex justify-center"
                >

                    <div className="relative flex justify-center">
                        <div
                            className="relative w-[300px] h-[260px] sm:w-[360px] sm:h-[300px] md:w-[420px] md:h-[340px] flex items-center justify-center"
                            style={{ perspective: "1000px" }}
                        >
                            {springs.map(
                                ({ x, z, scale, blur, opacity, zIndex }, i) => (
                                    <animated.div
                                        key={i}
                                        className="absolute rounded-xl overflow-hidden
                                        w-[220px] sm:w-[260px] md:w-[320px]"
                                        style={{
                                            opacity,
                                            zIndex,
                                            transform: to(
                                                [x, z, scale],
                                                (x, z, s) =>
                                                    `translate3d(${x}px,0,${z}px) scale(${s})`
                                            ),
                                            filter: blur.to(
                                                (b) => `blur(${b}px)`
                                            ),
                                        }}
                                    >
                                        <img
                                            src={images[i].src}
                                            alt={images[i].alt}
                                            className="w-full rounded-xl"
                                        />

                                        {scanningIndex === i && (
                                            <div className="absolute inset-0 z-50 scan-overlay pointer-events-none" />
                                        )}
                                    </animated.div>
                                )
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* SCAN EFFECT */}
            <style>{`
.scan-overlay {
    --belt: 32px;
    position: absolute;
    inset: 0;
    z-index: 50;

    background:
        repeating-linear-gradient(
            45deg,
            rgba(162,89,255,1) 0px,
            rgba(162,89,255,1) 2px,
            transparent 2px,
            transparent 14px
        ),
        repeating-linear-gradient(
            -45deg,
            rgba(162,89,255,1) 0px,
            rgba(162,89,255,1) 2px,
            transparent 2px,
            transparent 14px
        );

    -webkit-mask: linear-gradient(
        to bottom,
        transparent calc(50% - var(--belt)),
        black calc(50% - 2px),
        black calc(50% + 2px),
        transparent calc(50% + var(--belt))
    );
    mask: linear-gradient(
        to bottom,
        transparent calc(50% - var(--belt)),
        black calc(50% - 2px),
        black calc(50% + 2px),
        transparent calc(50% + var(--belt))
    );

    animation: thinCrissScan ${SCAN_DURATION}ms linear 2 alternate forwards;
    opacity: 0.9;
}

@keyframes thinCrissScan {
    from { transform: translateY(-120%); }
    to   { transform: translateY(120%); }
}
            `}</style>
        </section >
    )
}

export default Hero
