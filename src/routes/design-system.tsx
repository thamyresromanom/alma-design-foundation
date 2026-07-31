import { createFileRoute } from "@tanstack/react-router";
import { colors } from "@/theme/tokens";
import { AppScreen } from "@/navigation/app-screen";
import {
  Badge,
  BodyText,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Chip,
  Divider,
  Input,
  MoodSelector,
  PrimaryButton,
  QuoteText,
  ScreenTitle,
  SecondaryButton,
  Section,
  SectionTitle,
  TextArea,
} from "@/components/alma";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design System — ALMA" },
      {
        name: "description",
        content:
          "Referência viva dos tokens e componentes do Design System do aplicativo ALMA.",
      },
      { property: "og:title", content: "Design System — ALMA" },
      {
        property: "og:description",
        content: "Tokens e componentes reutilizáveis do ALMA.",
      },
    ],
  }),
  component: DesignSystemScreen,
});

const palette = [
  ["Primary", colors.primary],
  ["Background", colors.background],
  ["Surface", colors.surface],
  ["Background Secondary", colors.backgroundSecondary],
  ["Support", colors.support],
  ["Highlight", colors.highlight],
  ["Text Primary", colors.textPrimary],
  ["Text Secondary", colors.textSecondary],
  ["Border", colors.border],
  ["Success", colors.success],
  ["Warning", colors.warning],
  ["Error", colors.error],
] as const;

function DesignSystemScreen() {
  return (
    <AppScreen title="Design System" subtitle="Fundação visual do ALMA">
      <Section>
        <ScreenTitle>ALMA</ScreenTitle>
        <BodyText>Minimalismo afetivo inspirado em interiores quentes e naturais.</BodyText>
      </Section>

      <Section>
        <SectionTitle>Paleta</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {palette.map(([name, hex]) => (
            <div key={name} className="flex items-center gap-3">
              <span
                className="size-10 shrink-0 rounded-lg border border-border"
                style={{ backgroundColor: hex }}
              />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm text-foreground">{name}</span>
                <span className="text-xs text-muted-foreground">{hex}</span>
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Divider className="mb-8" />

      <Section>
        <SectionTitle>Tipografia</SectionTitle>
        <ScreenTitle>Inter — título</ScreenTitle>
        <BodyText tone="primary">Inter — texto de leitura.</BodyText>
        <BodyText>Inter — texto secundário.</BodyText>
        <QuoteText>Cormorant Garamond — apenas para frases inspiracionais.</QuoteText>
      </Section>

      <Section>
        <SectionTitle>Botões</SectionTitle>
        <PrimaryButton block>Primary Button</PrimaryButton>
        <SecondaryButton block>Secondary Button</SecondaryButton>
      </Section>

      <Section>
        <SectionTitle>Card</SectionTitle>
        <Card>
          <CardHeader>
            <CardTitle>Card</CardTitle>
          </CardHeader>
          <CardContent>Superfície calma, raio de 20px e sombra quase invisível.</CardContent>
        </Card>
        <Card variant="outlined">
          <CardContent>Variante apenas com contorno.</CardContent>
        </Card>
      </Section>

      <Section>
        <SectionTitle>Campos</SectionTitle>
        <Input label="Input" placeholder="Digite aqui" />
        <TextArea label="Text Area" placeholder="Escreva livremente" />
      </Section>

      <Section>
        <SectionTitle>Mood Selector</SectionTitle>
        <MoodSelector />
      </Section>

      <Section>
        <SectionTitle>Badges e Chips</SectionTitle>
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="primary">Primary</Badge>
          <Badge tone="support">Support</Badge>
          <Badge tone="highlight">Highlight</Badge>
          <Badge tone="success">Success</Badge>
          <Badge tone="warning">Warning</Badge>
          <Badge tone="error">Error</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip selected>Selecionado</Chip>
          <Chip>Opção</Chip>
          <Chip>Opção</Chip>
        </div>
      </Section>
    </AppScreen>
  );
}
