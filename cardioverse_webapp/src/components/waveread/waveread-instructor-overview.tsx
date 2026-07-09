export function WavereadInstructorOverview() {
  return (
    <section className="rounded-[28px] bg-slate-900 p-5 text-slate-50 shadow-sm">
      <h2 className="text-base font-semibold">Instructor overview</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Aggregate analytics are exposed by <code>/api/waveread/instructor/overview</code>, including total attempts,
        average mastery by skill, common error tags, and hardest cases.
      </p>
    </section>
  );
}
