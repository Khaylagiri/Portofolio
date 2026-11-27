import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Software Developer",
          "Full Stack Developer",
          "Web Developer",
          "Frontend Developer",
          "Backend Developer",
          "Mobile Developer",
          "Flutter Developer",
          "AI Developer",
          "Computer Vision Developer",
          "UI/UX Designer",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;