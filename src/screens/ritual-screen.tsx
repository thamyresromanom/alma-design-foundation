import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ScreenContainer } from "@/components/alma/screen-container";
import {
  BodyText,
  Card,
  MoodSelector,
  PrimaryButton,
  QuoteText,
  ScreenTitle,
  TextArea,
  defaultMoodOptions,
} from "@/components/alma";
import { cn } from "@/lib/utils";

const bodyOptions = ["Leve", "Tenso", "Cansado", "Sem energia", "Outro"];
const gestureOptions = [
  "Beber água",
  "Respirar por dois minutos",
  "Fazer uma pequena caminhada",
  "Descansar",
  "Escrever",
  "Outro",
];

function moodResponse(mood: string | undefined) {
  if (mood === "1" || mood === "2") {
    return "Obrigada por compartilhar isso.\nReconhecer como estamos já é um gesto de cuidado.";
  }
  if (mood === "3") {
    return "Obrigada por estar aqui.\nNem todo dia precisa ter uma resposta.";
  }
  return "Que bom encontrar essa leveza.\nVamos cuidar para que ela acompanhe a Senhora durante o dia.";
}

/** Envelope de cada passo — respiro amplo e transição lenta. */
function Step({ children, stepKey }: { children: React.ReactNode; stepKey: number }) {
  return (
    <div
      key={stepKey}
      className="animate-ritual-in flex min-h-[calc(100dvh-140px)] flex-col justify-center gap-12 py-16"
    >
      {children}
    </div>
  );
}

function OptionList({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string | undefined;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      {options.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={cn(
              "w-full rounded-xl border px-6 py-4 text-left text-[0.9375rem] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              selected
                ? "border-primary/40 bg-primary/12 text-foreground"
                : "border-border bg-surface/60 text-muted-foreground hover:bg-surface",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function RitualScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<string | undefined>(undefined);
  const [body, setBody] = useState<string | undefined>(undefined);
  const [mind, setMind] = useState("");
  const [gesture, setGesture] = useState<string | undefined>(undefined);

  const next = () => setStep((s) => s + 1);

  return (
    <ScreenContainer className="px-base pt-0 pb-8">
      {step === 1 && (
        <Step stepKey={1}>
          <div className="flex flex-col items-center gap-6 text-center">
            <ScreenTitle className="text-[1.75rem] font-normal">Ritual de Hoje</ScreenTitle>
            <BodyText className="max-w-[19rem] whitespace-pre-line">
              {
                "Este momento é seu.\nRespire profundamente.\nNão existe nada para resolver agora.\nVamos apenas voltar para o presente."
              }
            </BodyText>
          </div>
          <PrimaryButton block size="lg" className="animate-breathe" onClick={next}>
            Começar
          </PrimaryButton>
        </Step>
      )}

      {step === 2 && (
        <Step stepKey={2}>
          <div className="flex flex-col gap-10">
            <ScreenTitle className="text-center text-[1.375rem] font-normal">
              Como a Senhora está hoje?
            </ScreenTitle>
            <MoodSelector
              options={defaultMoodOptions}
              value={mood}
              onChange={setMood}
              aria-label="Como a Senhora está hoje?"
            />
          </div>
          <PrimaryButton block size="lg" disabled={!mood} onClick={next}>
            Continuar
          </PrimaryButton>
        </Step>
      )}

      {step === 3 && (
        <Step stepKey={3}>
          <div className="flex flex-col items-center gap-6 px-2 text-center">
            <QuoteText className="whitespace-pre-line">{moodResponse(mood)}</QuoteText>
          </div>
          <PrimaryButton block size="lg" onClick={next}>
            Continuar
          </PrimaryButton>
        </Step>
      )}

      {step === 4 && (
        <Step stepKey={4}>
          <div className="flex flex-col gap-8">
            <ScreenTitle className="text-center text-[1.375rem] font-normal">
              Como seu corpo está hoje?
            </ScreenTitle>
            <OptionList
              options={bodyOptions}
              value={body}
              onChange={setBody}
              label="Como seu corpo está hoje?"
            />
          </div>
          <PrimaryButton block size="lg" disabled={!body} onClick={next}>
            Continuar
          </PrimaryButton>
        </Step>
      )}

      {step === 5 && (
        <Step stepKey={5}>
          <div className="flex flex-col gap-8">
            <ScreenTitle className="text-center text-[1.375rem] font-normal">
              O que ocupa sua mente neste momento?
            </ScreenTitle>
            <TextArea
              value={mind}
              onChange={(event) => setMind(event.target.value)}
              placeholder="Escreva apenas se fizer sentido para a Senhora."
              className="min-h-40 border-transparent bg-surface/70"
            />
          </div>
          <PrimaryButton block size="lg" onClick={next}>
            Continuar
          </PrimaryButton>
        </Step>
      )}

      {step === 6 && (
        <Step stepKey={6}>
          <div className="flex flex-col gap-8">
            <ScreenTitle className="text-center text-[1.375rem] font-normal">
              Qual pequeno gesto pode cuidar da Senhora hoje?
            </ScreenTitle>
            <OptionList
              options={gestureOptions}
              value={gesture}
              onChange={setGesture}
              label="Qual pequeno gesto pode cuidar da Senhora hoje?"
            />
          </div>
          <PrimaryButton block size="lg" disabled={!gesture} onClick={next}>
            Continuar
          </PrimaryButton>
        </Step>
      )}

      {step === 7 && (
        <Step stepKey={7}>
          <div className="flex flex-col gap-10">
            <ScreenTitle className="text-center text-[1.375rem] leading-snug font-normal">
              Hoje a Senhora escolheu cuidar de si.
            </ScreenTitle>
            <Card className="bg-surface px-7 py-9 shadow-lifted">
              <BodyText size="sm">Hoje vou:</BodyText>
              <p className="mt-2 text-xl font-medium tracking-[-0.02em] text-foreground">
                {gesture ?? "cuidar de mim"}.
              </p>
            </Card>
          </div>
          <PrimaryButton block size="lg" className="animate-breathe" onClick={next}>
            Vou fazer isso por mim.
          </PrimaryButton>
        </Step>
      )}

      {step === 8 && (
        <Step stepKey={8}>
          <div className="flex flex-col items-center gap-8 px-2 text-center">
            <ScreenTitle className="text-[1.5rem] leading-snug font-normal">
              Obrigada por reservar este momento para a Senhora.
            </ScreenTitle>
            <QuoteText className="max-w-[20rem]">
              Que tudo aquilo que for para o seu bem encontre o seu caminho.
            </QuoteText>
          </div>
          <PrimaryButton block size="lg" onClick={() => navigate({ to: "/" })}>
            Voltar para Hoje
          </PrimaryButton>
        </Step>
      )}
    </ScreenContainer>
  );
}
