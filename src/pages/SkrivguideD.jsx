import { Link } from "react-router-dom";
import { ArrowLeft, PenLine } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginGate from "@/components/shared/LoginGate";
import ChoiceDrill from "@/components/skrivguide/ChoiceDrill";
import ConnectorPractice from "@/components/skrivguide/ConnectorPractice";
import Pointers from "@/components/skrivguide/Pointers";
import TextCompare from "@/components/skrivguide/TextCompare";
import WritingTask from "@/components/skrivguide/WritingTask";
import { ADVICE_ITEMS, CONNECTOR_ITEMS, REWRITE_ITEMS } from "@/data/skrivguideD";

const TABS = [
  { id: "tips", label: "Så förbättrar du" },
  { id: "texter", label: "Två texter" },
  { id: "sambandsord", label: "Sambandsord" },
  { id: "rad", label: "Råd & tid" },
  { id: "tydligare", label: "Säg det tydligare" },
  { id: "skriv", label: "Skriv själv" },
];

export default function SkrivguideD() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24 space-y-6">
      <Link to="/speaking" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" /> Skriva
      </Link>

      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold">Hur skriver man en bra text?</h1>
        <p className="text-sm text-muted-foreground">
          Skrivguide för kurs D: elva punkter som förbättrar din text, två texter att jämföra och en egen uppgift.{" "}
          <span className="italic">Kurs D writing guide, CEFR B1+.</span>
        </p>
      </div>

      <Tabs defaultValue="tips" className="space-y-4">
        <TabsList className="w-full flex-wrap h-auto justify-start gap-1 p-1">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id} className="text-xs">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="tips">
          <Pointers />
        </TabsContent>

        <TabsContent value="texter">
          <TextCompare />
        </TabsContent>

        <TabsContent value="sambandsord">
          <ConnectorPractice
            items={CONNECTOR_ITEMS}
            intro="Välj det sambandsord som passar: orsak, tillägg, kontrast eller tid."
          />
        </TabsContent>

        <TabsContent value="rad">
          <ChoiceDrill
            items={ADVICE_ITEMS}
            intro="Strukturer för att ge råd och för att uttrycka tid — samma meningar som i modelltexten."
          />
        </TabsContent>

        <TabsContent value="tydligare">
          <ChoiceDrill
            items={REWRITE_ITEMS}
            intro="Vad vill du egentligen säga? Välj den mening som en läsare förstår direkt."
          />
        </TabsContent>

        <TabsContent value="skriv">
          <LoginGate message="Logga in för att få feedback på din text">
            <WritingTask />
          </LoginGate>
        </TabsContent>
      </Tabs>

      <p className="flex items-start gap-2 text-[11px] text-muted-foreground">
        <PenLine className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        Arbeta i ordning: läs texterna, öva sambandsorden, och skriv sedan din egen text med minst tre av dem.
      </p>
    </div>
  );
}