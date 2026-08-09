import { createFileRoute } from "@tanstack/react-router";
import { AlmaScreen } from "@/screens/alma-screen";

export const Route = createFileRoute("/alma")({
  head: () => ({
    meta: [
      { title: "ALMA — Vamos organizar isso juntas" },
      {
        name: "description",
        content:
          "Um espaço calmo para organizar o que a Senhora está sentindo, com o Diário guardado por perto.",
      },
      { property: "og:title", content: "ALMA — Vamos organizar isso juntas" },
      {
        property: "og:description",
        content: "Um espaço calmo para organizar o que a Senhora está sentindo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AlmaScreen,
});
