"use client";

import React from "react";
import type { IconType } from "react-icons";
import { FaDocker, FaGitAlt, FaGithub } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiJavaLine } from "react-icons/ri";
import { SiMysql, SiReact, SiSpringboot } from "react-icons/si";
import InfiniteCarousel from "./carousel";

const TECH_ICONS: { icon: IconType; sizeClass?: string }[] = [
  { icon: RiJavaLine },
  { icon: SiSpringboot },
  { icon: IoLogoJavascript },
  { icon: SiReact },
  { icon: SiMysql },
  { icon: FaDocker },
  { icon: FaGitAlt },
  { icon: FaGithub },
];

export default function Tech() {
  return (
    <div id="skills" className="max-w-screen-lg mx-5 lg:mx-auto flex justify-center items-center mt-6 relative before:content-[''] before:absolute before:left-0 before:top-0 before:w-20 before:h-full before:bg-gradient-to-r before:from-background before:to-transparent before:z-10 after:content-[''] after:absolute after:right-0 after:top-0 after:w-20 after:h-full after:bg-gradient-to-l after:from-background after:to-transparent after:z-10">
      <InfiniteCarousel
        items={TECH_ICONS.map(({ icon: Icon, sizeClass }, index) => (
          <Icon
            key={index}
            aria-hidden="true"
            className={`text-primary hover:text-destructive ${
              sizeClass ?? "h-10 w-10"
            }`}
          />
        ))}
      />
    </div>
  );
}
