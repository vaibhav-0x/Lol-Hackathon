const PRINCIPLES = [
  {
    index: '01',
    bg: 'bg-[#FFE45C]',
    title: 'Real talk beats 40-slide marketing decks',
    body: 'Most brand audits bury the truth under buzzwords. BrandLOL turns real positioning clues into something hilarious you actually want to read — and fix.',
  },
  {
    index: '02',
    bg: 'bg-[#FF8FAB]',
    title: 'Zero fake drama, zero made-up complaints',
    body: 'If your website is solid, we tell you "No drama here." If we don’t have enough public receipts, we admit it honestly instead of inventing problems.',
  },
  {
    index: '03',
    bg: 'bg-[#8BD3F5]',
    title: 'Built by Jammie for brands ready to stand out',
    body: 'Having a personality is step one. Turning that personality into ads people stop scrolling for is where Jammie comes in.',
  },
];

export function WhySection() {
  return (
    <section
      id="about-brandlol"
      className="py-16 sm:py-24 scroll-mt-16 border-t-[2.5px] border-[#181818]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block bg-[#68B984] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[11px] font-bold tracking-[0.12em] text-[#181818] uppercase">
              ABOUT BRANDLOL
            </span>
            <h2 className="font-meme text-3xl sm:text-4xl tracking-tight text-[#181818] uppercase leading-[1.08] text-balance">
              WHY WE EXPOSE BRANDS (WITH LOVE).
            </h2>
            <p className="text-base text-[#181818]/80 font-medium leading-relaxed">
              We built <strong className="text-[#181818]">BRANDLOL by JAMMIE</strong> because
              marketing shouldn&apos;t feel like a boring corporate spreadsheet. When you see your
              brand through internet culture&apos;s eyes, it becomes instantly obvious what works
              and what needs a glow-up.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="bg-white rounded-2xl p-5 sm:p-6 comic-card-sm flex items-start gap-4"
              >
                <span
                  className={`font-meme text-sm text-[#181818] ${item.bg} border-2 border-[#181818] shadow-[2px_2px_0px_#181818] w-10 h-10 rounded-xl flex items-center justify-center shrink-0 tabular-nums`}
                >
                  {item.index}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#181818]">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#181818]/75 mt-1 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
