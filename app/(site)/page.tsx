import { HomeHero } from "@/components/sections/home/HomeHero";
import { EnRuta } from "@/components/sections/home/EnRuta";
import { PaletteBand } from "@/components/sections/home/PaletteBand";
import { PartsIndex } from "@/components/sections/home/PartsIndex";
import { Chapter } from "@/components/site/Chapter";
import { Title } from "@/components/motion/Title";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import styles from "./home.module.css";

export default function Home() {
  return (
    <>
      <HomeHero />

      <Chapter id="manifiesto" label="Manifiesto">
        <Title as="h2" size="h2" text={"Casa 01 es para quienes ya\nse ima[g]inan en su hogar."} className={styles.manifestoTitle} />
        <div className={styles.manifesto}>
          <ScrollWords
            className={styles.words}
            text="En la mesa donde desayunan los domingos, en la recámara que pintarán a su gusto, en la colonia donde sus hijos crecerán con los mismos amigos de siempre. Son personas que han trabajado por su lugar en la ciudad y están listas para que ese lugar sea suyo."
          />
          <ScrollWords
            className={styles.words}
            text="Casa 01 hace que ese momento llegue antes. Abre un camino propio: se mudan desde el primer día y cada mes construyen el patrimonio, el historial y la tranquilidad de saber que lo que pagan es su propia vivienda."
          />
          <Reveal className={styles.sign}>
            <span className={styles.signLine} aria-hidden />
            <p>Casa 01, tu nueva dirección.</p>
          </Reveal>
        </div>
      </Chapter>

      <EnRuta />

      <Chapter id="paleta" label="Color">
        <div className={styles.split}>
          <Title as="h2" size="h2" text="Una paleta que se [s]epara de la competencia." />
          <Reveal delay={0.2}>
            <p className="lead muted">
              Verde Profundo domina; Crema da calma y espacio. Verde Brote marca el avance, Naranja Señal señala lo
              importante y Amarillo Sol, la luz del primer día, lleva a la acción.
            </p>
          </Reveal>
        </div>
        <Reveal className={styles.band}>
          <PaletteBand />
        </Reveal>
        <Reveal className={styles.more}>
          <Button href="/identidad/#color" variant="contorno" icon="flecha-derecha">
            Ver el sistema de color
          </Button>
        </Reveal>
      </Chapter>

      <Chapter id="partes" label="El manual" theme="white">
        <Title as="h2" size="h2" text="Tu ruta por la ma[r]ca." className={styles.partsTitle} />
        <PartsIndex />
      </Chapter>
    </>
  );
}
