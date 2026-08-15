import React from "react";
import { useLottie } from "lottie-react";
import resumeAnimationData from "./assets/Resume.json";
import "./styles/App.css";

export default function ResumeAnimation() {
  const options = {
    animationData: resumeAnimationData,
    loop: true,
    autoplay: true,
  };

  const { View } = useLottie(options);

  return <div className="animation-wrapper">{View}</div>;
}
