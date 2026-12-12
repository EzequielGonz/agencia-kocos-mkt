import type { Route } from './+types/llms.txt';
import { publicOrigin } from '@/lib/site-origin.server';
import { armarLlms, type GrupoLlms } from '@/lib/llms';
import { llmsGroups } from '@/content/index.server';
import { GUIAS_META, HOME_META, PRIVACIDAD_META } from '@/lib/paginas-meta';

/** Título de cada silo en el llms.txt. */
const TITULO_SILO: Record<string, string> = {
	'servicios': 'Servicios de marketing digital, web y automatización',
	'rubros': 'Marketing digital y automatización por rubro',
	'guias': 'Guías de marketing digital para empresas',
};

/**
 * `/llms.txt` armado desde el mismo contenido que el sitemap (T-26): las mismas
 * URL, con su title y su description completos. Reemplaza al archivo fijo que
 * estaba en `public/` (archivado en `archivo/llms-fijo/`).
 */
export async function loader({ request }: Route.LoaderArgs) {
	const origen = publicOrigin(request);
	const grupos: GrupoLlms[] = [
		{ titulo: 'Inicio', entradas: [{ path: '/', ...HOME_META }] },
		...llmsGroups().map(({ silo, entradas }) => ({
			titulo: TITULO_SILO[silo] ?? silo,
			entradas: silo === 'guias' ? [...entradas, { path: '/guias', ...GUIAS_META }] : entradas,
		})),
		{ titulo: 'Legales', entradas: [{ path: '/privacidad', ...PRIVACIDAD_META }] },
	];
	const texto = armarLlms(
		origen,
		{
			nombre: 'Kocos Marketing',
			resumen:
				'Agencia de marketing digital en Argentina: páginas web, tiendas online, gestión de redes, automatizaciones y asistentes de WhatsApp con IA, y sistemas a medida.',
			contacto: 'WhatsApp 11 7250-2391',
		},
		grupos,
	);
	return new Response(texto, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
