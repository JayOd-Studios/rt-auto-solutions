import type { Metadata } from "next";
import NotFoundContent from "@/components/site/NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you were looking for could not be found. Head back to the RT Auto Solutions home page or contact the shop in St. John's, NL.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
