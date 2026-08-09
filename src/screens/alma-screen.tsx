import { useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, BookOpen } from "lucide-react";
import { ScreenContainer, Section } from "@/components/alma/screen-container";
import { BottomNavigation } from "@/navigation/bottom-navigation";
import { Card } from "@/components/alma/card";
import { BodyText, ScreenTitle, SectionTitle } from "@/components/alma/typography";
import { PrimaryButton, SecondaryButton } from "@/components/alma/button";
import { cn } from "@/lib/utils";
import { DIARY_STORAGE_KEY, type DiaryEntry } from "@/lib/diary";
import { useLocalState } from "@/lib/use-local-state";

type Message = { id: string; role: "user" | "alma"; text: string };

const starters = [
  { label: "Quero desabafar", seed: "Quero desabafar." },
  {
    label: "Quero entender o que estou sentindo",
    seed: "Quero entender o que estou sentindo.",
  },
  { label: "Preciso tomar uma decisão", seed: "Preciso tomar uma decisão." },
  {
    label: "Quero olhar para isso com mais profundidade",
    seed: "Quero olhar para isso com mais profundidade.",
  },
];

/** Respostas provisórias — a integração com IA chega em um próximo momento. */
function mockReply(text: string, turn: number): string {
  const lower = text.toLowerCase();
  if (turn === 0) {
    if (lower.includes("desabafar"))
      return "Estou aqui. Pode falar sem organizar antes — a gente organiza junto depois.\n\nO que está pesando mais neste momento?";
    if (lower.includes("decisão"))
      return "Vamos olhar para isso com calma.\n\nQuando a Senhora pensa nessa decisão, o que aparece primeiro: um medo ou um desejo?";
    if (lower.includes("profundidade"))
      return "Talvez possamos olhar para isso juntas.\n\nO que nessa situação mais mexeu com a Senhora?";
    return "Vamos organizar isso juntas.\n\nO que aconteceu hoje que mais deixou a Senhora assim?";
  }
  if (turn === 1)
    return "Obrigada por confiar isso a mim.\n\nQuer me contar um pouco mais sobre como isso apareceu no seu dia?";
  if (turn === 2)
    return "Percebo que há mais de uma coisa acontecendo ao mesmo tempo.\n\nSe a Senhora pudesse cuidar de apenas uma delas hoje, qual seria?";
  return "Fica aqui uma clareza possível por agora: a Senhora não precisa resolver tudo hoje — só precisa não se abandonar no meio disso.";
}

export function AlmaScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [savePrompt, setSavePrompt] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState(false);
  const turn = useRef(0);
  const { value: entries, setValue: setEntries } = useLocalState<DiaryEntry[]>(
    DIARY_STORAGE_KEY,
    [],
  );

  const started = messages.length > 0;

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = mockReply(clean, turn.current);
    turn.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, role: "user", text: clean },
      { id: `${Date.now()}-a`, role: "alma", text: reply },
    ]);
    setDraft("");
    setSavedNote(false);
    if (turn.current >= 3) setSavePrompt(reply);
  };

  const saveReflection = () => {
    if (!savePrompt) return;
    setEntries([
      {
        id: `${Date.now()}`,
        created_at: new Date().toISOString(),
        text: savePrompt,
        source: "alma",
      },
      ...entries,
    ]);
    setSavePrompt(null);
    setSavedNote(true);
  };

  const composer = useMemo(
    () => (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          send(draft);
        }}
        className="relative"
      >
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Escreva o que quiser compartilhar..."
          rows={started ? 2 : 4}
          className="w-full resize-none rounded-card bg-surface p-5 pr-14 text-[0.9375rem] leading-relaxed text-foreground shadow-soft outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:bg-background-secondary/60"
        />
        <button
          type="submit"
          aria-label="Enviar"
          disabled={!draft.trim()}
          className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity duration-300 disabled:opacity-30"
        >
          <ArrowUp className="size-[18px]" strokeWidth={1.8} />
        </button>
      </form>
    ),
    [draft, started],
  );

  return (
    <ScreenContainer bottomBar={<BottomNavigation />} className="pt-10">
      <Section className="mb-10 gap-3">
        <ScreenTitle className="text-[1.375rem] text-warm">ALMA</ScreenTitle>
        {!started ? (
          <>
            <BodyText tone="primary" className="text-lg text-warm">
              Vamos organizar isso juntas?
            </BodyText>
            <BodyText>
              Pode começar contando o que está passando pela sua cabeça, pelo seu coração
              ou pelo seu dia.
            </BodyText>
          </>
        ) : null}
      </Section>

      {started ? (
        <div className="mb-8 flex flex-col gap-7">
          {messages.map((message) => (
            <div key={message.id}>
              {message.role === "user" ? (
                <p className="ml-auto max-w-[85%] rounded-card bg-background-secondary/70 px-5 py-3 text-[0.9375rem] leading-relaxed text-foreground">
                  {message.text}
                </p>
              ) : (
                <div className="max-w-[92%]">
                  <span className="text-[11px] tracking-[0.14em] text-muted-foreground/60 uppercase">
                    ALMA
                  </span>
                  <p className="mt-2 leading-relaxed whitespace-pre-line text-warm">
                    {message.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : null}

      {savePrompt ? (
        <Card className="mb-8">
          <BodyText tone="primary" className="text-warm">
            Quer guardar essa reflexão no seu Diário?
          </BodyText>
          <div className="mt-4 flex gap-3">
            <PrimaryButton size="sm" onClick={saveReflection}>
              Guardar no Diário
            </PrimaryButton>
            <SecondaryButton size="sm" onClick={() => setSavePrompt(null)}>
              Agora não
            </SecondaryButton>
          </div>
        </Card>
      ) : null}

      {savedNote ? (
        <BodyText size="sm" className="mb-8">
          Guardado no seu Diário.
        </BodyText>
      ) : null}

      {composer}

      {!started ? (
        <div className="mt-8">
          <BodyText size="sm" className="mb-3">
            Não sabe por onde começar?
          </BodyText>
          <div className="flex flex-wrap gap-2">
            {starters.map((starter) => (
              <button
                key={starter.label}
                type="button"
                onClick={() => send(starter.seed)}
                className={cn(
                  "rounded-full border border-border/70 bg-surface/60 px-4 py-2 text-left text-[0.8125rem] text-muted-foreground",
                  "transition-colors duration-300 hover:bg-background-secondary hover:text-foreground",
                )}
              >
                {starter.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-16 border-t border-border/60 pt-8">
        <SectionTitle className="text-warm">Meu Diário</SectionTitle>
        <BodyText size="sm" className="mt-2">
          Algumas coisas merecem ser guardadas.
        </BodyText>
        <Link
          to="/diario"
          className="mt-4 inline-flex items-center gap-2 text-sm text-primary"
        >
          <BookOpen className="size-4" strokeWidth={1.5} />
          Ver meu Diário
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Link>
      </div>
    </ScreenContainer>
  );
}
