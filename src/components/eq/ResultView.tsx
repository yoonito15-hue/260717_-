import { TYPES, TYPE_KEYS, type Scores, type TypeKey } from "@/lib/eq-data";

export function ResultView({ result }: { result: { type: TypeKey; scores: Scores } }) {
  const T = TYPES[result.type];
  const sc = result.scores;
  const second = TYPE_KEYS.filter((k) => k !== result.type).reduce((a, k) => (sc[k] > sc[a] ? k : a));
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <p className="text-body-md font-medium text-primary-soft">지금 나의 감정 운영 방식</p>
        <h2 className="text-display-lg mt-1">{T.name}</h2>
        <p className="text-heading-sm mt-3">
          {T.line}. {T.note}
        </p>
        <p className="text-body-md mt-4 text-on-primary/85">{T.why}</p>
        {sc[second] >= sc[result.type] - 10 && (
          <p className="text-body-md mt-3 text-on-primary/70">
            {TYPES[second].name} 성향도 비슷하게 높아요. 두 유형 플레이북을 함께 보세요.
          </p>
        )}
        <div className="mt-6 grid gap-2.5">
          {TYPE_KEYS.map((k) => (
            <div key={k} className="grid grid-cols-[4.5em_minmax(0,1fr)_2.5em] items-center gap-3">
              <span className="text-body-md">{TYPES[k].name}</span>
              <div className="h-4 overflow-hidden rounded-full bg-on-primary/15">
                <div className="h-full rounded-full" style={{ width: `${sc[k]}%`, background: TYPES[k].color }} />
              </div>
              <span className="text-body-md text-right tabular-nums">{sc[k]}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["몸 처방", T.body],
            ["마음 처방", T.mind],
          ].map(([title, items]) => (
            <div key={title as string} className="rounded-xl bg-on-primary/10 p-5">
              <h3 className="text-heading-sm">{title as string}</h3>
              <ul className="text-body-md mt-2 list-disc space-y-1 pl-5 text-on-primary/85">
                {(items as string[]).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-heading-sm mt-5 rounded-xl bg-primary p-5 text-ink">{T.s.mid[0]}</p>
      </div>
    </div>
  );
}
