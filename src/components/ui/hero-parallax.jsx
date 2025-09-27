"use client";
import React from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

// Import all images
import img1 from "../../../public/images/img1.png";
import img2 from "../../../public/images/img2.png";
import img3 from "../../../public/images/img3.png";
import img4 from "../../../public/images/img4.png";
import img5 from "../../../public/images/img5.png";
import img6 from "../../../public/images/img6.png";
import img7 from "../../../public/images/img7.png";
import img8 from "../../../public/images/img8.png";
import img9 from "../../../public/images/img9.png";
import img10 from "../../../public/images/img10.png";
import img11 from "../../../public/images/img11.png";
import img12 from "../../../public/images/img12.png";

const productsData = [
  { title: "IELTS Speaking", thumbnail: img1, link: "#speaking" },
  { title: "IELTS Writing", thumbnail: img2, link: "#writing" },
  { title: "IELTS Reading", thumbnail: img3, link: "#reading" },
  { title: "IELTS Listening", thumbnail: img4, link: "#listening" },
  { title: "Practice Tests", thumbnail: img5, link: "#practice" },
  { title: "Study Material", thumbnail: img6, link: "#material" },
  { title: "Band Score Calculator", thumbnail: img7, link: "#calculator" },
  { title: "Vocabulary", thumbnail: img8, link: "#vocab" },
  { title: "Grammar Guide", thumbnail: img9, link: "#grammar" },
  { title: "Mock Tests", thumbnail: img10, link: "#mock" },
  { title: "Live Classes", thumbnail: img11, link: "#live" },
  { title: "Expert Mentorship", thumbnail: img12, link: "#mentor" }
];

function HeroParallax({ products = productsData }) {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig);
  const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.2, 1]), springConfig);
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), springConfig);
  const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-700, 500]), springConfig);
  return (
    <div
      ref={ref}
      className="h-[300vh] py-40 overflow-hidden  antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]">
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="">
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>
        <motion.div className="flex flex-row  mb-20 space-x-20 ">
          {secondRow.map((product) => (
            <ProductCard product={product} translate={translateXReverse} key={product.title} />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
          {thirdRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default HeroParallax;

export const Header = () => {
  return (
    <div
      className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full left-0 top-0">
      <h1 className="text-2xl md:text-7xl font-bold dark:text-white">
        Master IELTS <br /> With Confidence
      </h1>
      <p className="max-w-2xl text-base md:text-xl mt-8 dark:text-neutral-200">
        Comprehensive IELTS preparation platform with AI-powered feedback,
        expert mentorship, and detailed study materials to help you achieve
        your target band score.
      </p>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={product.title}
      className="group/product h-96 w-[30rem] relative shrink-0">
      <a href={product.link} className="block group-hover/product:shadow-2xl ">
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0"
          alt={product.title} />
      </a>
      <div
        className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
      <h2
        className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white">
        {product.title}
      </h2>
    </motion.div>
  );
};
