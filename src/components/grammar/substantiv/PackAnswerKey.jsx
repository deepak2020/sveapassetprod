const answerText = (item) => {
  if (item.answers) return item.answers.join(" / ");
  if (item.options) return ["a", "b", "c", "d"][item.correct];
  if (item.wrong) return item.answer;
  return item.model || "Fritt svar.";
};

export default function PackAnswerKey({ quiz }) {
  return (
    <div className="space-y-1">
      <p className="text-[13px] font-semibold">
        {quiz.id} · {quiz.title}
      </p>
      <p className="text-[13px] leading-snug">
        {quiz.items
          .map((item, i) => `${i + 1} ${answerText(item)}`)
          .join("  ·  ")}
      </p>
    </div>
  );
}