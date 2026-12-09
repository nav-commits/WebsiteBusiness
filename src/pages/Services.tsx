import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "../components/Button";
import { Tabs } from "../components/Tabs";
import { Card } from "../components/Card";
import PackageFinder from "../components/PackageFinder";
import WebsiteCapabilities from "../components/WebsiteCapabilities";

import { services } from "../data/data";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Services = () => {
  const [activeTab, setActiveTab] =
    useState<"packages" | "care">("packages");

  const audit = services.find((s) => s.category === "audit");
  const packages = services.filter((s) => s.category === "package");
  const care = services.filter((s) => s.category === "care");

  const getData = () => {
    if (activeTab === "packages") return packages;
    return care;
  };

  return (
    <>
      <Helmet>
        <title>Toronto Web Design Services & Pricing | Nav Web Design</title>
        <meta
          name="description"
          content="Explore transparent Toronto web design services and pricing for lawyers, contractors, consultants, healthcare providers, and established service businesses."
        />
        <link rel="canonical" href="https://navwebdesign.com/services" />
      </Helmet>

      <div className="pt-24 lg:pt-28">

        {/* ================= HERO ================= */}
        <motion.section
          className="page-hero py-20 text-center text-white md:py-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="max-w-5xl mx-auto px-6"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-extrabold mb-6"
              variants={fadeInUp}
            >
              Toronto Web Design Services Built for Trust & Growth
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-indigo-200 mb-10 leading-relaxed"
              variants={fadeInUp}
            >
              Transparent website design packages and pricing for Toronto <Link className="underline" to="/industries/lawyers">lawyers</Link>, <Link className="underline" to="/industries/contractors">contractors</Link>, <Link className="underline" to="/industries/consultants">consultants</Link>, <Link className="underline" to="/industries/healthcare">healthcare providers</Link>, and service businesses that need credibility and more qualified inquiries.
            </motion.p>

            <Button
              to="/contact"
              className="px-8 py-4"
            >
              Discuss Your Website Project
            </Button>

            <nav aria-label="Explore services" className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a href="#pricing" onClick={() => setActiveTab("packages")} className="rounded-xl border border-white/50 px-5 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                View Website Packages — from $1,200 CAD
              </a>
              <a href="#pricing" onClick={() => setActiveTab("care")} className="rounded-xl border border-white/50 px-5 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                View Care Plans — from $49 CAD/month
              </a>
              <a href="#website-audit" className="rounded-xl border border-white/50 px-5 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Website Audit — $100 CAD / 60 minutes
              </a>
            </nav>

            <p className="text-sm text-indigo-200 mt-6">
              Serving Toronto, Brampton, Mississauga & surrounding GTA regions.
            </p>
          </motion.div>
        </motion.section>

        <section className="mx-auto max-w-5xl px-6 py-12" aria-labelledby="existing-website-services">
          <h2 id="existing-website-services" className="text-3xl font-bold mb-4">Improve the website you already have</h2>
          <p className="text-gray-600 mb-6">A complete redesign is not always necessary. I review your platform, existing code, and priorities before agreeing a focused project. I only take on technologies I can confidently support.</p>
          <div className="space-y-4">
            {[
              ['Website Optimization & Fixes', 'Slow pages, awkward mobile layouts, broken forms, or confusing navigation can make it harder to contact you. I can assess and fix agreed issues, improve service pages, and simplify the inquiry journey.'],
              ['Website SEO & Technical Optimization', 'Help search engines understand your website through scoped keyword research, page titles, headings, internal links, service content, crawlability, sitemaps, canonicals, structured data, and Search Console analysis. Relevant geographic terms can be included naturally.'],
              ['Custom Web Development & Integrations', 'Practical frontend and backend development for custom forms, APIs, booking tools, database-driven features, calculators, or website-related workflows. Feasibility, access, security requirements, and third-party costs are assessed before a quote.'],
            ].map(([title, description]) => <details key={title} className="surface-card p-6"><summary className="cursor-pointer font-bold text-lg">{title} — Request a Quote</summary><p className="mt-4 text-gray-600">{description}</p><p className="my-4 text-sm text-gray-600">These are examples, not a bundled checklist. Deliverables, supported platform, price in CAD, and timeline are agreed before work begins.</p><Button to={`/contact?service=${encodeURIComponent(title)}`} variant="secondary" className="px-5 py-3">Discuss This Service</Button></details>)}
          </div>
          <p className="mt-6 text-sm text-gray-600">Website SEO does not include Google Business Profile or Maps management, citations, review management, backlink campaigns, or guaranteed rankings, traffic, or inquiries. Any ongoing work needs its own scoped proposal.</p>
        </section>

        {/* ================= TABS ================= */}
        <motion.section
          id="pricing"
          className="mx-auto mt-12 max-w-5xl scroll-mt-28 px-4 text-center sm:px-6 lg:px-8"
          initial={fadeInUp.hidden}
          whileInView={fadeInUp.visible}
          viewport={{ once: true }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5e17eb] mb-3">
            Transparent pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {activeTab === "packages" ? "Compare website packages" : "Compare monthly care plans"}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-8">
            {activeTab === "packages"
              ? "For a new website or redesign. Compare page limits, features, and timelines below. Monthly care is optional and priced separately."
              : "For ongoing support after launch. Compare monthly time allowances below. Care plans do not include a new website build."}
          </p>
          <Tabs
            options={[
              { label: "Website Packages", value: "packages" },
              { label: "Care Plans", value: "care" },
            ]}
            selected={activeTab}
            onChange={(value) =>
              setActiveTab(value as "packages" | "care")
            }
          />
          <p className="mt-6 text-sm text-gray-600">
            All prices are in Canadian dollars. Website prices are starting prices or ranges for the scope listed. Final pricing, deliverables, and timelines are confirmed in your proposal before work begins. Applicable taxes and third-party costs are identified separately.
          </p>
          {activeTab === "care" && (
            <p className="mt-4 mx-auto max-w-3xl rounded-xl bg-indigo-50 p-4 text-sm text-gray-700">
              Care plans have an agreed monthly work allowance, not unlimited edits.
              Included tasks, response times, backup arrangements, and recurring costs
              are confirmed in your care agreement. Additional work is quoted before it begins.
            </p>
          )}
        </motion.section>

        {/* ================= PACKAGES / CARE GRID ================= */}
        <motion.section
          className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={fadeInUp.hidden}
          whileInView={fadeInUp.visible}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getData().map((pkg, i) => {
              const isPremium =
                pkg.title === "Lead Generation Website (Most Popular)";

              return (
                <motion.div
                  key={pkg.title}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="h-full"
                >
               <Card
  className={`premium-card flex flex-col h-full p-8 ${
    isPremium
      ? "border-4 border-[#5e17eb] bg-white shadow-xl"
      : "border border-gray-200 bg-white shadow-sm"
  }`}
>
  {isPremium && (
    <div className="mb-4 inline-block rounded-full bg-[#5e17eb] px-4 py-2 text-xs font-bold text-white">
      ⭐ MOST POPULAR
    </div>
  )}

  <div className="inline-block mb-4 text-xs font-bold px-4 py-2 rounded-full bg-gray-100 text-gray-900">
    {pkg.tagline}
  </div>

  <h3 className="text-2xl font-bold text-gray-900 mb-2">
    {pkg.title}
  </h3>

  <p className="text-4xl font-extrabold text-[#5e17eb] mb-8">
    {pkg.price}
  </p>

  {pkg.outcome && (
    <div className="mb-7 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Expected outcome</p>
      <p className="text-sm leading-relaxed text-gray-700">{pkg.outcome}</p>
    </div>
  )}

  {/* Key features stay visible for quick comparison. */}

  <ul className="space-y-3 mb-6">
    {pkg.features.slice(0, 5).map((feature, idx) => (
      <li key={idx} className="flex items-start">
        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
        <span className="text-gray-600 text-sm">
          {feature}
        </span>
      </li>
    ))}
  </ul>

  {/* Timeline */}

  {pkg.timeline && (
    <>
      <div className="border-t my-6" />

      <h4 className="font-semibold text-gray-900 mb-1">
        Timeline
      </h4>

      <p className="text-sm text-gray-600">
        {pkg.timeline}
      </p>
    </>
  )}

  {/* Best For */}

  {pkg.bestFor && (
    <>
      <div className="border-t my-6" />

      <h4 className="font-semibold text-gray-900 mb-2">
        Best For
      </h4>

      <p className="text-sm text-gray-600">
        {pkg.bestFor}
      </p>
    </>
  )}

  {/* Secondary details expand in place instead of lengthening every card. */}
  {(pkg.features.length > 5 || pkg.clientProvides || pkg.notIdealFor || pkg.note) && (
    <details data-analytics="package-details" data-package={pkg.title} className="group mt-6 rounded-xl border border-indigo-100 bg-indigo-50/50 open:bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#5e17eb] transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5e17eb] [&::-webkit-details-marker]:hidden">
        <span>
          <span className="group-open:hidden">See everything included</span>
          <span className="hidden group-open:inline">Hide package details</span>
        </span>
        <ChevronDown className="h-4 w-4 flex-shrink-0 transition-transform duration-200 group-open:rotate-180" />
      </summary>

      <div className="border-t border-indigo-100 px-4 py-5">
        {pkg.features.length > 5 && (
          <div className="mb-5">
            <h4 className="font-semibold text-gray-900 mb-3">Additional features</h4>
            <ul className="space-y-2">
              {pkg.features.slice(5).map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {pkg.clientProvides && (
          <div className="mb-5">
            <h4 className="font-semibold text-gray-900 mb-3">What I’ll need from you</h4>
            <ul className="space-y-2">
              {pkg.clientProvides.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-indigo-600 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {pkg.notIdealFor && (
          <div className="rounded-lg bg-gray-50 p-4">
            <h4 className="font-semibold text-gray-900 mb-1">Not ideal for</h4>
            <p className="text-sm text-gray-600">{pkg.notIdealFor}</p>
          </div>
        )}

        {pkg.note && (
          <p className="text-xs text-gray-500 mt-4 italic">{pkg.note}</p>
        )}
      </div>
    </details>
  )}

  {/* CTA */}

{/* CTA */}
<div className="mt-auto pt-8">
  <Button
    to="/contact"
    variant="secondary"
    className="w-full py-3"
    arrow
  >
    Discuss This Package
  </Button>
</div>
</Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ================= STRATEGY CONSULTATION ================= */}
        {audit && (
          <motion.section
            id="website-audit"
            className="max-w-5xl mx-auto scroll-mt-28 px-4 my-20 sm:px-6 lg:px-8"
            initial={fadeInUp.hidden}
            whileInView={fadeInUp.visible}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">

              {/* background accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-80" />

              <div className="relative p-8 md:p-10 text-center">

                {/* badge */}
                <div className="inline-block mb-4 rounded-full bg-indigo-600 px-4 py-1 text-xs font-bold text-white tracking-wide">
                  WEBSITE AUDIT & STRATEGY SESSION
                </div>

                {/* title */}
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3 leading-tight">
                  {audit.title}
                </h2>

                {/* tagline */}
                <p className="text-base md:text-lg text-gray-600 max-w-xl mx-auto mb-5">
                  {audit.tagline}
                </p>

                {/* price */}
                <div className="text-2xl md:text-3xl font-bold text-indigo-600 mb-6">
                  {audit.price}
                </div>

                {/* features */}
                <div className="grid md:grid-cols-2 gap-3 max-w-3xl mx-auto text-left mb-8">
                  {audit.features?.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-white/80 border border-gray-100 rounded-xl p-3"
                    >
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <Button
                    to="/contact?service=Website%20audit%20%E2%80%94%20%24100%20CAD"
                    className="px-6 py-3 text-base"
                    variant="secondary"
                  >
                    Request a Website Audit — $100 CAD
                  </Button>
                </div>

                {/* note */}
                <p className="text-xs text-gray-500 mt-5 max-w-xl mx-auto">
                  {audit.note}
                </p>

              </div>
            </div>
          </motion.section>
        )}

        {/* ================= CTA ================= */}
        <PackageFinder />

        <WebsiteCapabilities />

        <section aria-labelledby="working-together-heading" className="max-w-6xl mx-auto px-6 pt-12">
          <h2 id="working-together-heading" className="text-2xl font-bold text-gray-900 mb-4">How project scope and support work</h2>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 space-y-4 text-gray-700">
            <p><strong>Content and revisions:</strong> You supply approved copy, images, and business information for all packages unless content creation is separately quoted. Each revision round is one consolidated feedback list on the agreed design and pages. New features, additional pages, and a change of direction are quoted separately.</p>
            <p><strong>Scheduling:</strong> You work directly with Nav. Projects and consultations are scheduled based on availability and agreed timelines. Each project gets an agreed start date. Delivery estimates run from that date, with approved content ready and timely feedback—not from the day you inquire.</p>
            <p><strong>Care allowances:</strong> Monthly time covers maintenance, investigation, edits, reviews, and calls together. Unused time does not roll over. Work beyond the allowance requires an approved quote. Hosting, domains, paid software, new pages, and major repairs are separate unless explicitly included in your agreement.</p>
            <p><strong>Support:</strong> Response windows are confirmed in your agreement and are not completion guarantees. Care is scheduled support, not 24/7 monitoring or an emergency response service. Sites built elsewhere need a suitability review before a care plan starts.</p>
          </div>
        </section>

        <section aria-labelledby="project-scope-heading" className="max-w-6xl mx-auto px-6 py-12">
          <h2 id="project-scope-heading" className="text-3xl font-bold text-gray-900 mb-6">
            New websites and redesigns, with a clear scope
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-3">Already have a website?</h3>
              <p className="text-gray-600">A redesign can improve service information, mobile usability, and the path to an inquiry. We review your existing content, URLs, and integrations before deciding what to keep or rebuild. Migration and redirect work are scoped in your proposal.</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-3">What website SEO includes</h3>
              <p className="text-gray-600">Packages include on-page SEO foundations and search setup as listed—not ongoing SEO campaigns. Google Business Profile management, link building, advertising, and recurring content production are not standard services or care-plan inclusions. Any request beyond the listed services is reviewed before a commitment is made. Rankings, traffic, and inquiry volumes are not guaranteed.</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-3">Know the full commitment</h3>
              <p className="text-gray-600">The proposal confirms content responsibilities, any copywriting, ownership and account access, hosting and subscription costs, applicable taxes, payment milestones, and post-launch support before work begins.</p>
            </div>
          </div>
        </section>

        <section className="page-hero py-24 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold mb-6">
              Ready to Get More Clients From Your Website?
            </h2>

            <p className="text-lg text-indigo-100 mb-10 max-w-3xl mx-auto">
              Tell me about your business and I’ll recommend the right scope—without pushing you into a larger package.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" className="px-8 py-4">
                Discuss Your Website Project
              </Button>

              <Button to="/portfolio" variant="outline" className="px-8 py-4">
                View Client Work
              </Button>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Services;
