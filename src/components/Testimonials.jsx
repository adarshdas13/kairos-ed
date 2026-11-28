import { RiDoubleQuotesR } from "@remixicon/react";
import { testimonials } from "../data/data";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Testimonials() {
  return (
    <motion.section
      className="py-20"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <div className="container">
        {/* Title */}
        <motion.div className="space-y-1.5" variants={variants.fadeIn}>
          <h2 className="section-title">What Learners Are Saying!</h2>
          <p className="">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Unde quia
            dolorum modi, nam consequuntur provident, molestias assumenda velit
            iste quod impedit. Cumque.
          </p>
        </motion.div>

        {/* Card Wrapper */}
        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-3"
          variants={variants.fadeInUp}
        >
          {testimonials.map((testimonial) => (
            // Card
            <div
              className="bg-white border border-neutral-200 rounded-xl shadow-sm p-8 space-y-3.5 lg:nth-[2]:rotate-2"
              key={testimonial.id}
            >
              {/* icon */}
              <span className="size-8 inline-flex bg-yellow-400 items-center justify-center rounded-xl">
                <RiDoubleQuotesR />
              </span>
              <p className="text">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="size-10">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    width={150}
                    height={150}
                    className="rounded-full w-full h-full object-cover"
                  />
                </div>

                {/* Author */}
                <div>
                  <p className="text-bold">{testimonial.author}</p>
                  <p className="text truncate text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
