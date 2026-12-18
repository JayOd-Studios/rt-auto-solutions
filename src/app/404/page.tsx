import NotFoundContent from "@/components/site/NotFoundContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Page Not Found",
  description:
    "The page you were looking for could not be found. Head back to the RT Auto Solutions home page or contact the shop in St. John's, NL.",
  path: "/404",
});

export default function NotFoundPage() {
  return <NotFoundContent />;
}
