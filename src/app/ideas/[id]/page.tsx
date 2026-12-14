import { ideas } from "@/data/portfolio";
import ThesisPage from "./ThesisPage";

// Pre-render one HTML page per idea so the site can be a static export.
export function generateStaticParams() {
  return ideas.map((idea) => ({ id: idea.id }));
}

export default function Page() {
  return <ThesisPage />;
}
