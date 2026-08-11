"use client";

import React from "react";
import InfiniteCarousel from "../carousel";
import { IoLogoJavascript } from "react-icons/io5";
import { TbBrandReact } from "react-icons/tb";
import { RiJavaLine } from "react-icons/ri";
import { SiSpringboot, SiMysql } from "react-icons/si";
import { FaDocker, FaGitAlt, FaGithub } from "react-icons/fa";

export default function WorkPage() {
  return (
    <div id="skills" className="max-w-screen-xl mt-6 md:mt-10 mx-4 xl:mx-auto">
      <div className="w-full flex flex-col items-center">
        <div className="flex justify-center">
          <svg width="150" height="100" xmlns="http://www.w3.org/2000/svg">
            <text
              x="10"
              y="40"
              fontFamily="Arial, sans-serif"
              fontSize="24"
              stroke="currentColor"
              fill="none"
            >
              Skills
            </text>
            <rect x="10" y="50" width="130" height="4" fill="currentColor" opacity="0.5" />
          </svg>
        </div>

        <div className="w-full grid md:grid-cols-3 gap-6 px-4 md:px-0">
          <div>
            <strong className="underline">Backend Development</strong>
            <p className="mt-2 pl-4 relative before:content-['•'] before:absolute before:left-0">
              Java and Spring Boot focused development with REST APIs, Spring Security, and Spring AI.
            </p>
          </div>
          <div>
            <strong className="underline">Frontend Development</strong>
            <p className="mt-2 pl-4 relative before:content-['•'] before:absolute before:left-0">
              JavaScript and React for responsive interfaces and practical user experiences.
            </p>
          </div>
          <div>
            <strong className="underline">Tools &amp; Databases</strong>
            <p className="mt-2 pl-4 relative before:content-['•'] before:absolute before:left-0">
              MySQL, Docker, Git, and GitHub for application development and delivery.
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center mt-8 w-full">
          <InfiniteCarousel
            items={[
              <RiJavaLine key="java" className="text-primary h-10 w-10" />,
              <SiSpringboot key="spring" className="text-primary h-10 w-10" />,
              <IoLogoJavascript key="js" className="text-primary h-10 w-10" />,
              <TbBrandReact key="react" className="text-primary h-10 w-10" />,
              <SiMysql key="mysql" className="text-primary h-10 w-10" />,
              <FaDocker key="docker" className="text-primary h-10 w-10" />,
              <FaGitAlt key="git" className="text-primary h-10 w-10" />,
              <FaGithub key="github" className="text-primary h-10 w-10" />,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
