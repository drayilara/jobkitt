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
    supported_formats: ["pdf"],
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


