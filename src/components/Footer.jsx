import {
  RiInstagramFill,
  RiLinkedinFill,
  RiTwitterXFill,
  RiYoutubeFill,
} from "@remixicon/react";
import Logo from "./Logo";
import { footerLinks } from "../data/data";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Footer() {
  return (
    <motion.footer
      className="bg-neutral-900 text-white pt-16 pb-9"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <motion.div
        className="container space-y-14 sm:space-y-20"
        variants={variants.fadeInUp}
      >
        {/* Footer top */}
        <div className="grid gap-5 lg:gap-8 sm:grid-cols-2 md:grid-cols-3 ">
          {/* Footer logo */}
          <motion.div className="space-y-4" variants={variants.fadeIn}>
            <Logo />
            <p className="text-neutral-400">
              We're rebels. We're misfits. But mostly, we're here to liberate
              learning. To challenge convention. To question the obvious. To
              make education everything it could be, and then some. We're
              Kairos. And we're very, very good at what we do. We have to be.
            </p>

            {/* Social links */}
            <motion.div
              className="flex items-center gap-4"
              variants={variants.fadeIn}
            >
              {[
                RiInstagramFill,
                RiTwitterXFill,
                RiYoutubeFill,
                RiLinkedinFill,
              ].map((Icon) => (
                <a
                  href="#"
                  className="bg-neutral-800 p-2 rounded-full hover:bg-emerald-600 transition-colors  focus:bg-emerald-600"
                >
                  <Icon />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* List */}
          {footerLinks.map((item) => (
            <div className="space-y-3" key={item}>
              <p className="font-bold text-lg">{item.title}</p>
              <ul className="space-y-2">
                {item.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-emerald-400 focus:text-emerald-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Footer bottom */}
        <div className="flex flex-wrap gap-x-8 justify-between items-center gap-y-3">
          <p className="text-neutral-400">
            &copy; {new Date().getFullYear()} Kairos.All Rights Reserved.
          </p>

          {/* links */}
          <div className="flex gap-5 flex-wrap">
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map(
              (label) => (
                <a
                  href="#"
                  key={label}
                  className="text-neutral-400 hover:text-emerald-400 focus:text-emerald-400 transition-colors"
                >
                  {label}
                </a>
              ),
            )}
          </div>
        </div>
      </motion.div>
    </motion.footer>
  );
}
