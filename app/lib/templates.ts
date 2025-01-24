// templates.ts
import ClassicTemplate from "@/app/components/resume-builder/studio/templateImages/ClassicTemplate";
import ModernTemplate from "@/app/components/resume-builder/studio/templateImages/ModernTemplate";
import OriginalClassicTemplate from "../components/resume-builder/studio/templateImages/OriginalClassicTemplate";
import ClassicCustomizableTemplate from "../components/resume-builder/studio/templateImages/ClassicCustomizableTemplate";
import ClassicResume from "../components/resume-builder/studio/templates/Classic/ClassicResume";
import ClassicCustomizableResume from "../components/resume-builder/studio/templates/ClassicCustomizable/ClassicCustomizableResume";
import ModernCustomizableResume from "../components/resume-builder/studio/templates/ModernCustomizable/ModernCustomizableResume";
import CleanModularCustomizableResume from "../components/resume-builder/studio/templates/CleanModularCustomizable/CleanModularCustomizableResume";
import ElegantProfessionalCustomizableResume from "../components/resume-builder/studio/templates/ElegantProfessionalCustomizable/ElegantProfessionalCustomizableResume";
import CompactCustomizableResume from "../components/resume-builder/studio/templates/CompactCustomizable/CompactCustomizableResume";
import CompactTemplate from "../components/resume-builder/studio/templateImages/CompactTemplate";
import ElegantTemplate from "../components/resume-builder/studio/templateImages/ElegantTemplate";
import CleanTemplate from "../components/resume-builder/studio/templateImages/CleanTemplate";

export const templates = [
  {
    name: "Clean Modular Customizable",
    id: 1,
    supported_formats: ["pdf"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: CleanTemplate,
    MainComponent: CleanModularCustomizableResume,
    variants: [
      {
        id: "clean-ocean-blue",
        name: "Clean Ocean Blue",
        defaultVariant: true,
      },
      {
        id: "clean-lavender",
        name: "Clean Lavender",
        defaultVariant: false,
      },
      {
        id: "clean-warm",
        name: "Clean Warm Sage",
        defaultVariant: false,
      },
      {
        id: "clean-dusty-rose",
        name: "Clean Dusty Rose",
        defaultVariant: false,
      },
      {
        id: "clean-modern",
        name: "Clean Modern",
        defaultVariant: false,
      },
    ],
  },
  {
    name: "Classic Customizable",
    id: 2,
    supported_formats: ["pdf"],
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
        defaultVariant: false,
      },
      {
        id: "modern-neutral",
        name: "Modern Neutral",
        defaultVariant: false,
      },
      {
        id: "modern-purple",
        name: "Modern Purple",
        defaultVariant: false,
      },
      {
        id: "modern-primary",
        name: "Modern Primary",
        defaultVariant: false,
      },
    ],
  },
  {
    name: "Elegant Professional Customizable",
    id: 4,
    supported_formats: ["pdf"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ElegantTemplate,
    MainComponent: ElegantProfessionalCustomizableResume,
    variants: [
      {
        id: "elegant-classic",
        name: "Elegant Classic",
        defaultVariant: true,
      },
      {
        id: "elegant-modern",
        name: "Elegant Modern",
        defaultVariant: false,
      },
      {
        id: "elegant-minimalist",
        name: "Elegant Minimalist",
        defaultVariant: false,
      },
      {
        id: "elegant-bold",
        name: "Elegant Bold",
        defaultVariant: false,
      },
      {
        id: "elegant-purple",
        name: "Elegant Purple",
        defaultVariant: false,
      },
    ],
  },
  {
    name: "Compact Customizable",
    id: 5,
    supported_formats: ["pdf"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: CompactTemplate,
    MainComponent: CompactCustomizableResume,
    variants: [
      {
        id: "compact-default",
        name: "Compact Default",
        defaultVariant: true,
      },
      {
        id: "compact-blue",
        name: "Compact Blue",
        defaultVariant: false,
      },
      {
        id: "compact-orange",
        name: "Compact Orange",
        defaultVariant: false,
      },
      {
        id: "compact-green",
        name: "Compact Green",
        defaultVariant: false,
      },
      {
        id: "compact-black",
        name: "Compact Black",
        defaultVariant: false,
      },
    ],
  },
  {
    name: "Classic",
    id: 6,
    supported_formats: ["pdf"],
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
];

export default templates;
