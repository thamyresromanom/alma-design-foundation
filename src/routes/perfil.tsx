import { createFileRoute } from "@tanstack/react-router";
import { PerfilScreen } from "@/screens/perfil-screen";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Minha ALMA — Um espaço só seu" },
      {
        name: "description",
        content:
          "Espaço pessoal do ALMA: sobre mim, intenção, jornada e preferências, com signo calculado pela data de nascimento.",
      },
      { property: "og:title", content: "Minha ALMA — Um espaço só seu" },
      { property: "og:description", content: "O espaço pessoal da Senhora no ALMA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PerfilScreen,
});
