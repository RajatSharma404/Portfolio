import { ImageResponse } from "next/og";
import { SocialPreview } from "@/components/social-preview";

export const alt = "Rajat Sharma portfolio preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <SocialPreview
      title="Rajat Sharma"
      subtitle="Python & AI Systems Engineer · Co-Founder @ Pradite"
      detail="Interactive VS Code workspace featuring Hybrid GraphRAG, NotebookLM-lite, Ghost AI, and full-stack systems engineering."
      footer="portfolio-chi-self-31.vercel.app"
      accent="#e5a93c"
      glow="rgba(229, 169, 60, 0.2)"
    />,
    size,
  );
}
