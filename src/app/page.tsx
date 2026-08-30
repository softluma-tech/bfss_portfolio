import type { Metadata } from "next";
import { LinksView } from "./links-view";

export const metadata: Metadata = {
  title: "Official Community Links | BFSS Tamil",
  description:
    "Official BFSS Tamil links for trading education, market updates, community access, and support.",
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <LinksView />;
}
