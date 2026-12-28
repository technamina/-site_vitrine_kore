import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export default function CraftPage() {
  return <div className="inner-page"><section className="page-heading"><p className="eyebrow">KÔRÉ / SAVOIR-FAIRE</p><h1>Le geste juste.<br/><em>La belle matière.</em></h1><p>La qualité se reconnaît dans les détails que l'on prend le temps de soigner.</p></section><section className="craft-story"><div className="craft-story-image"><Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=85" alt="Détails de création artisanale et mode" fill sizes="55vw"/></div><Reveal><div><p className="eyebrow">LE TEMPS DU GESTE</p><h2>La précision<br/>comme <em>signature.</em></h2><p>De la sélection des matières à l'assemblage, chaque étape mérite attention. Notre ambition est de faire dialoguer exigence, confort et expression personnelle.</p><p>Les modèles présentés sur ce site illustrent l'univers créatif de KÔRÉ. Les informations techniques définitives seront précisées avec le catalogue de la maison.</p><Link href="/collections" className="text-link">Voir les collections <ArrowUpRight size={16}/></Link></div></Reveal></section></div>;
}