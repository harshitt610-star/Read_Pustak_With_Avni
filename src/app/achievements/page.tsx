import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  Award,
  Sparkles,
  BookOpen,
  Heart,
  Users,
  CheckCircle2,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { partnersData } from "@/data/partners";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Literary Honors & Recognition in Lucknow, UP | Read Pustak with Avni",
  description:
    "Explore verified literary honors of young author Avni Chaturvedi: 'उत्तर प्रदेश की बात' Mahasangam Honoree, Lucknow Book Fair 2026 Speaker, and SRMU literary partner.",
  alternates: {
    canonical: "https://www.readpustakwithavni.com/achievements",
  },
  openGraph: {
    title: "Achievements & Recognition | Read Pustak with Avni",
    description:
      "Honors and social impact by young author Avni Chaturvedi and Read Pustak Publications across Uttar Pradesh.",
    url: "https://www.readpustakwithavni.com/achievements",
    images: [
      {
        url: "/images/achievements/up-ki-baat-award.jpg",
        width: 1200,
        height: 630,
        alt: "'उत्तर प्रदेश की बात' Mahasangam Honoree Avni Chaturvedi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Achievements & Honors | Read Pustak with Avni",
    description:
      "Verified literary milestones and institutional honors of young author Avni Chaturvedi.",
    images: ["/images/achievements/up-ki-baat-award.jpg"],
  },
};

export default function AchievementsPage() {
  return (
    <div className="flex flex-col gap-16 lg:gap-24 py-6 sm:py-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Achievements", url: "/achievements" },
        ]}
      />
      {/* 1. HERO INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-b from-white to-[#FAF0FF]/50 rounded-2xl border border-border/80 shadow-editorial p-6 sm:p-12 lg:p-16 flex flex-col gap-6">
          <SectionHeading
            as="h1"
            eyebrow="Milestones &amp; Outreach"
            title="Celebrating Creativity, Inspiring Change"
            subtitle="“Literature achieves its highest purpose when it touches lives and nurtures community.”"
          />

          <p className="font-sans text-sm sm:text-base text-charcoal leading-relaxed max-w-3xl">
            At <strong>Read Pustak with Avni</strong>, our achievements reflect
            more than publication milestones. They represent hands joined in
            community classrooms, young girls finding their voice through
            storybooks, and open-air reading circles where literature becomes a
            shared spark of joy and human dignity.
          </p>
        </div>
      </section>

      {/* 1.5 A MEMORABLE LITERARY MEETING — HON'BLE DEPUTY CM & SMT. NAMRATA PATHAK JI */}
      <section id="memorable-literary-meeting" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full scroll-mt-24">
        <div className="bg-gradient-to-br from-[#FFF9F1] via-white to-[#FAF0FF]/60 rounded-2xl sm:rounded-3xl border-2 border-gold/50 shadow-editorial p-6 sm:p-10 lg:p-12 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-primary text-xs font-sans font-bold uppercase tracking-wider self-start">
              <Sparkles className="w-3.5 h-3.5 text-gold fill-gold" />
              <span>A Moment of Pride for Read Pustak with Avni Publishing</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-primary tracking-tight">
              A Memorable Literary Meeting
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-gold font-medium">
              “A moment to cherish. A blessing to remember. An inspiration to keep writing!”
            </p>
          </div>

          {/* 3-Photo Responsive Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Photo 1: Avni with Deputy CM */}
            <article className="bg-white rounded-2xl border border-border/80 shadow-xs overflow-hidden flex flex-col group">
              <div className="relative aspect-[3/4] w-full bg-ivory-warm overflow-hidden">
                <Image
                  src="/images/achievements/deputy-cm-brajesh-pathak-meeting-1.jpg"
                  alt="Young author Avni Chaturvedi presenting her five authored books to Hon'ble Deputy CM of Uttar Pradesh Shri Brajesh Pathak Ji"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-gold text-[11px] font-sans font-bold shadow-sm">
                    Avni with Deputy CM
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <h3 className="font-serif text-base font-bold text-primary">
                  A Moment of Pride
                </h3>
                <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                  Presenting all five authored books to Hon&apos;ble Deputy Chief Minister Shri Brajesh Pathak Ji on 7 December 2026.
                </p>
              </div>
            </article>

            {/* Photo 2: Presenting the Books */}
            <article className="bg-white rounded-2xl border border-border/80 shadow-xs overflow-hidden flex flex-col group">
              <div className="relative aspect-[3/4] w-full bg-ivory-warm overflow-hidden">
                <Image
                  src="/images/achievements/deputy-cm-brajesh-pathak-meeting-2.jpg"
                  alt="Shri Brajesh Pathak Ji receiving Avni Chaturvedi's published books including My Little Squirrel and Incredible Bharat"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-gold text-[11px] font-sans font-bold shadow-sm">
                    Five Books Presented
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <h3 className="font-serif text-base font-bold text-primary">
                  Warm Wishes &amp; Encouragement
                </h3>
                <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                  Receiving blessings, appreciation, and warm wishes for Read Pustak with Avni Publishing.
                </p>
              </div>
            </article>

            {/* Photo 3: Avni with Namrata Pathak Ji */}
            <article className="bg-white rounded-2xl border border-border/80 shadow-xs overflow-hidden flex flex-col group">
              <div className="relative aspect-[3/4] w-full bg-ivory-warm overflow-hidden">
                <Image
                  src="/images/achievements/namrata-pathak-my-little-squirrel.jpg"
                  alt="Young author Avni Chaturvedi presenting her book My Little Squirrel to Smt. Namrata Pathak Ji"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-gold text-[11px] font-sans font-bold shadow-sm">
                    Avni with Namrata Pathak Ji
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <h3 className="font-serif text-base font-bold text-primary">
                  Grace, Blessings &amp; Inspiration
                </h3>
                <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                  Presenting <em>My Little Squirrel</em> to Smt. Namrata Pathak Ji and receiving her kind words of encouragement.
                </p>
              </div>
            </article>
          </div>

          {/* Two-Column Story Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gold/30 p-6 flex flex-col gap-3 shadow-xs">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-gold">
                Meeting Hon&apos;ble Deputy CM Shri Brajesh Pathak Ji
              </span>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                A truly memorable and proud moment for <strong>Read Pustak with Avni Publishing</strong>! Young author <strong>Avni Chaturvedi</strong> had the wonderful opportunity to meet the Hon&apos;ble Deputy Chief Minister of Uttar Pradesh, <strong>Shri Brajesh Pathak Ji</strong>, and <strong>Smt. Namrata Pathak Ji</strong>.
              </p>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                During this special meeting, Avni had the privilege of presenting her five authored books and receiving their blessings, encouragement, and warm wishes. At Read Pustak with Avni Publishing, we believe that every book carries a story, every author has a dream, and every word has the power to inspire.
              </p>
              <span className="font-serif italic text-xs text-primary font-semibold pt-1">
                — Team Read Pustak with Avni
              </span>
            </div>

            <div className="bg-lavender/50 rounded-2xl border border-primary/15 p-6 flex flex-col gap-3 shadow-xs">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-primary">
                🌸 A Moment of Pride &amp; Recognition — Smt. Namrata Pathak Ji
              </span>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Young author <strong>Avni Chaturvedi</strong> had the honour of presenting her book <em>My Little Squirrel</em> to <strong>Smt. Namrata Pathak Ji</strong>.
              </p>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                We are truly grateful for her kind appreciation and encouraging words for Avni&apos;s literary journey, which began at the age of just 10. Her recognition inspires us to continue nurturing young writers and spreading the joy of reading and writing. Thank you for your encouragement and best wishes!
              </p>
              <span className="font-serif italic text-xs text-primary font-semibold pt-1">
                — Read Pustak with Avni Publishing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED LITERARY ACHIEVEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Author Honors"
            title="Literary Milestones &amp; Creative Activities"
            subtitle="Key milestones achieved by young author Avni Chaturvedi"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <BookOpen className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Published Author of Five Books
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Authored and published five distinct works: <em>Emma Finds Her Solution</em> (2023), <em>The Panch Tatva Tales</em> (2025), <em>Ancient Answers for Modern Problems</em> (2026), <em>Incredible Bharat</em> (2026), and <em>My Little Squirrel</em> (2026).
              </p>
            </div>

            {/* 2 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <Calendar className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Began Writing at Age 10
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Demonstrated an early authorial voice, drafting journals, moral fables, and characters that formed the foundation for her published books.
              </p>
            </div>

            {/* 3 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <Award className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Lucknow Book Fair 2026 Speaker
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Invited as a youth author speaker to discuss reading habits, storytelling craft, and the creative empowerment of young students.
              </p>
            </div>

            {/* 4 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Theatre Programme Contributor
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Active involvement in dramatic performances and stage acting, enriching spoken dialogue and emotional empathy in her written narratives.
              </p>
            </div>

            {/* 5 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <Users className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Model United Nations Delegate
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Representing youth perspectives on global matters, sharpening analytical debate, cultural awareness, and critical inquiry.
              </p>
            </div>

            {/* 6 */}
            <div className="bg-white rounded-xl border border-border/80 shadow-editorial p-6 flex flex-col gap-3 hover:shadow-editorial-hover transition-all">
              <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-primary">
                <Heart className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                Literary Mentorship &amp; Outreach
              </h3>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Conducting reading and writing circles for younger peers and children from under-resourced community backgrounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL IMPACT INITIATIVES & PARTNERS */}
      <section id="social-impact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Community Literacy"
            title="Social Impact &amp; Grassroots Partnerships"
            subtitle="Bringing books and creative workshops directly to children who need them most"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {partnersData.map((partner) => (
              <article
                key={partner.id}
                className="bg-white rounded-2xl border border-border/80 shadow-editorial hover:shadow-editorial-hover transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Photo container */}
                <div className="relative aspect-[16/11] w-full bg-ivory-warm overflow-hidden">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-gold text-xs font-sans font-semibold">
                      {partner.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                      {partner.name}
                    </h3>
                    <p className="font-sans text-sm text-charcoal leading-relaxed">
                      {partner.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/80 flex flex-col gap-2">
                    <span className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                      Key Activities:
                    </span>
                    <ul className="flex flex-col gap-1.5 font-sans text-xs text-charcoal">
                      {partner.initiatives.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING IMPACT NOTE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-primary text-white rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center gap-4 border border-gold/40 shadow-editorial">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gold">
            Support Our Community Book Drives
          </h3>
          <p className="font-sans text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
            If your organization, school, or shelter would like to partner with
            Read Pustak with Avni for storytelling circles or book donations, we
            would love to connect.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-gold text-primary font-sans text-sm font-bold hover:bg-gold-light transition-colors inline-flex items-center gap-2"
            >
              <span>Connect for Social Impact</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

