import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Features } from "@/components/sections/features";
import { Difference } from "@/components/sections/difference";
import { DownloadCta } from "@/components/sections/download-cta";
import { Faq } from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Features />
      <Difference />
      <DownloadCta />
      <Faq />
    </>
  );
}
