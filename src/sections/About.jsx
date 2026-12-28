import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Driven by curiosity.
  Inspired by innovation.`;
  const aboutText = `I'm passionate about building modern web applications that combine creativity, functionality, and performance. From designing responsive user interfaces to developing powerful backend systems,I enjoy turning ideas into meaningful digital solutions.
   When I'm not coding:
💡 Exploring new technologies and development tools.
🚀 Building creative projects and experimenting with new ideas.
💻 Improving my skills through hands-on learning.
🌐 Exploring innovative ways to solve real-world problems.
✨ Turning challenges into opportunities to grow.`;
  const imgRef = useRef(null);
  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  });
  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Discover my journey"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-16 px-10 pb-16 text-xl font-light tracking-wide lg:flex-row md:text-2xl lg:text-3xl text-white/60">
        <img
          ref={imgRef}
          src="images/me.jpeg"
          alt="man"
          className="w-md rounded-3xl"
        />
        <div className="flex flex-col w-full">
        <AnimatedTextLines text={aboutText} className={"w-full"} />
        <button 
          onClick={() => window.open("https://drive.google.com/file/d/1vl4sP6UMmhu4Kj8Xqj3JM2GNOcVOPCBr/view?usp=sharing", "_blank")}
          className="px-4 py-2 mt-6 text-sm font-medium text-black bg-white rounded-md hover:bg-gray-200 transition-colors duration-300 w-fit"
>
          Download Resume
        </button>
      </div>
      </div>
    </section>
  );
};

export default About;
