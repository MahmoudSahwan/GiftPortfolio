import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins strictly once at module initialization
gsap.registerPlugin(ScrollTrigger, useGSAP);

gsap.defaults({
  duration: 0.7,
  ease: "power3.out"
});

export { gsap, ScrollTrigger, useGSAP };
