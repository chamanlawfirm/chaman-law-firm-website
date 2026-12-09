import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Globe2,
  MessageCircle,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { JsonLd } from "@/components/JsonLd";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { SectionHeader } from "@/components/SectionHeader";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { professionalMemberships, keyDifferentiators } from "@/data/resources";
import { targetAudiences } from "@/data/site-content";
import {
  getDownloads,
  getHomepageContent,
  getLawyers,
  getMediaItems,
  getPracticeAreas,
  getTestimonials
} from "@/lib/legal-cms";
import { siteConfig } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, legalServiceSchema } from "@/lib/schema";
import { globalFaqs } from "@/data/site-content";

export const metadata: Metadata = createMetadata({
  title: "Law Firm in Lagos, Nigeria | Chaman Law Firm",
  description:
    "Chaman Law Firm is a law firm in Ikeja, Lagos, advising on property and real estate law, corporate transactions, litigation, debt recovery, probate, family law and legal matters across Nigeria.",
  image: "https://cdn.sanity.io/images/eeuefmhu/production/0c4c13e4f91dc2199ca2e839baa02750d55c8131-1536x864.webp?w=1200&fm=jpg&q=85",
  path: "/"
});

const trustIcons = [ShieldCheck, BriefcaseBusiness, Globe2, Scale];

export default async function HomePage() {
  const [home, practiceAreas, lawyers, downloads, media, testimonials] = await Promise.all([
    getHomepageContent(),
    getPracticeAreas(),
    getLawyers(),
    getDownloads(),
    getMediaItems(),
    getTestimonials()
  ]);
  const managingPartner = lawyers.find((lawyer) => lawyer.slug === "charles-chukwuma-nkwoka");

  return (
    <main>
      <JsonLd
        data={[
          legalServiceSchema(),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqSchema(globalFaqs)
        ]}
      />
      <section className="relative overflow-hidden bg-luxuryBlack lg:grid lg:min-h-[76svh] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
        <div className="relative aspect-video w-full lg:order-2">
          <Image
            src="https://cdn.sanity.io/images/eeuefmhu/production/0c4c13e4f91dc2199ca2e839baa02750d55c8131-1536x864.webp"
            alt="Chaman Law Firm legal team in barristers’ attire"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 pb-12 pt-8 sm:px-6 lg:order-1 lg:px-10 lg:py-16">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-royalGold">{home.hero.eyebrow}</p>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-ivory sm:text-5xl lg:text-5xl">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-3xl font-display text-2xl leading-9 text-champagne">{home.hero.tagline}</p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-ivory/78">{home.hero.copy}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-royalGold px-6 py-3 text-sm font-bold text-luxuryBlack transition hover:bg-champagne"
              >
                {home.hero.primaryCta}
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/practice-areas"
                className="inline-flex items-center justify-center rounded-full border border-royalGold/40 px-6 py-3 text-sm font-bold text-royalGold transition hover:bg-royalGold hover:text-luxuryBlack"
              >
                {home.hero.secondaryCta}
              </Link>
              <a
                href={`tel:${siteConfig.phones[0]}`}
                className="inline-flex items-center justify-center rounded-full border border-ivory/20 px-6 py-3 text-sm font-bold text-ivory transition hover:border-royalGold hover:text-royalGold"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightGray text-ink">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {home.trustIndicators.map((item, index) => {
            const Icon = trustIcons[index % trustIcons.length];
            return (
              <div key={item.title} className="border-l border-royalGold/40 pl-5">
                <Icon className="text-royalGold" size={22} />
                <h2 className="mt-3 font-heading text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-luxuryBlack py-12">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {home.stats.map((item) => (
            <div key={item.label} className="rounded-lg border border-royalGold/16 bg-charcoal p-6">
              <p className="font-heading text-3xl font-semibold text-royalGold">{item.value}</p>
              <p className="mt-2 text-sm text-ivory/66">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-luxuryBlack py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Core Practice Areas"
              title="Legal services built around high-value client decisions"
              description="Explore our legal services and find guidance on transactions, disputes, documentation and representation suited to your circumstances."
            />
            <Link href="/practice-areas" className="inline-flex items-center gap-2 text-sm font-bold text-royalGold hover:text-champagne">
              View all practice areas <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {practiceAreas.map((area) => (
              <PracticeAreaCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lightGray py-16 text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-darkGold">Signature Expertise</p>
            <h2 className="mt-3 font-heading text-4xl font-semibold leading-tight">{home.signatureExpertise.title}</h2>
            <p className="mt-5 text-base leading-8 text-ink/72">{home.signatureExpertise.copy}</p>
            <Link href="/property-lawyers-nigeria" className="mt-5 inline-flex items-center gap-2 font-bold text-ink underline decoration-royalGold underline-offset-4">Find a property lawyer by location <ArrowRight size={17}/></Link>
            <div className="mt-8">
              <WhatsAppCTA message="Hello Chaman Law Firm, I need legal support for a property, business, or diaspora matter." />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {home.signatureExpertise.points.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-lg border border-ink/10 bg-white p-5">
                <CheckCircle2 className="mt-1 shrink-0 text-royalGold" size={19} />
                <span className="text-sm font-semibold leading-6 text-ink/78">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader
            eyebrow="Diaspora Legal Services"
            title={home.diasporaServices.title}
            description={home.diasporaServices.copy}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {home.diasporaServices.points.map((point) => (
              <div key={point} className="rounded-lg border border-royalGold/16 bg-luxuryBlack p-5">
                <Globe2 className="text-royalGold" />
                <p className="mt-4 text-sm font-semibold leading-7 text-ivory/76">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-luxuryBlack py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <SectionHeader
            eyebrow="Client Journey"
            title="A clear path from first enquiry to legal action"
            description="Tell us about your legal concern and share relevant documents. We will discuss the consultation process and the assistance the firm may provide."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {home.clientJourney.map((step, index) => (
              <div key={step} className="rounded-lg border border-royalGold/16 bg-charcoal p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-royalGold text-sm font-bold text-luxuryBlack">
                  {index + 1}
                </span>
                <p className="mt-5 text-base font-semibold leading-7 text-ivory">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lightGray py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Who We Serve"
            title="Legal support for individuals, families and businesses"
            description="We assist clients in Nigeria and abroad with property transactions, business matters, disputes and private-client legal concerns."
            tone="light"
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {targetAudiences.map((audience) => (
              <div key={audience} className="rounded-lg border border-ink/10 bg-white p-4 text-sm font-semibold text-ink/75">
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-luxuryBlack py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          {managingPartner ? (
            <>
              <div className="relative min-h-[460px] overflow-hidden rounded-lg border border-royalGold/16">
                <Image
                  src={managingPartner.image}
                  alt={managingPartner.name}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-royalGold">Managing Partner</p>
                <h2 className="mt-3 font-heading text-4xl font-semibold leading-tight text-ivory">{managingPartner.name}</h2>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-champagne">{managingPartner.position}</p>
                <p className="mt-5 text-base leading-8 text-ivory/72">{managingPartner.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {managingPartner.credentials.map((credential) => (
                    <span key={credential} className="rounded-full border border-royalGold/22 px-3 py-1 text-xs font-semibold text-royalGold">
                      {credential}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-7 text-ivory/68">{managingPartner.philosophy}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/lawyers/${managingPartner.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-royalGold px-6 py-3 text-sm font-bold text-luxuryBlack transition hover:bg-champagne"
                  >
                    View Profile <ArrowRight size={17} />
                  </Link>
                  <Link
                    href="/lawyers"
                    className="inline-flex items-center justify-center rounded-full border border-royalGold/35 px-6 py-3 text-sm font-bold text-royalGold transition hover:bg-royalGold hover:text-luxuryBlack"
                  >
                    Meet the Team
                  </Link>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>

      <section className="bg-lightGray py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Resources, Downloads, Media and News"
            title="Legal insights and practical resources"
            description="Explore Nigerian legal guidance, helpful checklists and developments affecting property, business and personal matters."
            tone="light"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-lg border border-ink/10 bg-white p-6">
              <FileText className="text-royalGold" />
              <h3 className="mt-4 font-heading text-2xl font-semibold">Download Centre</h3>
              <div className="mt-5 space-y-4">
                {downloads.slice(0, 3).map((resource) => (
                  <Link key={resource.slug} href="/resources/downloads" className="block border-b border-ink/10 pb-4 last:border-0 last:pb-0">
                    <p className="font-semibold text-ink">{resource.title}</p>
                    <p className="mt-2 text-sm leading-6 text-ink/65">{resource.description}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white p-6">
              <MessageCircle className="text-royalGold" />
              <h3 className="mt-4 font-heading text-2xl font-semibold">Media Centre</h3>
              <div className="mt-5 space-y-4">
                {media.slice(0, 3).map((item) => (
                  <Link key={item.slug} href="/media" className="block rounded-md border border-ink/10 p-4 transition hover:border-royalGold/55">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-darkGold">{item.type}</p>
                    <p className="mt-2 font-semibold text-ink">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-ink/65">{item.description}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white p-6">
              <Award className="text-royalGold" />
              <h3 className="mt-4 font-heading text-2xl font-semibold">Professional Affiliations and Experience</h3>
              <div className="mt-5 space-y-3">
                {[...professionalMemberships.slice(0, 4), ...keyDifferentiators.slice(0, 3)].map((item) => (
                  <p key={item} className="flex gap-2 text-sm leading-6 text-ink/70">
                    <CheckCircle2 className="mt-1 shrink-0 text-royalGold" size={15} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="bg-charcoal py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Client Feedback" title="What our clients say" description="Feedback shared with permission by clients who have engaged the firm." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {testimonials.slice(0, 4).map((testimonial) => (
                <article key={`${testimonial.clientName}-${testimonial.practiceArea}`} className="rounded-lg border border-royalGold/16 bg-luxuryBlack p-6">
                  <p className="text-sm leading-7 text-ivory/72">&ldquo;{testimonial.review}&rdquo;</p>
                  <p className="mt-5 font-semibold text-ivory">{testimonial.clientName}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-royalGold">{testimonial.practiceArea}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-lightGray py-16 text-ink" aria-labelledby="lagos-law-firm-office-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-darkGold">Our Nigerian offices</p>
              <h2 id="lagos-law-firm-office-heading" className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Law firm in Lagos, with an office in Ogun State</h2>
              <p className="mt-5 text-base leading-8 text-ink/75">Chaman Law Firm advises clients from its Ikeja office in Lagos and its Arepo office in Ogun State. Whether you need guidance on a property purchase, a commercial agreement, a dispute or an estate matter, our team can explain the legal steps appropriate to your circumstances.</p>
              <p className="mt-4 text-sm leading-7 text-ink/70">Our Lagos office is at 115 Obafemi Awolowo Way, Allen Junction, Ikeja. Our Ogun State office is at 5 Olalekan Ogunjobi Street, Havana Estate, Arepo. Please arrange an appointment before visiting.</p>
              <Link href="/consultation" className="mt-6 inline-flex items-center gap-2 rounded-full bg-luxuryBlack px-6 py-3 text-sm font-bold text-ivory transition hover:bg-charcoal">Arrange a legal consultation <ArrowRight size={16}/></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/lawyer-in-ikeja" className="group overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition hover:border-royalGold">
                <div className="relative h-40"><Image src="/images/firm/firm-office-team.jpg" alt="Chaman Law Firm team in a professional office setting" fill sizes="(min-width: 1024px) 230px, 50vw" className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" /></div>
                <div className="p-5"><h3 className="font-heading text-xl font-semibold">Ikeja, Lagos</h3><p className="mt-2 text-sm leading-6 text-ink/70">Legal advice and consultation at our Lagos office.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink">View Ikeja office <ArrowRight size={15}/></span></div>
              </Link>
              <Link href="/law-firm-in-arepo" className="group overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition hover:border-royalGold">
                <div className="relative h-40"><Image src="/images/firm/firm-team.jpg" alt="Chaman Law Firm legal team" fill sizes="(min-width: 1024px) 230px, 50vw" className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" /></div>
                <div className="p-5"><h3 className="font-heading text-xl font-semibold">Arepo, Ogun State</h3><p className="mt-2 text-sm leading-6 text-ink/70">Property, tenancy, business and estate-related legal assistance.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink">View Arepo office <ArrowRight size={15}/></span></div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA source="Homepage" />

      <section className="bg-lightGray py-14 text-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-darkGold">Newsletter</p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">Legal insights for property, business, disputes, probate and diaspora clients</h2>
          </div>
          <Link
            href="/resources"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-bold text-ink transition hover:border-darkGold hover:text-darkGold"
          >
            Browse Resources <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
