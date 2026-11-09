import { track } from "@vercel/analytics/react";

// Nome do evento que aparece no painel da Vercel (Analytics > Events).
export const EVENTO_WHATSAPP = "Clique no WhatsApp";

export function registrarCliqueWhatsApp(origem) {
  track(EVENTO_WHATSAPP, { pagina: window.location.pathname, origem });
}
