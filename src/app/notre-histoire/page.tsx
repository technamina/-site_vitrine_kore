import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export default function StoryPage() {
  return <div className="inner-page"><section className="page-heading"><p className="eyebrow">KÔRÉ / NOTRE HISTOIRE</p><h1>Une vision.<br/><em>Une signature.</em></h1><p>Une maison imaginée à Bamako, portée par le goût du travail bien fait.</p></section><section className="story-layout"><div className="story-image"><Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1500&q=85" alt="Univers de création et de mode" fill sizes="50vw"/></div><Reveal><div className="story-copy"><p className="eyebrow">L'ORIGINE</p><h2>Créer avec<br/><em>intention.</em></h2><p>KÔRÉ est née d'une conviction : l'élégance ne se limite pas à l'apparence. Elle se trouve dans le choix d'une matière, la justesse d'une ligne et le soin accordé à chaque finition.</p><p>À travers cette maison, Ali Cissé imagine une rencontre entre héritage artisanal et expression contemporaine. Une démarche qui place le savoir-faire, la qualité et la personnalité au centre de chaque création.</p><Link href="/collections" className="text-link">Découvrir les créations <ArrowUpRight size={16}/></Link></div></Reveal></section></div>;
}