import { Layout } from "@/components/layout/layout";
import { ThinkingContent } from "@/components/sections/thinking-content";

export const metadata = {
  title: "Perspective | Jonathan Schneider",
  description:
    "How Jonathan Schneider approaches problems across analytics, finance, risk and emerging technologies.",
};

export default function ThinkingPage() {
  return (
    <Layout>
      <ThinkingContent />
    </Layout>
  );
}
