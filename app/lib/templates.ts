// templates.ts
import ClassicTemplate from "@/app/components/resume-builder/studio/templateImages/ClassicTemplate";
import ModernTemplate from "@/app/components/resume-builder/studio/templateImages/ModernTemplate";

type Template = {
  name: string;
  supported_formats: string[];
  use_case: string;
  SvgComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
};

export const templates: Template[] = [
  {
    name: "Classic",
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ClassicTemplate,
  },
  {
    name: "Modern",
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ModernTemplate,
  },
  {
    name: "Modern",
    supported_formats: ["pdf", "docx"],
    use_case:
      "Ideal for showcasing key skills and experience in a clear, concise format, perfect for entry-level roles.",
    SvgComponent: ModernTemplate,
  },
];

export default templates;
