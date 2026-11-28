import { brandBannerImgs } from "../data/data";
import * as variants from "../motion/animation";
import { motion } from "motion/react";

export default function BrandBanner() {
  return (
    <motion.section
      className="w-full overflow-hidden bg-neutral-900 py-5 -skew-y-3"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <motion.div
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        variants={variants.fadeIn}
      >
        {[...brandBannerImgs, ...brandBannerImgs, ...brandBannerImgs].map(
          (img, index) => (
            <div
              key={index}
              className="flex h-17.5 w-55 shrink-0 items-center justify-center px-8"
            >
              <img
                src={img}
                alt="Brand logo"
                className="h-full w-full object-contain"
              />
            </div>
          ),
        )}
      </motion.div>
    </motion.section>
  );
}
