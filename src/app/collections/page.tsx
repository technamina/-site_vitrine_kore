import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1500&q=85`;
const pieces = [
  { slug: "atelier-01", name: "Atelier 01", note: "Lignes contemporaines · Caractère affirmé", image: "photo-1542291026-7eec264c27ff", number: "01" },
  { slug: "classique-02", name: "Classique 02", note: "Élégance essentielle · Cuir & précision", image: "photo-1608231387042-66d1773070a5", number: "02" },
  { slug: "signature-03", name: "Signature 03", note: "Une silhouette singulière · Finition artisanale", image: "photo-1543163521-1bf539c55dd2", number: "03" }
];

export default function CollectionsPage() {
  return <div className="inner-page collections-page"><section className="page-heading"><p className="eyebrow">KÔRÉ / COLLECTIONS</p><h1>Le caractère<br/><em>en héritage.</em></h1><p>Des créations qui expriment une vision singulière de l'élégance.</p></section><section className="collection-list">{pieces.map((piece, i) => <Reveal key={piece.slug} delay={i * .08}><Link href={`/collections/${piece.slug}`} className={`collection-piece piece-${i + 1}`}><div className="collection-photo"><Image src={photo(piece.image)} alt={piece.name} fill sizes="(max-width: 700px) 100vw, 65vw"/></div><div className="collection-meta"><span>{piece.number} / KÔRÉ</span><h2>{piece.name}</h2><p>{piece.note}</p><ArrowUpRight/></div></Link></Reveal>)}</section></div>;
}