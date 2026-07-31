import { createFileRoute } from "@tanstack/react-router";
import { HomeScreen } from "@/screens/home-screen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ALMA — Seu Ritual Diário" },
      {
        name: "description",
        content:
          "ALMA é um ritual diário calmo e acolhedor. Base visual do aplicativo, construída sobre um Design System consistente.",
      },
      { property: "og:title", content: "ALMA — Seu Ritual Diário" },
      {
        property: "og:description",
        content: "Um ritual diário calmo, acolhedor e elegante.",
      },
    ],
  }),
  component: HomeScreen,
});
