import type { Metadata } from "next";
import { ArrowRight, Scale } from "lucide-react";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { BlogPagination } from "@/components/BlogPagination";
import { BlogSidebar } from "@/components/BlogSidebar";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { getBlogPostsPage, getBlogSidebarData } from "@/lib/cms";
import { getPracticeAreas } from "@/lib/legal-cms";
import { breadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Legal Blog",
  description:
    "Chaman Law Firm legal blog for property law guides, corporate law insights, dispute resolution notes, probate explainers, notary guidance and diaspora legal education.",
  path: "/resources/blog"
});

const legalGuideCollections = [
  {
    name: "Property, land and tenancy",
    links: [
      {
        href: "/resources/blog/how-does-the-land-use-act-affect-land-title",
        title: "How the Land Use Act affects land title"
      },
      {
        href: "/resources/blog/how-to-apply-for-certificate-of-occupancy-in-nigeria",
        title: "How to apply for certificate of occupancy in Nigeria"
      },
      {
        href: "/resources/blog/how-to-fix-mistakes-in-your-property-documents",
        title: "How to fix mistakes in your property documents"
      },
      {
        href: "/resources/blog/invest-in-land-banking-or-developed-estates",
        title: "Invest in land banking or developed estates"
      },
      {
        href: "/resources/blog/land-registration-system-in-nigeria",
        title: "Land registration system in Nigeria"
      },
      {
        href: "/resources/blog/land-use-act-1978",
        title: "Land use act 1978"
      },
      {
        href: "/resources/blog/laspppa-what-it-is-and-why-it-matters-in-lagos",
        title: "Lagos planning approvals and LASPPPA"
      },
      {
        href: "/resources/blog/legalimplicationsof-co-ownership-of-property",
        title: "Legal implications of co-owning property"
      },
      {
        href: "/resources/blog/legal-processes-of-transferring-property",
        title: "Legal processes of transferring property"
      },
      {
        href: "/resources/blog/powerful-steps-land-surveyors-contribute",
        title: "Powerful steps land surveyors contribute"
      },
      {
        href: "/resources/blog/proven-steps-on-land-allocation-and-ownership",
        title: "Proven steps on land allocation and ownership"
      },
      {
        href: "/resources/blog/recovery-of-premises",
        title: "Recovery of premises"
      },
      {
        href: "/resources/blog/roles-of-a-property-lawyer-in-real-estate",
        title: "Roles of a property lawyer in real estate"
      },
      {
        href: "/resources/blog/sharing-of-property-after-divorce-in-nigeria",
        title: "Sharing of property after divorce in Nigeria"
      },
      {
        href: "/resources/blog/strategies-to-handle-a-bad-tenant-legally",
        title: "Strategies to handle a bad tenant legally"
      },
      {
        href: "/resources/blog/the-basics-of-statutory-right-of-occupancy",
        title: "Statutory rights of occupancy"
      },
      {
        href: "/resources/blog/what-are-the-requirements-for-compulsory-acquisition-of-land-in-nigeria",
        title: "Requirements for compulsory land acquisition"
      }
    ]
  },
  {
    name: "Family, estates and probate",
    links: [
      {
        href: "/resources/blog/breach-of-promise-to-marriage-in-nigeria",
        title: "Breach of a promise to marry"
      },
      {
        href: "/resources/blog/complete-guide-to-probate-registry-in-lagos",
        title: "Complete guide to probate registry in Lagos"
      },
      {
        href: "/resources/blog/defenses-and-bars-to-a-petition-for-divorce-2",
        title: "Defences and bars to a divorce petition"
      },
      {
        href: "/resources/blog/legal-bonds-of-marriage-in-nigeria",
        title: "Legal bonds of marriage in Nigeria"
      },
      {
        href: "/resources/blog/mechanisms-for-the-childs-rights-act",
        title: "Mechanisms for the childs rights act"
      },
      {
        href: "/resources/blog/when-a-loved-one-dies-without-a-will",
        title: "What happens when a loved one dies intestate"
      }
    ]
  },
  {
    name: "Business, disputes and documentation",
    links: [
      {
        href: "/corporate-cac-legal-services-nigeria",
        title: "Corporate and CAC services in Nigeria"
      },
      {
        href: "/diaspora-legal-services-nigeria",
        title: "Legal services for Nigerians abroad"
      },
      {
        href: "/legal-consultation-lagos",
        title: "Legal consultations in Lagos"
      },
      {
        href: "/notary-apostille-document-legalisation-nigeria",
        title: "Notary and document legalisation services"
      },
      {
        href: "/resources/blog/abandonment-and-withdrew-of-court-action",
        title: "Withdrawal and abandonment of court actions"
      },
      {
        href: "/resources/blog/effects-of-exchange-of-contract",
        title: "Effects of exchange of contract"
      },
      {
        href: "/resources/blog/enhancing-nigerian-immigration-security",
        title: "Enhancing nigerian immigration security"
      },
      {
        href: "/resources/blog/how-to-notarize-a-document-in-nigeria",
        title: "How to notarize a document in Nigeria"
      },
      {
        href: "/resources/blog/how-to-review-personal-guarantees-in-a-business-loan",
        title: "How to review personal guarantees in a business loan"
      },
      {
        href: "/resources/blog/legal-pitfalls-in-debt-recovery",
        title: "Legal pitfalls in debt recovery"
      },
      {
        href: "/resources/blog/real-estate-taxes-in-nigeria-transactions",
        title: "Real estate taxes in Nigeria transactions"
      },
      {
        href: "/resources/blog/the-overall-list-of-federal-laws-in-nigeria",
        title: "Federal laws in Nigeria"
      },
      {
        href: "/resources/blog/what-is-the-process-of-obtaining-a-c-of-o",
        title: "What is the process of obtaining a c of o"
      }
    ]
  }
];

type PageProps = {
  searchParams: Promise<{ page?: string; search?: string; category?: string }>;
};

export default async function LegalBlogPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const requestedPage = Number.parseInt(query.page || "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const search = query.search?.trim();
  const category = query.category?.trim();
  const [result, sidebar, practiceAreas] = await Promise.all([
    getBlogPostsPage({ page, pageSize: 9, search, categorySlug: category }),
    getBlogSidebarData(),
    getPracticeAreas()
  ]);

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Blog", path: "/resources/blog" }
        ])}
      />
      <PageHero
        eyebrow="Legal Blog"
        title="Practical legal insight for safer decisions"
        description="Explore legal articles on property, business, disputes, estates, documentation, immigration, family law and diaspora client needs."
        cta={{ label: "Book Consultation", href: "/consultation" }}
      />

      <section className="bg-luxuryBlack py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <SectionHeader
                eyebrow={search ? "Search Results" : category ? "Filtered Articles" : "Latest Articles"}
                title={search ? `Results for “${search}”` : "Legal guidance from the Chaman Law Firm knowledge desk"}
                description={`${result.total} published article${result.total === 1 ? "" : "s"} available in this view.`}
              />
              {result.posts.length ? (
                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {result.posts.map((post) => <BlogCard key={post.slug} post={post} />)}
                </div>
              ) : (
                <div className="mt-10 rounded-lg border border-royalGold/18 bg-charcoal p-8 text-sm leading-7 text-ivory/68">
                  No articles match your current selection. Try another topic or browse our other legal resources.
                </div>
              )}
              <BlogPagination
                basePath="/resources/blog"
                currentPage={result.page}
                totalPages={result.totalPages}
                search={search}
                category={category}
              />
            </div>
            <BlogSidebar {...sidebar} search={search} />
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Legal Topics"
            title="Explore insight by legal service"
            description="Practice-area clusters create clear internal pathways between legal education, relevant services and consultation."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {practiceAreas.map((area) => (
              <article key={area.slug} className="rounded-lg border border-royalGold/16 bg-luxuryBlack p-6">
                <Scale className="text-royalGold" />
                <h2 className="mt-5 font-heading text-2xl font-semibold text-ivory">{area.title}</h2>
                <p className="mt-3 text-sm leading-7 text-ivory/68">{area.summary}</p>
                <Link href={`/practice-areas/${area.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-royalGold hover:text-champagne">
                  View practice area <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-luxuryBlack py-16" aria-labelledby="legal-guides-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="legal-guides-heading" className="font-heading text-3xl font-semibold text-ivory">
            Legal guides by topic
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {legalGuideCollections.map(({ name, links }) => (
              <div key={name}>
                <h3 className="font-heading text-xl font-semibold text-ivory">{name}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                  {links.map(({ href, title }) => (
                    <li key={href}>
                      <Link href={href} className="text-royalGold underline underline-offset-4 hover:text-champagne">
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ConsultationCTA source="Legal blog page" />
    </main>
  );
}
