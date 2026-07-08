type CaseFeedbackProps = {
  text: string;
};

export function CaseFeedback({ text }: CaseFeedbackProps) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
      {text}
    </div>
  );
}
