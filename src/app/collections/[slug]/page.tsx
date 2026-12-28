import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const products: Record<string, { name: string; subtitle: string; image: string; description: string }> = {
  "atelier-01": { name: "Atelier 01", subtitle: "Ligne contemporaine · Présence affirmée", image: "photo-1542291026-7eec264c27ff", description: "Une silhouette expressive, pensée pour celles et ceux qui avancent avec assurance. Atelier 01 explore l'équilibre entre caractère, confort et simplicité." },
  "classique-02": { name: "Classique 02", subtitle: "L'élégance essentielle", image: "photo-1608231387042-66d1773070a5", description: "Une interprétation intemporelle de la chaussure de ville. Des lignes mesurées et une attention particulière portée aux détails." },
  "signature-03": { name: "Signature 03", subtitle: "Une allure singulière", image: "photo-1543163521-1bf539c55dd2", description: "Une création de caractère qui affirme l'identité KÔRÉ à travers une silhouette distinctive et des finitions soignées." }
};

export function generateStaticParams() { return Object.keys(products).map((slug) => ({ slug })); }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) notFound();
  return <div className="product-detail"><Link href="/collections" className="back-link"><ArrowLeft size={15}/> Retour aux collections</Link><div className="detail-grid"><div className="detail-image"><Image src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1800&q=90`} alt={product.name} fill priority sizes="(max-width: 700px) 100vw, 60vw"/></div><div className="detail-copy"><p className="eyebrow">KÔRÉ / PIÈCE SIGNATURE</p><h1>{product.name}</h1><p className="detail-subtitle">{product.subtitle}</p><p>{product.description}</p><div className="detail-rule"/><p className="eyebrow">UNE CRÉATION À DÉCOUVRIR</p><p>Pour connaître les disponibilités, les matières et les possibilités de personnalisation, échangez directement avec la maison.</p><Link className="closing-link" href="/contact">Demander des informations <ArrowUpRight size={16}/></Link></div></div></div>;
}