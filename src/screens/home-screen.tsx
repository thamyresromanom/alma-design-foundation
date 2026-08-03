import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ScreenContainer, Section } from "@/components/alma/screen-container";
import { BottomNavigation } from "@/navigation/bottom-navigation";
import {
  BodyText,
  Card,
  MoodSelector,
  PrimaryButton,
  QuoteText,
  ScreenTitle,
  SectionTitle,
} from "@/components/alma";

function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Bom dia, Senhora.";
  if (hour < 18) return "Boa tarde, Senhora.";
  return "Boa noite, Senhora.";
}

export function HomeScreen() {
  const [ritualDone] = useState(false);

  return (
    <ScreenContainer className="pt-12" bottomBar={<BottomNavigation />}>
      {/* 1 — Acolhimento */}
      <Section className="mb-20 gap-3">
        <ScreenTitle className="text-[1.5rem] leading-tight font-normal text-warm">
          {greeting()}
        </ScreenTitle>
        <BodyText>Que bom ter a Senhora de volta.</BodyText>
      </Section>

      {/* 2 — Check-in emocional */}
      <Section className="mb-20 gap-6">
        <SectionTitle className="font-normal">Como a Senhora está hoje?</SectionTitle>
        <MoodSelector />
      </Section>

      {/* 3 — Ritual de Hoje */}
      <Section className="mb-20">
        <Card className="rounded-card bg-surface px-7 py-9 shadow-lifted">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-medium tracking-[-0.02em] text-warm">
              {ritualDone ? "Ritual concluído" : "Ritual de Hoje"}
            </h2>
            <BodyText>
              {ritualDone
                ? "Hoje a Senhora escolheu cuidar de si."
                : "Este momento é seu."}
            </BodyText>
          </div>
          <PrimaryButton
            asChild
            block
            size="lg"
            className={ritualDone ? "mt-8" : "mt-8 animate-breathe"}
          >
            <Link to="/ritual">
              {ritualDone ? "✓ Ritual concluído" : "Cuidar de mim"}
            </Link>
          </PrimaryButton>
        </Card>
      </Section>

      {/* 4 — Reflexão */}
      <Section className="mb-20 items-center px-6 py-12">
        <QuoteText className="text-center">
          A presença transforma mais do que a pressa.
        </QuoteText>
      </Section>

      {/* 5 — Diário */}
      <Section className="mb-8">
        <Card variant="outlined" className="rounded-card px-6 py-5 shadow-none">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-warm">
                Meu Diário
              </h2>
              <BodyText size="sm">Como foi seu dia?</BodyText>
            </div>
            <Link
              to="/diario"
              className="shrink-0 text-sm font-normal text-muted-foreground transition-opacity duration-200 hover:opacity-70"
            >
              Conte para mim →
            </Link>
          </div>
        </Card>
      </Section>
    </ScreenContainer>
  );
}
