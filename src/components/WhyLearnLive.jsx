import { RiCheckboxCircleLine } from "@remixicon/react";
import { benefits } from "../data/data";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function WhyLearnLive() {
  return (
    <motion.section
      className="py-20"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <div className="container grid gap-16 lg:grid-cols-[0.7fr_1fr] lg:items-center">
        {/* Image */}
        <motion.div
          className="relative mx-auto p-5 order-1 lg:order-first"
          variants={variants.fadeIn}
        >
          <div className="w-full max-w-90 shadow-img mx-auto rounded-t-full bg-emerald-600 flex items-center justify-center overflow-hidden pt-9 px-2.5">
            <img
              src="/images/section-img.png"
              alt="section image"
              width={440}
              height={592}
            />
          </div>

          {/* Decorations */}
          <img
            src="/images/star-icon.png"
            alt="star icon"
            width={64}
            height={64}
            className="absolute top-20 right-0"
          />
        </motion.div>

        {/* Content */}
        <motion.div variants={variants.fadeInUp}>
          <h2 className="section-title mb-2">Why Learn With Kairos ?</h2>
          <p className="text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae
            molestiae totam quaerat laboriosam labore dolore minima,
            perspiciatis sit iste consequatur exercitationem harum sunt soluta.
            Nulla aut sit alias?
          </p>

          {/* List */}
          <ul className="space-y-4 mt-8">
            {benefits.map((benefit) => (
              <li className="gap-3 flex items-start" key={benefit}>
                <span className="text-emerald-600 shrink-0">
                  <RiCheckboxCircleLine />
                </span>
                <p className="text font-medium">{benefit}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.section>
  );
}
