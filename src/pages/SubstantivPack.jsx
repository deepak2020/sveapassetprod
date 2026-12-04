import { Link } from "react-router-dom";
import { ArrowLeft, ListChecks, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import RuleCard from "@/components/grammar/substantiv/RuleCard";
import PackTable from "@/components/grammar/substantiv/PackTable";
import PackQuizPrint from "@/components/grammar/substantiv/PackQuizPrint";
import PackAnswerKey from "@/components/grammar/substantiv/PackAnswerKey";
import { PACK_RULES } from "@/data/substantivPack/rules";
import { PACK_VOCAB, VOCAB_HEAD } from "@/data/substantivPack/vocab";
import {
  PACK_STAGES,
  PACK_ROUTINE,
  PACK_SRS,
  PACK_MISTAKES,
  WRITING_PROMPTS,
  MOCK_SCORING,
} from "@/data/substantivPack/plan";
import { PACK_QUIZZES } from "@/data/substantivPack/quizzes";
import { MOCK_SECTIONS, MOCK_CHECKLIST } from "@/data/substantivPack/mockTest";

const Part = ({ title, children }) => (
  <section className="mt-8 space-y-3">
    <h2 className="border-b border-border pb-1 text-xl font-bold">{title}</h2>
    {children}
  </section>
);

const Sub = ({ title, children }) => (
  <div className="space-y-1.5">
    <h3 className="text-sm font-bold">{title}</h3>
    {children}
  </div>
);

export default function SubstantivPack() {
  const allQuizzes = [...PACK_QUIZZES, ...MOCK_SECTIONS];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link
          to="/grammar/substantiv"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" /> Tillbaka till modulen
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/grammar/substantiv?tab=quiz"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors"
          >
            <ListChecks className="w-4 h-4" /> Quiz och övningar online
          </Link>
          <Button size="sm" onClick={() => window.print()} className="gap-1.5">
            <Printer className="w-4 h-4" /> Skriv ut
          </Button>
        </div>
      </div>

      <header className="pt-4">
        <h1 className="text-2xl font-bold">Substantiv: obestämd och bestämd form (SFI 3D)</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Referensregler, tematisk ordbank, femstegsplan, quizbank med provtest, facit och
          framstegsmall. Skriv ut del D utan del E.
        </p>
      </header>

      <Part title="Del A. Referensregler (A1–A18)">
        {PACK_RULES.map((rule) => (
          <div key={rule.id} className="pt-2">
            <RuleCard rule={rule} />
          </div>
        ))}
      </Part>

      <Part title="Del B. Tematisk ordbank (fyra former)">
        <p className="text-xs italic text-muted-foreground">
          Lär varje ord som en helhet: obestämd singular – bestämd singular – plural – bestämd
          plural.
        </p>
        {PACK_VOCAB.map((group) => (
          <Sub key={group.id} title={`${group.id}. ${group.title}`}>
            <PackTable head={VOCAB_HEAD} rows={group.rows} />
          </Sub>
        ))}
      </Part>

      <Part title="Del C. Femstegsplan">
        <p className="text-sm">
          Varje steg tar ungefär en vecka med 15 minuter om dagen. Gå vidare först när stegets
          test (quiz C) har minst 85 % rätt.
        </p>
        <PackTable
          head={["Steg", "Fokus", "Regler", "Ord", "Quiz"]}
          rows={PACK_STAGES.map((s) => [
            String(s.number),
            s.focus,
            s.rules,
            s.vocab,
            s.quizzes.join(", "),
          ])}
        />

        <Sub title="Daglig rutin (15 minuter)">
          <ol className="ml-4 list-decimal space-y-1 text-sm">
            {PACK_ROUTINE.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        </Sub>

        <Sub title="Repetition med mellanrum">
          <p className="text-sm">{PACK_SRS}</p>
        </Sub>

        <Sub title="Fel att kontrollera varje vecka">
          <ul className="ml-4 list-disc space-y-1 text-sm">
            {PACK_MISTAKES.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Sub>
      </Part>

      <Part title="Del D. Quizbank">
        <p className="text-xs italic text-muted-foreground">
          Skriv ut den här delen utan del E. Varje quiz kan användas som arbetsblad.
        </p>
        <p className="text-xs text-muted-foreground print:hidden">
          Alla quiz finns också online med rättning och förklaringar:{" "}
          <Link to="/grammar/substantiv?tab=quiz" className="underline">
            öppna quizbanken
          </Link>
          .
        </p>
        {allQuizzes.map((quiz) => (
          <PackQuizPrint key={quiz.id} quiz={quiz} />
        ))}

        <Sub title="Skrivuppgifter (skriv 6–10 meningar per uppgift)">
          <ol className="ml-4 list-decimal space-y-1 text-[13px]">
            {WRITING_PROMPTS.map((prompt, i) => (
              <li key={i}>{prompt}</li>
            ))}
          </ol>
        </Sub>

        <Sub title="Checklista för provtestets skrivdel">
          <ul className="ml-4 list-disc space-y-1 text-[13px]">
            {MOCK_CHECKLIST.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Sub>
      </Part>

      <section className="mt-10 space-y-3" style={{ breakBefore: "page" }}>
        <h2 className="border-b border-border pb-1 text-xl font-bold">Del E. Facit</h2>
        <p className="text-xs italic text-muted-foreground">
          Skriv ut den här delen separat om eleven inte ska se svaren.
        </p>
        {allQuizzes.map((quiz) => (
          <PackAnswerKey key={quiz.id} quiz={quiz} />
        ))}

        <Sub title="Poäng provtestet (del 1–4, 37 uppgifter)">
          <PackTable head={["Poäng", "Nivå"]} rows={MOCK_SCORING} />
        </Sub>
      </section>

      <Part title="Del G. Framstegsmall">
        <PackTable
          head={["Steg", "Startdatum", "Quiz A", "Quiz B", "Quiz C (test)", "Fel att repetera"]}
          rows={["1", "2", "3", "4", "5", "Provtest"].map((s) => [s, "", "", "", "", ""])}
        />
      </Part>
    </div>
  );
}