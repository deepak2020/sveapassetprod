import { useState } from "react";
import { PenSquare, Clock, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STEPS, OPENINGS, OPENING_CHOICES, SENTENCE_CHOICES, TIMELINE } from "@/data/skriva7";
import MorePractice from "@/components/skriva7/MorePractice";
import { moreOpeningChoices } from "@/lib/skriva7More";
import { printSkriva7 } from "@/lib/skriva7Print";
import SentenceFixer from "@/components/skriva7/SentenceFixer";
import ParagraphBuilder from "@/components/skriva7/ParagraphBuilder";
import ChoiceDrill from "@/components/skrivguide/ChoiceDrill";
import PlanBuilder from "@/components/skriva7/PlanBuilder";
import ModelCompare from "@/components/skriva7/ModelCompare";
import ErrorLog from "@/components/skriva7/ErrorLog";
import TimedWriter from "@/components/skriva7/TimedWriter";

export default function Skriva7Steg() {
  const [step, setStep] = useState(1);
  const [openingItems, setOpeningItems] = useState(OPENING_CHOICES);
  const active = STEPS.find((s) => s.n === step);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24 md:pb-10 space-y-6">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10">
            <PenSquare className="w-6 h-6 text-primary" />
          </div>
          <Button size="sm" variant="outline" className="gap-1.5 shrink-0" onClick={printSkriva7}>
            <Printer className="w-4 h-4" /> Skriv ut
          </Button>
        </div>
        <h1 className="font-display text-2xl font-bold">Skriva i sju steg · SFI 3D</h1>
        <p className="text-sm text-muted-foreground">
          Improve your writing in seven steps, from correct sentences to a full timed text. Do one step per session and don't move on until you can do the step without many mistakes.{" "}
          <span className="italic">Ca 2 veckor per steg i steg 1–3, sedan ett steg per vecka.</span>
        </p>
      </div>

      {/* Step selector */}
      <div className="flex flex-wrap gap-1.5">
        {STEPS.map((s) => (
          <button
            key={s.n}
            type="button"
            onClick={() => setStep(s.n)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
              step === s.n
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            <span className="font-bold tabular-nums">{s.n}</span>
            {s.title}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-sm">
            Steg {active.n}: {active.title}
          </h2>
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <Clock className="w-3 h-3" /> {active.time}
          </span>
        </div>
        <p className="text-xs italic text-muted-foreground">{active.en}</p>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <SentenceFixer />
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Snabbquiz: välj den korrekta meningen</h3>
            <ChoiceDrill items={SENTENCE_CHOICES} intro="Tolv frågor. Välj den mening som är rätt." />
          </div>
        </div>
      )}
      {step === 2 && <ParagraphBuilder />}
      {step === 3 && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-muted/60 text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="border border-border px-3 py-2">Typ</th>
                  <th className="border border-border px-3 py-2">Öppning</th>
                  <th className="border border-border px-3 py-2">Avslutning</th>
                </tr>
              </thead>
              <tbody>
                {OPENINGS.map((o) => (
                  <tr key={o.type}>
                    <td className="border border-border px-3 py-2 font-medium whitespace-nowrap">{o.type}</td>
                    <td className="border border-border px-3 py-2 text-muted-foreground">{o.opening}</td>
                    <td className="border border-border px-3 py-2 text-muted-foreground">{o.ending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground">
            Memorise two openings and two endings and use them every time. Then write one opening and one ending for each of the three types, using your own names and topics.
          </p>
          <ChoiceDrill items={openingItems} intro="Välj rätt inledning eller avslutning för situationen." />
          <MorePractice
            label="Fler frågor"
            config={() => moreOpeningChoices()}
            onItems={(extra) => setOpeningItems((prev) => [...prev, ...extra])}
          />
        </div>
      )}
      {step === 4 && <PlanBuilder />}
      {step === 5 && <ModelCompare />}
      {step === 6 && <ErrorLog />}
      {step === 7 && <TimedWriter />}

      {/* Plan toward April */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold">Plan fram till april</h3>
        <div className="overflow-hidden rounded-2xl border border-border/60">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="bg-muted/60 text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2 w-20">Vecka</th>
                <th className="px-3 py-2">Mål</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map(([week, goal]) => (
                <tr key={week} className="border-t border-border/60">
                  <td className="px-3 py-2 font-medium whitespace-nowrap">{week}</td>
                  <td className="px-3 py-2 text-muted-foreground">{goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}