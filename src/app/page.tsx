import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

const image = (id: string, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Image className="hero-image" src={image("photo-1542291026-7eec264c27ff")} alt="Chaussure en cuir présentée dans une ambiance éditoriale" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-topline"><span>MAISON DE CHAUSSURES · BAMAKO</span><span>ÉDITION Nº 01 — 2026</span></div>
        <div className="hero-copy">
          <Reveal><p className="eyebrow light">L'ART DE PRENDRE SON TEMPS</p></Reveal>
          <Reveal delay={0.12}><h1>L'élégance<br/><em>se façonne</em><br/>à la main.</h1></Reveal>
          <Reveal delay={0.24}><div className="hero-bottom"><p>Des chaussures pensées avec caractère,<br/>façonnées avec exigence.</p><Link href="/collections" className="round-link" aria-label="Découvrir les collections"><ArrowUpRight /></Link></div></Reveal>
        </div>
        <div className="hero-scroll"><ArrowDown size={15}/> DÉFILER POUR DÉCOUVRIR</div>
        <div className="hero-index">KÔRÉ — 001</div>
      </section>

      <section className="intro section-pad">
        <Reveal><p className="eyebrow">01 / NOTRE PHILOSOPHIE</p></Reveal>
        <div className="intro-grid">
          <Reveal><h2>Le beau n'est<br/>jamais <em>un hasard.</em></h2></Reveal>
          <Reveal delay={0.15}><div className="intro-text"><p>Une ligne juste. Une matière vivante. Le geste précis de l'artisan. KÔRÉ célèbre une élégance qui traverse les tendances et raconte quelque chose de celui qui la porte.</p><Link className="text-link" href="/notre-histoire">Découvrir notre histoire <ArrowUpRight size={16}/></Link></div></Reveal>
        </div>
      </section>

      <section className="featured">
        <div className="featured-heading section-pad"><div><p className="eyebrow">02 / SÉLECTION SIGNATURE</p><h2>Des pièces<br/><em>de caractère.</em></h2></div><Link className="text-link" href="/collections">Explorer les collections <ArrowUpRight size={16}/></Link></div>
        <div className="product-editorial">
          <Link href="/collections/atelier-01" className="product-large">
            <Image src={image("photo-1542291026-7eec264c27ff", 1400)} alt="Sneaker rouge, détail de silhouette" fill sizes="(max-width: 700px) 100vw, 65vw"/>
            <span className="product-number">01 — ATELIER</span><span className="product-caption">Atelier 01 <ArrowUpRight size={17}/></span>
          </Link>
          <div className="product-side"><p className="side-note">Lignes affirmées.<br/>Présence naturelle.</p><Link href="/collections/classique-02" className="product-small"><Image src={image("photo-1608231387042-66d1773070a5", 900)} alt="Chaussure de ville en cuir" fill sizes="(max-width: 700px) 100vw, 35vw"/><span>Classique 02 <ArrowUpRight size={16}/></span></Link></div>
        </div>
      </section>

      <section className="craft section-pad">
        <div className="craft-image"><Image src={image("photo-1519741497674-611481863552", 1400)} alt="Matières et gestes artisanaux" fill sizes="50vw"/></div>
        <div className="craft-copy"><Reveal><p className="eyebrow light">03 / LE SAVOIR-FAIRE</p><h2>La main guide.<br/><em>La matière répond.</em></h2><p>Chaque détail compte. Du choix des matières aux finitions, nous croyons à la beauté des choses faites avec intention.</p><Link className="text-link light-link" href="/savoir-faire">Entrer dans l'atelier <ArrowUpRight size={16}/></Link></Reveal></div>
      </section>

      <section className="closing section-pad"><Reveal><p className="eyebrow">KÔRÉ · BAMAKO</p><h2>Une allure.<br/><em>Une signature.</em></h2><Link href="/contact" className="closing-link">Échanger avec la maison <ArrowUpRight/></Link></Reveal></section>
    </>
  );
}