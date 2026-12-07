import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, ShieldCheck, Target, Eye, Camera } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  COMPANY_MILESTONES,
  CORE_VALUES,
  TEAM_MEMBERS,
  type TeamMember,
} from '../data/platformData';

const DEPARTMENTS: ('All' | TeamMember['department'])[] = [
  'All',
  'CEO',
  'Manager',
  'Secretary',
  'Personal Assistant',
  'Instructors',
  'Media Team',
];

export function AboutPage() {
  const [selectedDept, setSelectedDept] =
    useState<('All' | TeamMember['department'])>('All');

  const filteredTeam =
    selectedDept === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === selectedDept);

  return (
    <>
      <PageHeader
        variant="institutional"
        chapterCode="01"
        eyebrow="About Hezii_P Forex Academy · Est. 2022"
        title="Building disciplined, results-driven currency traders since 2022."
        description="Founded in 2022, Hezii_P Forex Academy exists to replace retail trading hype with institutional structure, practical mentorship, and a supportive global trading community."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        actions={
          <>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              Explore All 43 Lessons
              <ArrowRight className="w-4 h-4 text-emerald-300" />
            </Link>
            <Link
              to="/mentorship"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EDF5F0] text-[#062C1E] border border-[#062C1E] text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              View Mentorship
            </Link>
          </>
        }
        aside={
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 grid grid-cols-2 gap-4 min-w-[260px]">
            <div>
              <div className="font-serif text-[32px] leading-none text-[#062C1E]">2022</div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#4A5D54] mt-1">
                Year Founded
              </div>
            </div>
            <div>
              <div className="font-serif text-[32px] leading-none text-[#062C1E]">43</div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#4A5D54] mt-1">
                Core Lessons
              </div>
            </div>
          </div>
        }
      />

      {/* Our Story & Why We Started */}
      <section className="py-16 lg:py-22 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Our Story & Why We Started
            </div>
            <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.08] text-[#062C1E]">
              Born out of frustration with shallow trading education.
            </h2>
            <p className="text-[15px] leading-[1.8] text-[#3F5249]">
              In 2022, Hezii_P Forex Academy was established after witnessing countless ambitious
              traders lose hard-earned capital to unverified signal groups, over-leveraged gambling,
              and fragmented indicator courses.
            </p>
            <p className="text-[15px] leading-[1.8] text-[#3F5249]">
              We started with a clear conviction: when everyday people are taught real market
              structure, mathematical position sizing, and emotional discipline inside an accountable
              community, trading becomes a structured, learnable craft.
            </p>
          </div>

          {/* Mission & Vision Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 space-y-3">
              <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#0D6B48] font-semibold">
                Our Mission
              </div>
              <h3 className="font-serif text-[24px] text-[#062C1E]">
                Practical, Risk-First Mastery
              </h3>
              <p className="text-[14px] text-[#4A5D54] leading-relaxed">
                To deliver structured Forex education, live execution mentorship, and quantitative
                tools that transform beginners into independent, risk-conscious traders.
              </p>
            </div>

            <div className="bg-[#062C1E] text-white border border-[#062C1E] rounded-[4px] p-6 space-y-3">
              <div className="h-10 w-10 rounded-[3px] bg-white/10 text-emerald-300 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-emerald-300 font-semibold">
                Our Vision
              </div>
              <h3 className="font-serif text-[24px] text-white">
                A Global FinTech & Trading Ecosystem
              </h3>
              <p className="text-[14px] text-white/75 leading-relaxed">
                To build Africa’s most trusted financial markets academy and fintech community—spanning
                university campuses, funded desks, mobile apps, and investment tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Core Values
            </div>
            <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#062C1E]">
              The institutional standards we refuse to compromise.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.code}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-3"
              >
                <div className="font-mono text-[12px] font-semibold text-[#0D6B48]">
                  {val.code}
                </div>
                <h3 className="text-[17px] font-semibold text-[#062C1E]">{val.title}</h3>
                <p className="text-[13.5px] text-[#4A5D54] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History (2022 - Present) */}
      <section className="py-16 lg:py-20 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Company History · 2022 – Present
            </div>
            <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#062C1E]">
              From a focused trading desk to a nationwide movement.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_MILESTONES.map((ms) => (
              <div
                key={ms.year}
                className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 bg-[#062C1E] text-emerald-300 font-mono text-[12px] font-semibold rounded-[2px]">
                    {ms.year}
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold text-[#062C1E] leading-snug">
                    {ms.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#4A5D54] leading-relaxed">
                    {ms.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO's Message & Professional Photography Showcase */}
      <section className="py-16 lg:py-22 border-b border-[#DCE4DE] bg-[#062C1E] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* CEO Professional Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-[4px] bg-gradient-to-br from-[#0B3D2A] via-[#0F5239] to-[#041D14] border border-white/15 p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
                  Founder & CEO Portrait
                </span>
                <Camera className="w-4 h-4 text-emerald-300/70" />
              </div>

              <div className="text-center space-y-3 my-auto">
                <div className="mx-auto h-24 w-24 rounded-full bg-white/10 border border-emerald-300/40 flex items-center justify-center font-serif text-[36px] text-emerald-300">
                  HP
                </div>
                <div className="text-[13px] font-mono text-white/70">
                  Official Studio Portrait Ready
                </div>
              </div>

              <div className="border-t border-white/15 pt-4">
                <div className="font-serif text-[24px]">Hezii_P</div>
                <div className="text-[11.5px] font-mono uppercase tracking-wider text-emerald-300/80">
                  Founder & Chief Executive Officer · Est. 2022
                </div>
              </div>
            </div>
          </div>

          {/* CEO Message Area */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 rounded-[2px] text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
              <Quote className="w-3.5 h-3.5" />
              CEO’s Message
            </div>
            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.08]">
              A personal note from the Founder of Hezii_P Forex Academy.
            </h2>
            <div className="bg-white/[0.05] border border-white/15 rounded-[4px] p-6 sm:p-8 space-y-4">
              <p className="text-[15.5px] leading-[1.8] text-white/85 italic">
                “When we founded Hezii_P Forex Academy in 2022, our goal was never to build just
                another online course—it was to build a trusted institution where discipline,
                capital preservation, and real mentorship come first.”
              </p>
              <div className="text-[12px] font-mono text-emerald-300/85 bg-emerald-400/10 border border-emerald-400/25 rounded-[3px] px-3.5 py-2.5">
                [CEO’s Full Personal Message & Official Studio Photography slot prepared — drop in
                your final speech text and portraits anytime.]
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#062C1E] font-medium text-[13.5px] px-5 py-3 rounded-[3px] transition-colors"
              >
                Explore Our Curriculum
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/campus-tour"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white font-medium text-[13.5px] px-5 py-3 rounded-[3px] transition-colors"
              >
                See Our Campus Tour Movement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Meet The Team */}
      <section className="py-16 lg:py-24 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
                Leadership & Faculty
              </div>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[44px] text-[#062C1E] leading-[1.08]">
                Meet The Team
              </h2>
              <p className="mt-3 text-[15px] text-[#4A5D54]">
                Our executive leadership, trading instructors, operations desk, and creative media
                team dedicated to student success.
              </p>
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-[3px] text-[11.5px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-[#062C1E] text-white border-[#062C1E]'
                      : 'bg-white text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTeam.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-hidden flex flex-col"
              >
                {/* Professional Photo Slot */}
                <div
                  className={`h-48 bg-gradient-to-br ${member.accent} p-5 flex flex-col justify-between text-white`}
                >
                  <span className="self-start px-2.5 py-0.5 bg-white/15 backdrop-blur-sm text-emerald-200 text-[10px] font-mono uppercase tracking-widest rounded-[2px]">
                    {member.department}
                  </span>
                  <div className="h-16 w-16 rounded-full bg-white/15 border border-white/30 flex items-center justify-center font-serif text-[26px] text-white">
                    {member.initials}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[17px] font-semibold text-[#062C1E]">
                      {member.name}
                    </h3>
                    <div className="text-[12px] font-mono text-[#0D6B48] mt-0.5">
                      {member.role}
                    </div>
                    <p className="mt-3 text-[13px] text-[#4A5D54] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EDF2EE] flex items-center gap-1.5 text-[11px] font-mono text-[#4A5D54]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0D6B48]" />
                    <span>Hezii_P Official Faculty</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
