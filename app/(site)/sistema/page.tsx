import type { Metadata } from "next";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { ComponentsSection } from "@/components/sections/sistema/ComponentsSection";
import { FormsSection } from "@/components/sections/sistema/FormsSection";
import { IconsSection, MotionSection } from "@/components/sections/sistema/IconsMotion";
import { ProductSection } from "@/components/sections/sistema/ProductSection";
import { PrincipiosSection, TokensSection } from "@/components/sections/sistema/TokensSection";
import { NextPart } from "@/components/site/NextPart";
import { PartHero } from "@/components/site/PartHero";
import { chapters } from "@/lib/site";

export const metadata: Metadata = { title: "Sistema de diseño" };

export default function Sistema() {
  return (
    <>
      <ChapterRail chapters={chapters.sistema} />
      <PartHero index={2} />
      <PrincipiosSection />
      <TokensSection />
      <ComponentsSection />
      <FormsSection />
      <IconsSection />
      <MotionSection />
      <ProductSection />
      <NextPart index={3} />
    </>
  );
}
