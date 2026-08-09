import { useEffect, useState } from "react";
import { Bell, ChevronRight, Clock, Lock, Palette, UserRound } from "lucide-react";
import { ScreenContainer } from "@/components/alma/screen-container";
import { BottomNavigation } from "@/navigation/bottom-navigation";
import { Card } from "@/components/alma/card";
import { BodyText, ScreenTitle, SectionTitle } from "@/components/alma/typography";
import { PrimaryButton, SecondaryButton } from "@/components/alma/button";
import { Input, TextArea } from "@/components/alma/input";
import { emptyProfile, PROFILE_STORAGE_KEY, type AlmaProfile } from "@/lib/profile";
import { getSunSign } from "@/lib/zodiac";
import { useLocalState } from "@/lib/use-local-state";

const preferences = [
  { label: "Notificações", icon: Bell },
  { label: "Horário do Ritual", icon: Clock },
  { label: "Privacidade", icon: Lock },
  { label: "Aparência", icon: Palette },
  { label: "Conta", icon: UserRound },
];

export function PerfilScreen() {
  const { value: profile, setValue: setProfile } = useLocalState<AlmaProfile>(
    PROFILE_STORAGE_KEY,
    emptyProfile,
  );
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<AlmaProfile>(emptyProfile);

  useEffect(() => {
    if (!editing) setForm(profile);
  }, [profile, editing]);

  const sign = getSunSign(editing ? form.birth_date : profile.birth_date);

  const set = (key: keyof AlmaProfile, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const save = () => {
    setProfile({ ...form, sun_sign: getSunSign(form.birth_date)?.key ?? "" });
    setEditing(false);
  };

  return (
    <ScreenContainer bottomBar={<BottomNavigation />} className="pt-10">
      <header className="mb-14">
        <ScreenTitle className="text-[1.375rem] text-warm">Minha ALMA</ScreenTitle>
        <BodyText className="mt-2">Um espaço só seu.</BodyText>
      </header>

      <section className="mb-16">
        <div className="mb-5 flex items-center justify-between">
          <SectionTitle className="text-warm">Sobre mim</SectionTitle>
          {!editing ? (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="text-sm text-primary"
            >
              Editar
            </button>
          ) : null}
        </div>

        {editing ? (
          <div className="flex flex-col gap-5">
            <Input
              label="Nome"
              value={form.name}
              onChange={(event) => set("name", event.target.value)}
            />
            <Input
              label="Como gostaria de ser chamada"
              value={form.preferred_name}
              onChange={(event) => set("preferred_name", event.target.value)}
            />
            <Input
              label="Data de nascimento"
              type="date"
              value={form.birth_date}
              onChange={(event) => set("birth_date", event.target.value)}
            />
            <div>
              <BodyText size="sm">Signo</BodyText>
              <BodyText tone="primary" className="mt-1 text-warm">
                {sign ? `${sign.symbol} ${sign.name}` : "Calculado pela data de nascimento"}
              </BodyText>
            </div>
            <details className="text-sm text-muted-foreground">
              <summary className="cursor-pointer list-none text-muted-foreground/80">
                Dados opcionais
              </summary>
              <div className="mt-4 flex flex-col gap-5">
                <Input
                  label="Horário de nascimento (opcional)"
                  type="time"
                  value={form.birth_time ?? ""}
                  onChange={(event) => set("birth_time", event.target.value)}
                />
                <Input
                  label="Cidade de nascimento (opcional)"
                  value={form.birth_city ?? ""}
                  onChange={(event) => set("birth_city", event.target.value)}
                />
              </div>
            </details>
            <div className="flex gap-3">
              <PrimaryButton size="sm" onClick={save}>
                Guardar
              </PrimaryButton>
              <SecondaryButton size="sm" onClick={() => setEditing(false)}>
                Cancelar
              </SecondaryButton>
            </div>
          </div>
        ) : (
          <Card className="flex flex-col gap-5">
            <Field label="Nome" value={profile.name} />
            <Field label="Como gostaria de ser chamada" value={profile.preferred_name} />
            <Field
              label="Data de nascimento"
              value={
                profile.birth_date
                  ? new Date(`${profile.birth_date}T00:00:00`).toLocaleDateString("pt-BR")
                  : ""
              }
            />
            <Field label="Signo" value={sign ? `${sign.symbol} ${sign.name}` : ""} />
          </Card>
        )}
      </section>

      <section className="mb-16">
        <SectionTitle className="mb-3 text-warm">Minha intenção</SectionTitle>
        <BodyText className="mb-4">
          O que a Senhora deseja cultivar neste momento da sua vida?
        </BodyText>
        <TextArea
          value={profile.intention}
          onChange={(event) => setProfile({ ...profile, intention: event.target.value })}
          placeholder="Quero me sentir mais..."
          className="min-h-28"
        />
      </section>

      <section className="mb-16">
        <SectionTitle className="mb-4 text-warm">Minha jornada</SectionTitle>
        <Card variant="outlined">
          <p className="font-serif text-lg leading-snug font-light text-warm italic">
            Seu caminho vai ganhando forma aos poucos.
          </p>
          <BodyText size="sm" className="mt-3">
            Rituais realizados, reflexões guardadas e momentos de presença aparecerão aqui
            com o tempo.
          </BodyText>
        </Card>
      </section>

      <section className="mb-6">
        <SectionTitle className="mb-2 text-warm">Preferências</SectionTitle>
        <ul>
          {preferences.map(({ label, icon: Icon }) => (
            <li key={label} className="border-b border-border/60 last:border-b-0">
              <button
                type="button"
                className="flex w-full items-center gap-3 py-4 text-left text-[0.9375rem] text-foreground"
              >
                <Icon className="size-[18px] text-muted-foreground" strokeWidth={1.5} />
                <span className="flex-1">{label}</span>
                <ChevronRight
                  className="size-4 text-muted-foreground/50"
                  strokeWidth={1.5}
                />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </ScreenContainer>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <BodyText size="sm">{label}</BodyText>
      <BodyText tone="primary" className="mt-1">
        {value || <span className="text-muted-foreground/60">Ainda não preenchido</span>}
      </BodyText>
    </div>
  );
}
