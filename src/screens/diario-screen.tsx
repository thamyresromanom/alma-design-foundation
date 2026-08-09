import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { ScreenContainer } from "@/components/alma/screen-container";
import { BottomNavigation } from "@/navigation/bottom-navigation";
import { BodyText, ScreenTitle } from "@/components/alma/typography";
import { PrimaryButton, SecondaryButton } from "@/components/alma/button";
import {
  DIARY_STORAGE_KEY,
  entryPreview,
  formatEntryDate,
  type DiaryEntry,
} from "@/lib/diary";
import { useLocalState } from "@/lib/use-local-state";

type View = { mode: "list" } | { mode: "write" } | { mode: "read"; id: string };

export function DiarioScreen() {
  const { value: entries, setValue: setEntries, hydrated } = useLocalState<DiaryEntry[]>(
    DIARY_STORAGE_KEY,
    [],
  );
  const [view, setView] = useState<View>({ mode: "list" });
  const [draft, setDraft] = useState("");

  const save = () => {
    const clean = draft.trim();
    if (!clean) return;
    setEntries([
      {
        id: `${Date.now()}`,
        created_at: new Date().toISOString(),
        text: clean,
        source: "diary",
      },
      ...entries,
    ]);
    setDraft("");
    setView({ mode: "list" });
  };

  const back = (
    <button
      type="button"
      onClick={() => setView({ mode: "list" })}
      className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground"
    >
      <ArrowLeft className="size-4" strokeWidth={1.5} />
      Meu Diário
    </button>
  );

  if (view.mode === "write") {
    return (
      <ScreenContainer bottomBar={<BottomNavigation />} className="pt-10">
        {back}
        <ScreenTitle className="mb-6 text-[1.375rem] text-warm">
          Escrever no Diário
        </ScreenTitle>
        <textarea
          autoFocus
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Escreva quando sentir vontade..."
          rows={10}
          className="w-full resize-none rounded-card bg-surface p-5 text-[0.9375rem] leading-relaxed text-foreground shadow-soft outline-none placeholder:text-muted-foreground/60"
        />
        <div className="mt-6 flex gap-3">
          <PrimaryButton onClick={save} disabled={!draft.trim()}>
            Guardar
          </PrimaryButton>
          <SecondaryButton onClick={() => setView({ mode: "list" })}>
            Agora não
          </SecondaryButton>
        </div>
      </ScreenContainer>
    );
  }

  if (view.mode === "read") {
    const entry = entries.find((item) => item.id === view.id);
    return (
      <ScreenContainer bottomBar={<BottomNavigation />} className="pt-10">
        {back}
        {entry ? (
          <article>
            <span className="text-[11px] tracking-[0.16em] text-muted-foreground/70 uppercase">
              {formatEntryDate(entry.created_at)}
            </span>
            <p className="mt-5 leading-relaxed whitespace-pre-line text-foreground">
              {entry.text}
            </p>
          </article>
        ) : (
          <BodyText>Esta reflexão não está mais aqui.</BodyText>
        )}
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer bottomBar={<BottomNavigation />} className="pt-10">
      <Link
        to="/alma"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        ALMA
      </Link>

      <ScreenTitle className="text-[1.375rem] text-warm">Meu Diário</ScreenTitle>

      {hydrated && entries.length === 0 ? (
        <div className="mt-14">
          <p className="font-serif text-[1.5rem] leading-snug font-light text-warm italic">
            Seu espaço começa aqui.
          </p>
          <BodyText className="mt-5 whitespace-pre-line">
            {
              "Não precisa escrever bonito.\nNão precisa saber exatamente o que dizer.\nEscreva quando sentir vontade de deixar um pouco de você por aqui."
            }
          </BodyText>
          <PrimaryButton className="mt-10" onClick={() => setView({ mode: "write" })}>
            Escrever no Diário
          </PrimaryButton>
        </div>
      ) : null}

      {entries.length > 0 ? (
        <>
          <ul className="mt-10 flex flex-col">
            {entries.map((entry) => (
              <li key={entry.id} className="border-b border-border/60 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setView({ mode: "read", id: entry.id })}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="w-16 shrink-0 text-[11px] tracking-[0.14em] text-muted-foreground/70 uppercase">
                    {formatEntryDate(entry.created_at)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[0.9375rem] text-foreground">
                    {entryPreview(entry.text)}
                  </span>
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground/50"
                    strokeWidth={1.5}
                  />
                </button>
              </li>
            ))}
          </ul>
          <SecondaryButton className="mt-10" onClick={() => setView({ mode: "write" })}>
            Escrever no Diário
          </SecondaryButton>
        </>
      ) : null}
    </ScreenContainer>
  );
}
