import { Link } from "react-router-dom";
import { ArrowLeft, PenLine } from "lucide-react";
import ConnectorGuide from "@/components/skrivguide/ConnectorGuide";
import ConnectorPractice from "@/components/skrivguide/ConnectorPractice";
import { CONNECTOR_ITEMS } from "@/data/skrivguideD";

export default function SkrivguideD() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24 space-y-6">
      <Link
        to="/speaking"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Skriva
      </Link>

      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold">Sambandsord</h1>
        <p className="text-sm text-muted-foreground">
          Vad de är, hur du använder dem och övning på de vanligaste.{" "}
          <span className="italic">Connectors for course D, CEFR B1+.</span>
        </p>
      </div>

      <ConnectorGuide />

      <div className="space-y-2">
        <h2 className="text-sm font-semibold">Öva</h2>
        <p className="text-xs text-muted-foreground">
          Tjugofyra meningar från kurs D. Välj rätt sambandsord först, skriv det sedan själv.
        </p>
      </div>

      <ConnectorPractice
        items={CONNECTOR_ITEMS}
        intro="Välj det sambandsord som passar: orsak, tillägg, kontrast eller tid."
      />

      <p className="flex items-start gap-2 text-[11px] text-muted-foreground">
        <PenLine className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        Skriv sedan en egen text och använd minst tre av orden: eftersom, dessutom, men, trots att,
        när, så att.
      </p>
    </div>
  );
}