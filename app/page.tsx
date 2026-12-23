import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";

// Static portfolio markup is maintained alongside this page and read at build time.
const portfolio = readFileSync(join(process.cwd(), "app", "portfolio.html"), "utf8");

export default function Home() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: portfolio }} />
      <Script src="/portfolio.js" strategy="afterInteractive" />
    </>
  );
}
