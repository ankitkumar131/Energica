"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

export default function GsapConfig() {
  useEffect(() => {
    // GSAP ki "target null" warning ko band karne ke liye
    gsap.config({
      nullTargetWarn: false, 
    });
  }, []);

  return null;
}