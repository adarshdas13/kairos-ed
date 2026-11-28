import Logo from "./Logo";
import { RiArrowDownSLine, RiMenuLine, RiCloseLine } from "@remixicon/react";
import { navItems } from "../data/data";
import Search from "./Search";
import Button from "./Button";
import { useState } from "react";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  return (
    <motion.header
      className="sticky top-0 left-0 w-full bg-white border-b border-neutral-200 z-50"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center gap-8">
        {/* Logo - Always Left */}
        <div className="shrink-0 mr-auto lg:mr-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <motion.nav
          className="hidden lg:flex items-center shrink-0"
          variants={variants.fadeIn}
        >
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center gap-1 py-2 text-gray-600 hover:text-emerald-600 transition-colors"
                >
                  {item.label}
                  {item.hasDropdown && <RiArrowDownSLine />}
                </a>

                {item.hasDropdown && (
                  <ul className="absolute top-full left-0 hidden group-hover:block min-w-48 bg-white shadow-util rounded-lg border border-neutral-100 p-2">
                    {item.dropdown.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="block px-4 py-2 rounded-md text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Desktop Search and Button */}
        <motion.div
          className="hidden lg:flex items-center gap-6 ml-auto"
          variants={variants.fadeInUp}
        >
          <div className="w-72 xl:w-96">
            <Search />
          </div>
          <Button label="Sign Up" />
        </motion.div>

        {/* Mobile Menu */}
        <details className="relative lg:hidden group shrink-0">
          <summary className="list-none cursor-pointer p-3 rounded-full shadow-util hover:bg-neutral-100">
            <RiMenuLine className="group-open:hidden" size={22} />
            <RiCloseLine className="hidden group-open:block" size={22} />
          </summary>

          <nav className="absolute top-full right-0 mt-4 w-72 max-w-[calc(100vw-2rem)] bg-white shadow-util rounded-lg border border-neutral-100 p-4">
            <div className="mb-4">
              <Search />
            </div>

            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <div className="flex items-center justify-between px-4 py-2.5 rounded-lg text-gray-600 hover:text-emerald-600 hover:bg-emerald-50">
                    <a href={item.href}>{item.label}</a>

                    {item.hasDropdown && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === item.id ? null : item.id,
                          )
                        }
                        className="p-1"
                      >
                        <RiArrowDownSLine
                          className={`transition-transform duration-300 ${
                            openDropdown === item.id ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.hasDropdown && openDropdown === item.id && (
                    <ul className="pl-6 py-1">
                      {item.dropdown.map((link) => (
                        <li key={link}>
                          <a
                            href="#"
                            className="block py-2 text-sm text-gray-500 hover:text-emerald-600"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <Button label="Sign Up" />
            </div>
          </nav>
        </details>
      </div>
    </motion.header>
  );
}
