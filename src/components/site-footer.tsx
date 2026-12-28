import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main"><div><span className="footer-symbol">K</span><h2>KÔRÉ<span>.</span></h2><p>L'artisanat malien,<br/>le style intemporel.</p></div><div className="footer-links"><p className="eyebrow light">EXPLORER</p><Link href="/collections">Collections</Link><Link href="/notre-histoire">Notre histoire</Link><Link href="/savoir-faire">Savoir-faire</Link><Link href="/contact">Contact</Link></div><div className="footer-links"><p className="eyebrow light">RENCONTRONS-NOUS</p><span>Bamako, Mali</span><a href="mailto:bonjour@kore.example">bonjour@kore.example <ArrowUpRight size={14}/></a><span>Instagram · Pinterest</span></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} KÔRÉ. Tous droits réservés.</span><span>FAIT AVEC INTENTION À BAMAKO.</span></div>
    </footer>
  );
}