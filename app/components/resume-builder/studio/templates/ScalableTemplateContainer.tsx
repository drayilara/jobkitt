import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import '@/app/fonts.css'
import { useEffect, useRef, useState } from "react";
import { debounce } from "lodash";

const ScalableTemplateContainer = ({ children }) => {
  const { toolbarProps } = useResumeBuilder();
  const fontClass =
  {
    Roboto: "'Roboto', sans-serif",
    Montserrat: "'Montserrat', sans-serif",
    Playfair: "'Playfair Display', serif",
    Lora: "'Lora', serif",
    Merriweather: "'Merriweather', serif",
    OpenSans: "'Open Sans', sans-serif",
    Pacifico: "'Pacifico', cursive",
    DancingScript: "'Dancing Script', cursive",
    Allura: "'Allura', cursive",
    Lato: "'Lato', sans-serif",
    Quicksand: "'Quicksand', sans-serif",
    Raleway: "'Raleway', sans-serif"
  }[toolbarProps.font] || "'Roboto', sans-serif";
  

  const lineHeightClass =
    {
      "1.4": "leading-[1.4]",
      "1.5": "leading-[1.5]",
      "1.6": "leading-[1.6]",
    }[toolbarProps.lineHeight] || "leading-[1.5]";

  const resumeContentRef = useRef(null);
  const [scaledHeight, setScaledHeight] = useState({
    xsm: 0,
    sm: 0,
    md: 0,
    lg: 0,
    xlg: 0,
  });

  useEffect(() => {
    const updateScaledHeight = debounce(() => {
      if (resumeContentRef.current) {
        const originalHeight = resumeContentRef.current.offsetHeight;
        setScaledHeight({
          xsm: originalHeight * 0.35 + 70,
          sm: originalHeight * 0.4 + 95,
          md: originalHeight * 0.5 + 95,
          lg: originalHeight * 0.9 + 95,
          xlg: originalHeight * 0.9 + 120,
        });
      }
    }, 200);

    updateScaledHeight();

    return () => {
      updateScaledHeight.cancel();
    };
  }, [toolbarProps.lineHeight, toolbarProps.fontSize]);

  return (
    <div className={`scalable-container `}>
      <div
        ref={resumeContentRef}
        id="resume-container"
        className={`rounded-[6px] mt-[50px] max-[1300px]:mt-0  ${lineHeightClass} transition-[font-family]`}
        style={{ fontFamily: fontClass }}
      >
        {children}
      </div>

      {/*  inline styles */}
      <style jsx>{`
        .scalable-container {
          transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (min-width: 0px) {
          .scalable-container {
            height: ${scaledHeight.xsm}px;
          }
        }
        @media (min-width: 350px) {
          .scalable-container {
            height: ${scaledHeight.sm}px;
          }
        }
        @media (min-width: 480px) {
          .scalable-container {
            height: ${scaledHeight.md}px;
          }
        }
        @media (min-width: 736px) {
          .scalable-container {
            height: ${scaledHeight.lg}px;
          }
        }
        @media (min-width: 1000px) {
          .scalable-container {
              height: ${scaledHeight.xlg}px;
          }
        @media (min-width: 1300px) {
          .scalable-container {
            height: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ScalableTemplateContainer;
