import { createFileRoute } from "@tanstack/react-router";
import { DiarioScreen } from "@/screens/diario-screen";

export const Route = createFileRoute("/diario")({
  head: () => ({
    meta: [
      { title: "Diário — ALMA" },
      { name: "description", content: "Espaço do diário pessoal no aplicativo ALMA." },
      { property: "og:title", content: "Diário — ALMA" },
      { property: "og:description", content: "Espaço do diário pessoal no ALMA." },
    ],
  }),
  component: DiarioScreen,
});
