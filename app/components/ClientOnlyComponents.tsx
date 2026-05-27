"use client";

import dynamic from "next/dynamic";

export const Hero = dynamic(() => import("./Hero"), { ssr: false });
export const Problem = dynamic(() => import("./Problem"), { ssr: false });
