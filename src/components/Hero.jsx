import { RiStarFill } from "@remixicon/react";
import Button from "./Button";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Hero() {
  return (
    <section className="pt-12 lg:pt-18 pb-20">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: true }}
        className="container grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center"
      >
        {/* Content */}
        <div className="space-y-2.5 sm:text-center lg:text-left">
          {/* Badge */}
          <motion.div
            className="bg-yellow-400 px-3 inline-flex items-center gap-1 py-1 -rotate-2 transform"
            variants={variants.fadeInUp}
          >
            {/* Stars */}
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <RiStarFill key={i} size={12} />
              ))}
            </div>
            <p className="text-xs font-bold tracking-wider">"A JOY TO USE"</p>
          </motion.div>
          <motion.h1
            className="font-semibold text-4xl leading-[1.1] md:text-5xl lg:text-6xl"
            variants={variants.fadeInUp}
          >
            Professional & Lifelong learning comes here
          </motion.h1>
          <motion.p
            className="max-w-lg text-neutral-600 sm:mx-auto lg:mx-0"
            variants={variants.fadeInUp}
          >
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam
            dolorum soluta molestias necessitatibus odit, rerum asperiores
            quisquam, amet labore consequuntur, explicabo nihil veritatis. Velit
            eligendi reiciendis distinctio unde?
          </motion.p>
          {/* Btns */}
          <motion.div className="grid mt-7 gap-4 sm:flex sm:justify-center lg:justify-start" variants={variants.fadeInUp}>
            <Button label={"Get Started"} primary />
            <Button label={"Explore Courses"} />
          </motion.div>
        </div>

        {/* Image */}
        <motion.div className="relative mx-auto p-5" variants={variants.fadeIn}>
          <div className="w-full max-w-92.5 shadow-img mx-auto rounded-t-full bg-emerald-600 flex items-center justify-center overflow-hidden">
            <img
              src="/images/hero-img.png"
              alt="hero image"
              width={440}
              height={592}
            />
          </div>

          {/* Decorations */}
          <img
            src="/images/book-icon.png"
            alt="book icon"
            width={64}
            height={64}
            className="absolute top-20 left-0 -rotate-16"
          />
          <img
            src="/images/star-icon.png"
            alt="star icon"
            width={64}
            height={64}
            className="absolute top-20 right-0"
          />

          {/* Card */}
          <div className="bg-white shadow-util absolute left-0 bottom-20 px-8 py-6 rounded-lg sm:-left-10 space-y-2">
            <span className="bg-emerald-100 flex justify-center items-center rounded-lg">
              <img
                src="/images/hero-card-icon.png"
                alt="hero card icon"
                height={64}
                width={64}
              />
            </span>
            <p className="text-center">
              <span className="font-bold">100K+</span> Students <br /> Learn
              Daily
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
