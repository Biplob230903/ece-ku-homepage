import { Target, Eye, Quote } from 'lucide-react'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import auditorium from '../assets/images/hero/hero-01-auditorium.jpg'

export default function About() {
  useMeta(
    'About',
    'Learn about the history, vision, and mission of the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="About the ECE Discipline"
        subtitle="Building a strong foundation in electronics and communication engineering since our founding, through teaching, research, and innovation."
      />

      {/* Overview */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-teal">
              Overview
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              A Discipline Built on Engineering Excellence
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
              <p>
                The Discipline of Electronics &amp; Communication Engineering (ECE) at Khulna
                University offers undergraduate and graduate education focused on electronics,
                communication systems, signal processing, and embedded technologies.
              </p>
              <p>
                Our curriculum combines rigorous theoretical foundations with extensive
                laboratory work, preparing graduates for careers in industry, research, and
                academia. Faculty members actively engage in research spanning wireless
                communication, VLSI design, biomedical signal processing, and renewable energy
                systems.
              </p>
              <p>
                Through modern laboratories, an active student community, and strong academic
                mentorship, the ECE Discipline continues to produce engineers equipped to address
                real-world technological challenges.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-elevated">
              <img
                src={auditorium}
                alt="Faculty and students of the ECE Discipline at a departmental event"
                className="h-[380px] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-neutral-50 py-20 dark:bg-primary-900 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading
            align="center"
            eyebrow="Our Purpose"
            title="Vision &amp; Mission"
            className="mx-auto max-w-2xl"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-primary-950">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                <Eye size={24} strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-neutral-900 dark:text-white">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                To be a leading center of excellence in electronics and communication engineering
                education and research, recognized nationally and internationally for producing
                skilled engineers and impactful research.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-primary-950">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
                <Target size={24} strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-neutral-900 dark:text-white">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                To deliver rigorous, industry-relevant education; foster a culture of research and
                innovation; and equip students with the technical and professional skills needed
                to excel in a rapidly evolving technological landscape.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chairperson's Message */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <Reveal className="relative mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-neutral-50 p-8 dark:border-white/10 dark:bg-primary-900 sm:p-12">
            <Quote size={36} className="text-accent-teal/30" aria-hidden="true" />
            <p className="mt-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-200 sm:text-xl">
              &ldquo;Our discipline remains committed to nurturing engineers who are not only
              technically proficient but also innovative problem-solvers ready to contribute to
              Bangladesh&rsquo;s technological progress. We take pride in the dedication of our
              faculty and the achievements of our students.&rdquo;
            </p>
            <div className="mt-6">
              <p className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                Chairperson
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Discipline of Electronics &amp; Communication Engineering, Khulna University
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
