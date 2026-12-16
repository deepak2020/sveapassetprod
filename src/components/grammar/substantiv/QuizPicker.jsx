import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PACK_STAGES } from "@/data/substantivPack/plan";
import { getQuiz, getRandomQuiz } from "@/data/substantivPack/quizzes";
import { MOCK_SECTIONS } from "@/data/substantivPack/mockTest";

function QuizButton({ quiz, onStart }) {
  return (
    <button
      type="button"
      onClick={() => onStart(quiz)}
      className="rounded-lg border border-border px-2.5 py-1.5 text-left text-xs transition-colors hover:border-primary/50 hover:bg-primary/5"
    >
      <span className="block font-semibold">{quiz.id}</span>
      <span className="block text-muted-foreground">
        {quiz.title} · {quiz.items.length}
      </span>
    </button>
  );
}

export default function QuizPicker({ onStart }) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-primary/40 bg-primary/5 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wide text-primary">Slumpquiz</p>
        <p className="text-sm font-medium leading-tight">
          12 uppgifter från olika regler, i slumpad ordning. Ny blandning varje gång.
        </p>
        <Button size="sm" className="gap-1.5" onClick={() => onStart(getRandomQuiz(12))}>
          <Shuffle className="w-4 h-4" /> Starta slumpquiz
        </Button>
      </div>

      {PACK_STAGES.map((stage) => {
        const quizzes = stage.quizzes.map(getQuiz).filter(Boolean);
        return (
          <div
            key={stage.number}
            className="rounded-2xl border border-border/50 bg-card p-4 space-y-2"
          >
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-xs font-bold uppercase tracking-wide text-primary">
                Steg {stage.number}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {stage.rules} · ord {stage.vocab}
              </span>
            </div>
            <p className="text-sm font-medium leading-tight">{stage.focus}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {quizzes.map((quiz) => (
                <QuizButton key={quiz.id} quiz={quiz} onStart={onStart} />
              ))}
            </div>
          </div>
        );
      })}

      <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wide text-primary">Provtest</p>
        <p className="text-sm font-medium leading-tight">
          Fem delar, 45 minuter. Gör det efter steg 5.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {MOCK_SECTIONS.map((section) => (
            <QuizButton key={section.id} quiz={section} onStart={onStart} />
          ))}
        </div>
      </div>
    </div>
  );
}