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
  const [ritualDone, setRitualDone] = useState(false);

  return (
    <ScreenContainer className="pt-12" bottomBar={<BottomNavigation />}>
      {/* 1 — Acolhimento */}
      <Section className="mb-16 gap-3">
        <ScreenTitle className="text-[1.75rem] leading-tight font-normal">
          {greeting()}
        </ScreenTitle>
        <BodyText>Que bom ter a Senhora de volta.</BodyText>
      </Section>

      {/* 2 — Check-in emocional */}
      <Section className="mb-16 gap-6">
        <SectionTitle className="font-normal">Como a Senhora chega hoje?</SectionTitle>
        <MoodSelector />
      </Section>

      {/* 3 — Ritual de Hoje */}
      <Section className="mb-16">
        <Card className="rounded-card bg-surface px-7 py-9 shadow-lifted">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
              {ritualDone ? "Ritual concluído" : "Ritual de Hoje"}
            </h2>
            <BodyText>
              {ritualDone
                ? "Hoje a Senhora escolheu cuidar de si."
                : "Hoje basta cuidar de um pequeno passo."}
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
      <Section className="mb-16 items-center px-4 py-6">
        <QuoteText className="text-center">
          A presença transforma mais do que a pressa.
        </QuoteText>
      </Section>

      {/* 5 — Diário */}
      <Section className="mb-8">
        <Card className="rounded-card px-6 py-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-base font-medium tracking-[-0.01em] text-foreground">
              Meu Diário
            </h2>
            <BodyText size="sm">Como foi seu dia?</BodyText>
          </div>
          <Link
            to="/diario"
            className="mt-4 inline-flex text-sm font-medium text-primary transition-opacity duration-200 hover:opacity-75"
          >
            Conte para mim →
          </Link>
        </Card>
      </Section>
    </ScreenContainer>
  );
}
