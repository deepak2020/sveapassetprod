import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, ListChecks, Printer } from "lucide-react";
import SubstantivDecisionFlow from "@/components/grammar/SubstantivDecisionFlow";
import RuleStepper from "@/components/grammar/substantiv/RuleStepper";
import QuizPicker from "@/components/grammar/substantiv/QuizPicker";
import PackQuizRunner from "@/components/grammar/substantiv/PackQuizRunner";
import { PACK_RULES } from "@/data/substantivPack/rules";

export default function GrammatikSubstantivD() {
  const [mode, setMode] = useState(() =>
    new URLSearchParams(window.location.search).get("tab") === "quiz" ? "quiz" : "regler"
  );
  const [quiz, setQuiz] = useState(null);

  const Tab = ({ id, label, Icon }) => (
    <button
      type="button"
      onClick={() => {
        setMode(id);
        setQuiz(null);
      }}
      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        mode === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
      }`}
    >
      <Icon className="w-4 h-4" /> {label}
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24 md:pb-10 space-y-5">
      <Link
        to="/grammar"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Grammatik
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Substantiv – obestämd och bestämd form</h1>
        <p className="text-sm text-muted-foreground italic mt-0.5">
          SFI Kurs D · 18 regler, ordbank och quizbank
        </p>
      </div>

      {!quiz && (
        <div className="flex items-center gap-2">
          <div className="flex flex-1 gap-1 rounded-xl bg-muted p-1">
            <Tab id="regler" label="Regler" Icon={BookOpen} />
            <Tab id="quiz" label="Quiz" Icon={ListChecks} />
          </div>
          <Link
            to="/grammatik/substantiv/paket"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-medium hover:bg-muted transition-colors"
          >
            <Printer className="w-4 h-4" /> Skriv ut
          </Link>
        </div>
      )}

      {quiz ? (
        <PackQuizRunner quiz={quiz} onExit={() => setQuiz(null)} />
      ) : mode === "regler" ? (
        <div className="space-y-4">
          <SubstantivDecisionFlow />
          <RuleStepper rules={PACK_RULES} />
        </div>
      ) : (
        <QuizPicker onStart={setQuiz} />
      )}
    </div>
  );
}