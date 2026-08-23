import type { Metadata } from "next";
import { LinksPage } from "./links-page";

export const metadata: Metadata = {
  title: "Official Community Links | BFSS Tamil",
  description:
    "Official BFSS Tamil links for trading education, market updates, community access, and support.",
  alternates: {
    canonical: "/links",
  },
};

export default function Page() {
  return <LinksPage />;
}
