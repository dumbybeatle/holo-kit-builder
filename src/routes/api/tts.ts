import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  text: z.string().trim().min(1).max(600),
  voiceId: z.string().trim().min(1).max(64),
});

const ALLOWED_VOICES = new Set([
  "JBFqnCBsd6RMkjVDRZzb", // George
  "EXAVITQu4vr4xnSDxMaL", // Sarah
  "IKne3meq5aSn9XLyUdCD", // Charlie
  "Xb7hH8MSUJpSbSDYk0k2", // Alice
  "TX3LPaxmHKxFdv7VOQHJ", // Liam
  "cgSgspJ2msm6clMCkdW9", // Jessica
]);

export const Route = createFileRoute("/api/tts")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          return new Response("Invalid input", { status: 400 });
        }
        if (!ALLOWED_VOICES.has(parsed.data.voiceId)) {
          return new Response("Voice not allowed", { status: 400 });
        }
        const apiKey = process.env.ELEVENLABS_API_KEY;
        if (!apiKey) {
          return new Response("TTS not configured", { status: 503 });
        }

        const res = await fetch(
          `https://api.elevenlabs.io/v1/text-to-speech/${parsed.data.voiceId}?output_format=mp3_44100_128`,
          {
            method: "POST",
            headers: {
              "xi-api-key": apiKey,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              text: parsed.data.text,
              model_id: "eleven_multilingual_v2",
              voice_settings: {
                stability: 0.55,
                similarity_boost: 0.75,
                style: 0.35,
                use_speaker_boost: true,
              },
            }),
          },
        );

        if (!res.ok) {
          const errText = await res.text();
          console.error(`ElevenLabs [${res.status}]:`, errText);
          return new Response(`TTS error: ${res.status}`, { status: 502 });
        }

        const buf = await res.arrayBuffer();
        return new Response(buf, {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=86400, immutable",
          },
        });
      },
    },
  },
});
