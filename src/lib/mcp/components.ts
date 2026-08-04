/** Catálogo do Design System ALMA exposto pelo servidor MCP. */
export type ComponentInfo = {
  name: string;
  import: string;
  description: string;
};

export const almaComponents: ComponentInfo[] = [
  {
    name: "PrimaryButton / SecondaryButton",
    import: "@/components/alma",
    description: "Botões com radius de 20px. Primary usa o azul ALMA, reservado para ações.",
  },
  {
    name: "Card",
    import: "@/components/alma",
    description: "Cartão com radius de 24px, variantes filled e outlined, sombras discretas.",
  },
  {
    name: "ScreenContainer / Section",
    import: "@/components/alma/screen-container",
    description: "Container de tela com espaçamento base de 24px e barra inferior opcional.",
  },
  {
    name: "ScreenTitle / SectionTitle / BodyText / QuoteText",
    import: "@/components/alma",
    description:
      "Tipografia. QuoteText usa Cormorant Garamond itálico para frases inspiracionais; os demais usam Inter.",
  },
  {
    name: "Input",
    import: "@/components/alma/input",
    description: "Campo de texto com radius de 20px e foco suave.",
  },
  {
    name: "MoodSelector",
    import: "@/components/alma/mood-selector",
    description:
      "Escala emocional de 5 pontos com ícones autorais minimalistas em círculos suaves, sem rostos.",
  },
  {
    name: "Badge / Chip / Divider",
    import: "@/components/alma",
    description: "Elementos de apoio discretos para status, seleções e separação visual.",
  },
  {
    name: "TopAppBar",
    import: "@/components/alma/top-app-bar",
    description: "Barra superior leve, usada apenas em telas internas.",
  },
  {
    name: "BottomNavigation",
    import: "@/navigation/bottom-navigation",
    description: "Navegação inferior (Home, Ritual, Diário, Perfil) em estilo Apple HIG.",
  },
];
