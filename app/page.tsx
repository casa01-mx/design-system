import { PartHero } from "@/components/site/PartHero";
import { Chapter } from "@/components/site/Chapter";
import { Title } from "@/components/motion/Title";
import { Ruta } from "@/components/motion/Ruta";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { chapters } from "@/lib/site";

export default function Home() {
  return (
    <>
      <ChapterRail chapters={chapters.estrategia.slice(0, 3)} />
      <PartHero index={0} />
      <Chapter id="por-que" n="01" label="Por qué existe Casa 01">
        <Title text={"Acortamos\nla distancia\nhacia tu ho[g]ar."} />
        <div style={{ height: 600 }} />
      </Chapter>
      <Chapter id="a-quien" n="02" label="A quién le hablamos" theme="dark">
        <Ruta
          d="M60 560 C40 400 300 470 430 330 S 640 110 840 130"
          viewBox="0 0 900 640"
          stroke={11}
          nodes={[{ at: 0, label: "1" }, { at: 0.5, label: "2" }, { at: 1, arrow: true }]}
          style={{ color: "var(--ruta)", width: "min(100%, 720px)" }}
        />
      </Chapter>
      <Chapter id="propuesta" n="03" label="Propuesta de valor">
        <Title text={"Te mudas hoy\ny lle[g]as al banco listo."} />
        <div style={{ height: 800 }} />
      </Chapter>
    </>
  );
}
