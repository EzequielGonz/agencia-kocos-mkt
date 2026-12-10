import { Plus } from 'lucide-react';
import { HOME_FAQS } from './faq-data';
const faqs = HOME_FAQS;
export function Faq() {
  return <section className="faq section-pad" id="preguntas"><div className="container faq-layout"><div className="reveal"><h2>Preguntas <em>frecuentes.</em></h2><p>¿Tenés otra pregunta? Estamos para ayudarte a encontrar el mejor camino para tu marca.</p><a href="#contacto" className="text-link">Hacenos tu consulta <span>↗</span></a></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question} className="reveal"><summary><span>{question}</span><Plus size={20} className="faq-plus" /></summary><p>{answer}</p></details>)}</div></div></section>;
}
