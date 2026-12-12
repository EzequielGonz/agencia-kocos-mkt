import { ArrowUpRight } from 'lucide-react';
import { CONTACT, whatsappHref } from '@/constants/site';
export function FinalCta() {
  return <section className="final-cta"><div className="container final-cta-inner reveal"><h2>¿Listo para llevar tu marca{' '}<br /><em>al siguiente nivel?</em></h2><p>Contanos qué necesitás y armamos una solución para tu negocio.</p><div><a href="#contacto" className="button button-orange">Quiero mi proyecto <ArrowUpRight size={19} /></a><a href={whatsappHref('Hola Kocos Marketing, los vi en la web. Quiero llevar mi marca al siguiente nivel. ¿Me cuentan cómo trabajan?')} data-ubicacion="cierre" target={CONTACT.whatsapp ? '_blank' : undefined} rel={CONTACT.whatsapp ? 'noopener noreferrer' : undefined} className="button button-outline">Hablar por WhatsApp <ArrowUpRight size={19} /></a></div></div><span className="cta-corner cta-corner-one" /><span className="cta-corner cta-corner-two" /></section>;
}
