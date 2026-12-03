import type { Metadata } from "next";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { AppsSection, DontSection, LayoutSection } from "@/components/sections/identidad/Formatos";
import { ColorSection, IsotipoSection } from "@/components/sections/identidad/IsotipoColor";
import { LogoSection } from "@/components/sections/identidad/LogoSection";
import { PhotoSection, RutaSection } from "@/components/sections/identidad/RutaFoto";
import { TypeSection } from "@/components/sections/identidad/TypeSection";
import { NextPart } from "@/components/site/NextPart";
import { PartHero } from "@/components/site/PartHero";
import { chapters } from "@/lib/site";

export const metadata: Metadata = { title: "Identidad visual" };

export default function Identidad() {
  return (
    <>
      <ChapterRail chapters={chapters.identidad} />
      <PartHero index={1} />
      <LogoSection />
      <IsotipoSection />
      <ColorSection />
      <TypeSection />
      <RutaSection />
      <PhotoSection />
      <LayoutSection />
      <AppsSection />
      <DontSection />
      <NextPart index={2} />
    </>
  );
}
