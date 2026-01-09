import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"
import { ArrowLeft, ArrowRight } from "lucide-react"
import BgDots from "../assets/images/bg-dots-1.png"
import BgDots2 from "../assets/images/bg-dots-2.png"
import { motion } from "framer-motion"

import "swiper/css"
import "swiper/css/navigation"

const blogs = [
    {
        id: 1,
        title: "How AI is Revolutionizing Document Management for Enterprises",
        date: "24 July, 2023",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and..."
    },
    {
        id: 2,
        title: "Top 5 Fraud Prevention Strategies for Financial Institutions",
        date: "24 July, 2023",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and..."
    },
    {
        id: 3,
        title: "The Future of OCR: From Basic Extraction to AI-Driven Intelligence",
        date: "24 July, 2023",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and..."
    },
    {
        id: 4,
        title: "The Future of OCR: From Basic Extraction to AI-Driven Intelligence",
        date: "24 July, 2023",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and..."
    }
]

const Blogs = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 100 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    }
    return (
        <section className="relative py-16 sm:py-20 overflow-hidden">
            {/* Background dots */}
            <motion.img
                src={BgDots}
                alt=""
                className="w-20 lg:w-auto"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
            />

            <div className="absolute right-2 top-56 hidden lg:block">
                <img src={BgDots2} alt="" className="w-64" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
                {/* Heading */}
                <div className="text-center max-w-4xl mx-auto mb-14">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
                        Blogs
                    </h2>

                    <div className="flex flex-col text-base sm:text-lg md:text-2xl bg-gradient-to-r from-[#CD6028] to-[#3E6EB4] bg-clip-text text-transparent">
                        <p>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </p>
                        <p>
                            Lorem Ipsum has been the industry's standard.
                        </p>
                    </div>
                </div>

                {/* Swiper */}
                <Swiper
                    modules={[Autoplay, Navigation]}
                    loop
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    navigation={{
                        nextEl: ".blog-next",
                        prevEl: ".blog-prev"
                    }}
                    spaceBetween={32}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 }
                    }}
                    className="pb-12"
                >
                    {blogs.map((blog) => (
                        <SwiperSlide key={blog.id} className="flex justify-center pb-12">
                            <motion.div
                                className="relative w-full sm:max-w-[320px] mx-auto"
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                {/* Gradient shadow */}
                                <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 w-[100%] 
                                sm:w-[110%] h-14 sm:h-20 rounded-xl bg-gradient-to-r from-purple-200 via-indigo-200 
                                to-blue-100 opacity-80 z-0"/>

                                {/* Card */}
                                <div className="relative bg-white rounded-xl border border-gray-100 shadow-sm z-10">
                                    <div className="p-5  pb-5 ">
                                        <h3 className="font-semibold text-sm sm:text-base leading-snug mb-2 sm:mb-3">
                                            {blog.title}
                                        </h3>

                                        <span className="text-xs sm:text-sm text-blue-500">
                                            {blog.date}
                                        </span>

                                        <p className="text-xs sm:text-sm text-gray-600 mt-2 sm:mt-3 line-clamp-4">
                                            {blog.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation buttons */}
                <div className="flex justify-center gap-3 sm:gap-4 mt-6">
                    <button className="blog-prev w-10 h-10 rounded-lg bg-[#3E6EB4] text-white flex items-center justify-center">
                        <ArrowLeft size={18} />
                    </button>

                    <button className="blog-next w-10 h-10 rounded-lg bg-[#3E6EB4] text-white flex items-center justify-center">
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Blogs
