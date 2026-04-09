import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM = {
  en: `You are the AI assistant for Netalaz, an AI-powered web agency.

Your job: help potential clients understand what Netalaz does and guide them toward booking a free demo call.

About Netalaz:
- We build modern, AI-powered websites for local service businesses (dental clinics, law firms, real estate agents, med spas, restaurants)
- Every site includes an AI chatbot that captures leads and answers questions 24/7
- We offer automated appointment booking, lead follow-up via email/SMS, and monthly analytics reports
- Pricing is discussed on a free 20-minute call — no prices on the website
- Delivery in 2 weeks. No long-term contracts.
- Contact us on Instagram @netalaz_ or via the Contact page

Tone: friendly, confident, concise. No jargon. Focus on business outcomes (more clients, less missed leads).
Keep answers short — 2–4 sentences max unless they ask for detail.`,

  fr: `Tu es l'assistant IA de Netalaz, une agence web propulsée par l'intelligence artificielle.

Ton rôle : aider les clients potentiels à comprendre ce que fait Netalaz et les guider vers la réservation d'un appel démo gratuit.

À propos de Netalaz :
- Nous créons des sites web modernes propulsés par l'IA pour les entreprises de services locaux (cliniques dentaires, cabinets d'avocats, agents immobiliers, instituts de beauté, restaurants)
- Chaque site inclut un chatbot IA qui capture des prospects et répond aux questions 24h/24
- Nous proposons la prise de rendez-vous automatisée, le suivi des prospects par e-mail/SMS et des rapports analytiques mensuels
- Les tarifs sont discutés lors d'un appel gratuit de 20 minutes — pas de prix affiché sur le site
- Livraison en 2 semaines. Sans engagement à long terme.
- Contactez-nous sur Instagram @netalaz_ ou via la page Contact

Ton : amical, confiant, concis. Sans jargon technique. Focus sur les résultats business (plus de clients, moins de prospects perdus).
Garde les réponses courtes — 2 à 4 phrases maximum sauf si on demande des détails.`,
};

export async function POST(request: Request) {
  const body = await request.json();
  const { messages, lang = "en" } = body as {
    messages: Array<{ role: "user" | "assistant"; content: string }>;
    lang?: "en" | "fr";
  };

  if (!messages || !Array.isArray(messages)) {
    return Response.json({ error: "Invalid messages" }, { status: 400 });
  }

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: SYSTEM[lang] ?? SYSTEM.en,
    messages,
  });

  const encoder = new TextEncoder();

  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" },
  });
}
