import { LatestPanel } from "../_components/LatestPanel";

export const metadata = {
  title: "News and reading",
  description: "Recent writing, worked examples, and new publications from RedQuadrant and Benjamin P Taylor.",
  alternates: { canonical: "/news/" },
};

export default function News() {
  return (
    <div className="site-frame">
      <LatestPanel heading="h1" />
    </div>
  );
}
