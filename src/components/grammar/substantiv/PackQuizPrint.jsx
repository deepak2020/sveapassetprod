const questionText = (item) => {
  if (item.answers) {
    return item.hints && item.hints.length
      ? `${item.text}  (${item.hints.join(", ")})`
      : item.text;
  }
  if (item.options) {
    const letters = ["a", "b", "c", "d"];
    return `${item.prompt}  ${item.options
      .map((o, i) => `(${letters[i]}) ${o}`)
      .join("  ")}`;
  }
  if (item.wrong) return `Rätta: ${item.wrong}`;
  return item.prompt;
};

export default function PackQuizPrint({ quiz }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold">
        {quiz.id} · {quiz.title}
      </p>
      <p className="text-xs italic text-muted-foreground">{quiz.instruction}</p>
      <ol className="space-y-1 text-[13px] leading-snug">
        {quiz.items.map((item, i) => (
          <li key={item.id} className="flex gap-2">
            <span className="w-5 shrink-0 text-right tabular-nums text-muted-foreground">
              {i + 1}
            </span>
            <span className="flex-1">{questionText(item)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}