import { createFileRoute } from "@tanstack/react-router";
import { PerfilScreen } from "@/screens/perfil-screen";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — ALMA" },
      { name: "description", content: "Espaço do perfil da pessoa usuária no ALMA." },
      { property: "og:title", content: "Perfil — ALMA" },
      { property: "og:description", content: "Espaço do perfil no ALMA." },
    ],
  }),
  component: PerfilScreen,
});
