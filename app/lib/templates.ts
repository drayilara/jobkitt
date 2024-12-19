// templates.ts
import ClassicTemplate from "@/app/components/resume-builder/studio/templateImages/ClassicTemplate";
import ModernTemplate from "@/app/components/resume-builder/studio/templateImages/ModernTemplate";
import OriginalClassicTemplate from "../components/resume-builder/studio/templateImages/OriginalClassicTemplate";
import ClassicCustomizableTemplate from "../components/resume-builder/studio/templateImages/ClassicCustomizableTemplate";
import ClassicResume from "../components/resume-builder/studio/templates/Classic/ClassicResume";
import ClassicCustomizableResume from "../components/resume-builder/studio/templates/ClassicCustomizable/ClassicCustomizableResume";
import ModernCustomizableResume from "../components/resume-builder/studio/templates/ModernCustomizable/ModernCustomizableResume";

export const templates = [
  {
    name: "Classic",
    id: 1,
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: OriginalClassicTemplate,
    MainComponent: ClassicResume,
    variants: [
      {
        id: "classic-original",
        name: "Classic Original",
        defaultVariant: true,
      },
    ],
  },
  {
    name: "Classic Customizable",
    id: 2,
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ClassicCustomizableTemplate,
    MainComponent: ClassicCustomizableResume,
    variants: [
      {
        id: "Classic Variant 1",
        name: "Classic Variant 1",
        defaultVariant: true,
      },
      {
        id: "Classic Variant 2",
        name: "Classic Variant 2",
        defaultVariant: false,
      },
      {
        id: "Classic Variant 3",
        name: "Classic Variant 3",
        defaultVariant: false,
      },
      {
        id: "Classic Variant 4",
        name: "Classic Variant 4",
        defaultVariant: false,
      },
      {
        id: "Classic Variant 5",
        name: "Classic Variant 5",
        defaultVariant: false,
      },
    ],
  },
  {
    name: "Modern Customizable",
    id: 3,
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ModernTemplate,
    MainComponent: ModernCustomizableResume,
    variants: [
      {
        id: "modern-default",
        name: "Modern Default",
        defaultVariant: true,
      },
      {
        id: "modern-black",
        name: "Modern Black",
        defaultVariant: true,
      },
      {
        id: "modern-neutral",
        name: "Modern Neutral",
        defaultVariant: true,
      },
      {
        id: "modern-purple",
        name: "Modern Purple",
        defaultVariant: true,
      },
      {
        id: "modern-primary",
        name: "Modern Primary",
        defaultVariant: true,
      },
    ],
  },
];

export default templates;

/* 

{
  "templateId": "modern-template",
  "name": "Modern Template",
  "variants": {
    "supported": true,
    "defaultVariant": {
      "id": "modern-blue",
      "name": "Modern Blue",
      "colors": {
        "primary": "#3498db",      // Used for main elements like headings, section titles, and key highlights.
        "secondary": "#2c3e50",   // Used for less prominent elements like subheadings, dividers, or section borders.
        "accent": "#e74c3c",      // Used for emphasis elements such as hyperlinks, callouts, or badges.
        "background": "#ffffff",  // Used as the primary background color for the resume.
        "text": "#000000"         // Used for body text to ensure readability on the background.
      }
    },
    "variants": [
      {
        "id": "modern-blue",
        "name": "Modern Blue",
        "colors": {
          "primary": "#3498db",
          "secondary": "#2c3e50",
          "accent": "#e74c3c",
          "background": "#ffffff",
          "text": "#000000"
        }
      },
      {
        "id": "modern-neutral",
        "name": "Modern Neutral",
        "colors": {
          "primary": "#555555",
          "secondary": "#888888",
          "accent": "#cccccc",
          "background": "#f9f9f9",
          "text": "#333333"
        }
      }
    ]
  }
}



{
  "baseFontSize": 12,
  "scaling": {
    "header": 2,          // 2x base font size
    "subheader": 1.5,     // 1.5x base font size
    "body": 1,            // 1x base font size
    "smallText": 0.85     // 0.85x base font size
  }
}


*/
