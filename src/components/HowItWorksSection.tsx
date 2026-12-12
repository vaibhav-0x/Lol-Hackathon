import { PenLine, Printer, Share2 } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    badgeBg: 'bg-[#FFE45C]',
    title: 'DROP THE BRAND',
    description: 'Type any brand name or website URL — global icon, indie shop, or your own startup.',
    icon: PenLine,
    note: 'No login. No awkward sales forms.',
  },
  {
    number: '02',
    badgeBg: 'bg-[#FF8FAB]',
    title: 'AI PRINTS THE RECEIPT',
    description:
      'We inspect real public clues, randomly pick 1 of 8 creative receipt formats, and serve evidence-backed insights.',
    icon: Printer,
    note: 'Funny receipt on top, serious fixes underneath.',
  },
  {
    number: '03',
    badgeBg: 'bg-[#8BD3F5]',
    title: 'SHARE & LEVEL UP',
    description:
      'Download your crisp PNG, send it to your team, and slide over to Jammie when you want sharper ads.',
    icon: Share2,
    note: 'Built for WhatsApp, LinkedIn, Instagram & X.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 scroll-mt-16 border-t-[2.5px] border-[#181818]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="inline-block bg-[#FFE45C] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[11px] font-bold tracking-[0.12em] text-[#181818] uppercase">
            HOW IT WORKS
          </span>
          <h2 className="font-meme text-3xl sm:text-5xl tracking-tight text-[#181818] uppercase leading-[1.06] text-balance">
            THREE STEPS TO A BRAND REALITY CHECK.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-6 sm:p-7 comic-card flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${step.badgeBg} border-2 border-[#181818] shadow-[3px_3px_0px_#181818] font-meme text-lg text-[#181818] tabular-nums`}
                    >
                      {step.number}
                    </span>
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFF9EF] border-2 border-[#181818] text-[#181818]">
                      <Icon className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-meme text-lg text-[#181818] uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#181818]/75 font-medium mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <p className="font-mono text-[11px] font-bold text-[#181818]/65 pt-4 border-t-2 border-dashed border-[#181818]/20">
                  {step.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
