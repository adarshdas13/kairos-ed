import { RiStarFill } from "@remixicon/react";
import { courses } from "../data/data";
import Button from "./Button";
import { useState } from "react";
import { motion } from "motion/react";
import * as variants from "../motion/animation";

export default function Courses() {
  const [activetab, setActiveTab] = useState("All");
  const filterCourse = courses.filter((courses) => {
    if (activetab === "All") return true;
    return courses.category === activetab;
  });
  return (
    <motion.section
      className="py-20 bg-gray-50"
      variants={variants.staggerContainer}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: true }}
    >
      <div className="container">
        {/* title */}
        <motion.div className="text-center space-y-2.5" variants={variants.fadeInUp}>
          <h2 className="section-title">Explore Courses</h2>
          <p className="mx-auto text max-w-2xl">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eaque
            labore earum officiis harum, temporibus placeat sequi voluptatem
            ullam, nobis dicta eius modi?
          </p>
        </motion.div>

        {/* wrapper */}
        <div className="mt-7">
          {/* tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            variants={variants.fadeIn}
          >
            {["All", "Popular", "Recent", "Design", "Marketing", "Coding"].map(
              (tab) => (
                <button
                  onClick={() => setActiveTab(tab)}
                  className={`shadow-util px-6 py-2.5 rounded-full font-medium transition
                  ${activetab === tab ? " bg-emerald-200 hover:bg-emerald-300 focus:bg-emerald-400" : "hover:bg-neutral-100 focus:bg-neutral-200"}`}
                  key={tab}
                >
                  {tab}
                </button>
              ),
            )}
          </motion.div>

          {/* card wrapper */}
          <motion.div
            className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-3"
            variants={variants.fadeInUp}
          >
            {filterCourse.map((course) => (
              // Card
              <div
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:border-black transition focus:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:border-black"
                key={course.id}
              >
                {/* Image */}
                <div className="h-48 w-full overflow-hidden flex items-center justify-center relative">
                  <img
                    src={course.img}
                    alt={course.title}
                    width={course.width}
                    height={course.height}
                    className="w-full h-full object-cover"
                  />
                  {course.isNew === true && (
                    <div className="absolute top-4 right-4 bg-yellow-300 p-1.5 transform rotate-3 shadow-sm">
                      <span className="text-xs font-bold">New</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-2">
                  <h3 className="font-bold text-lg">{course.title}</h3>
                  <p className="text">BY {course.author}</p>
                  <div className="flex justify-between items-center">
                    {/* rate */}
                    <div className="flex items-center gap-1">
                      <span className="shrink-0 bg-yellow-100 p-1 text-yellow-600 inline-flex">
                        <RiStarFill size={12} />
                      </span>
                      <p className="text-sm font-bold">{course.rating}</p>
                      <p className="text-xs text-neutral-500">
                        ({course.reviews})
                      </p>
                    </div>
                    <p className="text-lg font-bold">${course.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          <Button
            label={"Explore All Courses"}
            primary
            classes={`mt-12 mx-auto block`}
          />
        </div>
      </div>
    </motion.section>
  );
}
