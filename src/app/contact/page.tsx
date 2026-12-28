"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return <div className="inner-page contact-page"><section className="page-heading"><p className="eyebrow">KÔRÉ / CONTACT</p><h1>Faisons<br/><em>connaissance.</em></h1><p>Une question, une envie particulière ou simplement le souhait d'en savoir plus ? Écrivons la suite ensemble.</p></section><section className="contact-layout"><div><p className="eyebrow">LA MAISON KÔRÉ</p><h2>À votre<br/><em>écoute.</em></h2><p className="contact-note">Bamako, Mali</p><a className="text-link" href="mailto:bonjour@kore.example">bonjour@kore.example <ArrowUpRight size={16}/></a><p className="contact-note">Instagram · Pinterest</p></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>Votre nom<input required name="name" placeholder="Nom et prénom"/></label><label>Votre adresse e-mail<input required type="email" name="email" placeholder="vous@exemple.com"/></label><label>Votre message<textarea required name="message" rows={5} placeholder="Parlez-nous de votre demande..."/></label><button type="submit">Envoyer votre demande <ArrowUpRight size={16}/></button>{sent && <p className="form-feedback"><Check size={16}/> Merci ! Le formulaire est une maquette pour le moment ; l'envoi sera connecté prochainement.</p>}</form></section></div>;
}