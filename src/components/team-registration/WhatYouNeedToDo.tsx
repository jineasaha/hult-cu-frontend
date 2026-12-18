import { ArrowDownRight, ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const participantSteps = [
  "Identify a problem that needs to be solved.",
  "Research and understand why the problem exists.",
  "Come up with an innovative solution.",
  "Convert that solution into a potential business or startup.",
  "Explain how your business will generate revenue and sustain itself.",
  "Demonstrate how your idea will create measurable positive impact.",
];

const ideaExamples = [
  { area: "Agriculture", idea: "Connect farmers directly with buyers to reduce middlemen and food wastage." },
  { area: "Healthcare", idea: "Create an affordable healthcare service for underserved rural communities." },
  { area: "Education", idea: "Develop an affordable learning platform for students from economically weaker backgrounds." },
  { area: "Environment", idea: "Build a business around waste segregation, recycling and reusable products." },
  { area: "Women empowerment", idea: "Create sustainable employment and financial independence for women." },
  { area: "Clean energy", idea: "Develop affordable renewable energy solutions for rural households." },
  { area: "Food security", idea: "Reduce food wastage and make nutritious food more accessible." },
];

const ventureQuestions = [
  { title: "Problem identification", question: "What exactly is the problem? Who is affected, and why does it need attention?" },
  { title: "Proposed solution", question: "What will you develop, and how will it solve the problem?" },
  { title: "Innovation", question: "How is it different from existing alternatives? Why would people choose it?" },
  { title: "Target audience", question: "Who benefits from your solution, and who are your potential customers?" },
  { title: "Business model", question: "Who will pay, how will you generate revenue, and how will the business sustain itself?" },
  { title: "Social impact", question: "How will you address the problem, and which UN Sustainable Development Goal will you support?" },
  { title: "Scalability", question: "Can your idea grow beyond one community and reach a larger population?" },
];

const campusSteps = [
  "Form your team and identify a problem.",
  "Develop your business or startup concept.",
  "Conduct research and prepare your business model.",
  "Prepare your presentation and pitch.",
  "Present your idea before the judges at the On-Campus competition.",
  "Judges evaluate teams and select a winner according to the competition criteria.",
];

export function WhatYouNeedToDo() {
  return (
    <Section
      id="what-you-need-to-do"
      className="relative isolate overflow-hidden bg-[#11101a] py-20 text-white sm:py-10 lg:py-25"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_8%,rgba(214,49,140,0.22),transparent_35%),radial-gradient(ellipse_at_90%_46%,rgba(70,79,150,0.19),transparent_35%),linear-gradient(145deg,#19101e_0%,#101522_58%,#171019_100%)]" />
      <Container>
        <Reveal>
          <div className="grid gap-8 border-b border-white/15 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
            <div>
              <p className="mt-9 font-body text-xs font-bold uppercase tracking-[0.2em] text-hult-pink-light">The participant guide</p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                What you need <span className="bg-linear-to-r from-[#ff90c4] to-[#ffd4e6] bg-clip-text text-transparent">to do?</span>
              </h2>
              <p className="mt-5 max-w-2xl font-body text-base leading-8 text-white/75 sm:text-lg">
                Understanding the competition and what participants need to do, from finding a meaningful problem to building a viable venture.
                Read this section carefully before registering.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/15 bg-white/[0.07] p-6 shadow-[0_20px_65px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-3 text-hult-pink-light"><Sparkles className="size-5" aria-hidden="true" /><p className="font-body text-xs font-bold uppercase tracking-[0.18em]">The ultimate objective</p></div>
              <p className="mt-5 font-display text-xl font-semibold leading-8 sm:text-2xl">Build a business that generates revenue while contributing to a better, more sustainable world.</p>
              <p className="mt-5 border-t border-white/15 pt-5 font-body text-sm leading-6 text-white/70">The global winning startup receives <strong className="text-white">USD 1 million in seed funding</strong> to develop and scale its venture.</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">01 / The brief</p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Start with a real problem.</h3>
              <p className="mt-5 font-body text-base leading-7 text-white/70">Identify a genuine issue affecting society, the environment or a community. Develop a practical, innovative and sustainable business idea to address it.</p>
              <div className="mt-7 rounded-2xl border border-hult-pink-light/30 bg-hult-pink/10 p-5 backdrop-blur-md">
                <p className="font-body text-sm font-semibold leading-6 text-white">There is no single compulsory problem statement.</p>
                <p className="mt-2 font-body text-sm leading-6 text-white/70">Choose an area that interests you, provided your for-profit business contributes to at least one United Nations Sustainable Development Goal (UN SDG).</p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-[28px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8">
              <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">In simple terms</p>
              <ol className="mt-5 divide-y divide-white/10">
                {participantSteps.map((step, index) => (
                  <li key={step} className="flex gap-5 py-4 first:pt-0 last:pb-0"><span className="font-display text-sm font-bold text-hult-pink-light">0{index + 1}</span><span className="font-body text-sm leading-6 text-white/85 sm:text-base">{step}</span></li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-white/15 pt-14">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
              <div><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">02 / Possibilities</p><h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Choose a field that matters to you.</h3></div>
              <p className="font-body text-base leading-7 text-white/70">Your idea can be a product, service, platform, application, social enterprise or another viable business model. It does not have to be highly technical.</p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {ideaExamples.map(({ area, idea }) => (
              <Reveal key={area} className="h-full"><article className="group h-full rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-lg transition-colors hover:border-hult-pink-light/45 hover:bg-white/[0.1]"><div className="flex items-start justify-between gap-3"><h4 className="font-display text-base font-bold text-white">{area}</h4><ArrowUpRight className="size-4 shrink-0 text-hult-pink-light" aria-hidden="true" /></div><p className="mt-3 font-body text-sm leading-6 text-white/65">{idea}</p></article></Reveal>
            ))}
            <Reveal className="h-full"><div className="flex h-full flex-col justify-between rounded-2xl border border-hult-pink-light/30 bg-linear-to-br from-hult-pink/25 to-white/[0.05] p-5"><Lightbulb className="size-5 text-hult-pink-light" aria-hidden="true" /><p className="mt-7 font-body text-sm font-medium leading-6 text-white/85">These are illustrative examples. Think beyond them and pursue a problem that genuinely interests you.</p></div></Reveal>
          </div>
        </div>

        <div className="mt-20 border-t border-white/15 pt-14">
          <Reveal><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">03 / Develop your idea</p><h3 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">Seven questions to shape a strong startup concept.</h3><p className="mt-4 max-w-3xl font-body text-base leading-7 text-white/70">Once you identify a problem, use these questions to turn your solution into a credible business.</p></Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {ventureQuestions.map(({ title, question }, index) => (
              <Reveal key={title} className="h-full"><article className="h-full rounded-2xl border border-white/15 bg-white/[0.065] p-6 backdrop-blur-xl"><span className="font-display text-sm font-bold text-hult-pink-light">0{index + 1}</span><h4 className="mt-5 font-display text-lg font-bold">{title}</h4><p className="mt-2 font-body text-sm leading-6 text-white/65">{question}</p></article></Reveal>
            ))}
          </div>
          <Reveal><p className="mt-6 max-w-4xl border-l-2 border-hult-pink-light pl-5 font-body text-sm leading-7 text-white/80 sm:text-base">Hult Prize asks you to show that your idea can become a practical, financially sustainable business while creating positive social impact.</p></Reveal>
        </div>

        <div className="mt-20 grid gap-4 lg:grid-cols-2">
          <Reveal className="h-full"><article className="h-full rounded-[28px] border border-white/15 bg-white/[0.07] p-7 backdrop-blur-xl sm:p-9"><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">04 / Getting started</p><h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Do you need a working prototype?</h3><p className="mt-5 font-body text-sm leading-7 text-white/75 sm:text-base">You can begin with an idea. You do not need a fully developed product or established startup before participating. Develop it into a viable business concept through research and practical planning.</p><p className="mt-4 font-body text-sm leading-7 text-white/75 sm:text-base">A prototype, demonstration, preliminary market research or proof of concept can make your presentation stronger.</p></article></Reveal>
          <Reveal className="h-full"><article className="h-full rounded-[28px] border border-white/15 bg-white/[0.07] p-7 backdrop-blur-xl sm:p-9"><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">05 / Open to every discipline</p><h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Is there a fixed domain?</h3><p className="mt-5 font-body text-sm leading-7 text-white/75 sm:text-base">No. You can work on any problem you believe deserves attention. Your solution may be technology-driven, business-oriented, community-based or a combination of approaches.</p><p className="mt-4 font-body text-sm leading-7 text-white/75 sm:text-base">What matters is a viable <strong className="text-white">for-profit business model</strong> that directly contributes to at least one UN SDG.</p></article></Reveal>
        </div>

        <div className="mt-20 border-t border-white/15 pt-14">
          <Reveal><div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"><div><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-hult-pink-light">06 / On-Campus competition</p><h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">From first idea to the judges’ panel.</h3></div><p className="font-body text-base leading-7 text-white/70">The University of Calcutta’s Hult Prize On-Campus programme gives participating teams a platform to present their startup ideas before judges.</p></div></Reveal>
          <Reveal>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {campusSteps.map((step, index) => <li key={step} className="flex h-full gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-lg"><span className="font-display text-sm font-bold text-hult-pink-light">0{index + 1}</span><span className="font-body text-sm leading-6 text-white/80">{step}</span></li>)}
            </ol>
          </Reveal>
          <Reveal><p className="mt-6 max-w-4xl font-body text-sm leading-7 text-white/65">The winning team can progress to subsequent stages of the international Hult Prize competition, subject to the official qualification process and applicable guidelines.</p></Reveal>
        </div>

        <Reveal>
          <div className="mt-16 grid overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.07] backdrop-blur-xl lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-linear-to-br from-[#8b2456] to-[#41172e] p-7 sm:p-9"><p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-white/75">07 / What judges look for</p><h3 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">Show how your business will work.</h3><ArrowDownRight className="mt-8 size-7 text-hult-pink-light" aria-hidden="true" /></div>
            <div className="flex items-center p-7 sm:p-9"><p className="font-body text-base leading-8 text-white/80 sm:text-lg">A good presentation alone is not enough. Explain why your business is practical, how it will generate revenue, who it serves, and how it can make a measurable difference. The evaluation criteria on this page give you more detail.</p></div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-20 rounded-[32px] border border-hult-pink-light/30 bg-linear-to-br from-[#742044]/85 via-[#4b1b3d]/85 to-[#22233d]/85 p-7 shadow-[0_25px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-10 lg:p-12">
            <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-hult-pink-light">The bottom line</p>
            <h3 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Bring together 2–4 students. Find a real problem. Build a sustainable business idea.</h3>
            <div className="mt-8 grid gap-6 border-t border-white/20 pt-7 font-body text-sm leading-7 text-white/80 md:grid-cols-2 sm:text-base">
              <p>You do not need to be an established entrepreneur, have a registered company or own a startup. Bring curiosity, creativity and a willingness to work together.</p>
              <p>Use the competition to build from scratch, learn entrepreneurship, receive guidance from mentors and industry experts, and potentially take your idea to an international platform.</p>
            </div>
            <p className="mt-8 font-display text-lg font-semibold text-white sm:text-xl">Your idea can start small, but its impact can be enormous.</p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
