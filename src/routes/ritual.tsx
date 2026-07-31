import { createFileRoute } from "@tanstack/react-router";
import { RitualScreen } from "@/screens/ritual-screen";

export const Route = createFileRoute("/ritual")({
  head: () => ({
    meta: [
      { title: "Ritual — ALMA" },
      { name: "description", content: "Espaço do ritual diário no aplicativo ALMA." },
      { property: "og:title", content: "Ritual — ALMA" },
      { property: "og:description", content: "Espaço do ritual diário no ALMA." },
    ],
  }),
  component: RitualScreen,
});
