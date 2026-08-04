import { useEffect, useState } from "react";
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
  const [saudacao, setSaudacao] = useState<string | null>(null);

  useEffect(() => {
    setSaudacao(greeting());
  }, []);

  return (
    <ScreenContainer className="pt-12" bottomBar={<BottomNavigation />}>
      {/* 1 — Acolhimento */}
      <Section className="mb-24 gap-2.5">
        <ScreenTitle className="text-[1.25rem] leading-tight font-normal text-warm">
          {saudacao ?? "Olá, Senhora."}
        </ScreenTitle>
        <BodyText size="sm">Que bom ter a Senhora de volta.</BodyText>
      </Section>

      {/* 2 — Check-in emocional */}
      <Section className="mb-20 gap-6">
        <SectionTitle className="font-normal text-warm">
          Como a Senhora está hoje?
        </SectionTitle>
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
                : "Um instante só seu, no seu tempo."}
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
      <Section className="mb-24 items-center px-8 py-20">
        <QuoteText className="text-center text-warm">
          A presença transforma mais do que a pressa.
        </QuoteText>
      </Section>

      {/* 5 — Diário */}
      <Section className="mb-14">
        <Card variant="outlined" className="rounded-card px-6 py-4 shadow-none">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-warm">
                Meu Diário
              </h2>
              <BodyText size="sm">Como foi seu dia?</BodyText>
            </div>
            <Link
              to="/diario"
              className="shrink-0 text-[0.8125rem] font-normal text-muted-foreground/70 transition-opacity duration-200 hover:opacity-70"
            >
              Conte para mim →
            </Link>
          </div>
        </Card>
      </Section>

      {/* 6 — Presença silenciosa */}
      <Section className="mb-6 items-center gap-2 py-4 text-center">
        <h2 className="text-sm font-normal tracking-[-0.01em] text-muted-foreground">
          A ALMA está aqui.
        </h2>
        <BodyText size="sm" className="max-w-[18rem] text-muted-foreground/70">
          Sempre que a Senhora desejar conversar, estarei aqui.
        </BodyText>
        <Link
          to="/perfil"
          className="mt-1 text-[0.8125rem] font-normal text-muted-foreground/70 transition-opacity duration-200 hover:opacity-70"
        >
          Conversar →
        </Link>
      </Section>
    </ScreenContainer>
  );
}

