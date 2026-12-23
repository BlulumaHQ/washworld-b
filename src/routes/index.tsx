import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site-chrome";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("Washworld | 24/7 Car Wash in Richmond, Surrey, Maple Ridge, Abbotsford & Chilliwack"),
  component: () => (
    <Layout>
      <Home />
    </Layout>
  ),
});
