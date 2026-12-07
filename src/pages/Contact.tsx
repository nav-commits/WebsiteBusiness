import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import { useSearchParams } from "react-router-dom";

import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { useAnalytics } from "../useAnalystics";

type FormData = {
  name: string;
  email: string;
  service?: string;
  budget?: string;
  message: string;
  recommendedPackage?: string;
  industry?: string;
  source?: string;
};

type EmailJSError = {
  status?: number;
  text?: string;
};

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [searchParams] = useSearchParams();
  const suggestedService = searchParams.get("service") || "";
  const suggestedBudget = searchParams.get("budget") || "";
  const recommendedPackage = searchParams.get("package") || "";
  const suggestedIndustry = searchParams.get("industry") || "";
  const referralSource = searchParams.get("source") || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      service: suggestedService,
      budget: suggestedBudget,
      recommendedPackage,
      industry: suggestedIndustry,
      source: referralSource,
    },
  });

  // Enhanced Measurement owns page views and form starts. Only send the
  // successful lead event here; never send form values or URL parameters.
  const { trackEvent } = useAnalytics(false);

  const [responseMessage, setResponseMessage] = useState("");

  const onSubmit = async (data: FormData) => {
    setResponseMessage("");

    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing.");
      setResponseMessage(
        "The contact form is temporarily unavailable. Please email info@navwebdesign.com."
      );
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          service: data.service || "Not specified",
          budget: data.budget || "Not specified",
          recommended_package: data.recommendedPackage || "Not specified",
          industry: data.industry || "Not specified",
          lead_source: data.source || "Direct contact page",
          message: data.message,
          submitted_at: new Date().toLocaleString("en-CA", {
            timeZone: "America/Toronto",
          }),
        },
        publicKey
      );

      trackEvent("generate_lead", {
        form_name: "contact_form",
        page: "/contact",
      });

      setResponseMessage("Your message has been sent successfully!");
      reset();
    } catch (error: unknown) {
      const emailError = error as EmailJSError;
      console.error("EmailJS submission failed:", {
        status: emailError.status,
        message: emailError.text || "Unknown EmailJS error",
      });
      setResponseMessage(
        "Your message could not be sent. Please try again or email info@navwebdesign.com."
      );
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="pt-24 lg:pt-28">
      <Helmet>
        <title>Discuss Your Website Project | Toronto &amp; GTA | Nav Web Design</title>
        <meta
          name="description"
          content="Discuss a new website, redesign, or care plan with Nav, a GTA-based web designer serving Toronto. Project inquiries are free; optional 60-minute audits cost $100 CAD."
        />
        <link rel="canonical" href="https://navwebdesign.com/contact" />
      </Helmet>

      {/* HERO */}
      <motion.section
        className="page-hero px-6 py-20 text-center text-white md:py-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <h1 className="text-5xl font-extrabold mb-6">
          Discuss Your Website Project
        </h1>

        <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
          Tell me about your new website, redesign, or care needs. Project inquiries
          are free and do not require a paid audit. I’m GTA-based, serving Toronto
          and surrounding communities. Consultations are scheduled by mutual availability. A free discovery call of approximately 15–20 minutes helps establish fit and next steps; it is not a website audit.
        </p>
      </motion.section>

      {/* FORM */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-10 items-stretch">
            <aside className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-slate-800 bg-[#0f172a] text-white shadow-[0_30px_70px_-40px_rgba(15,23,42,.7)] lg:min-h-full">
              <img
                src="/Images/consultation-workspace-stock.jpg"
                alt="People collaborating with a laptop and taking notes during a website consultation"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/65 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300 mb-3">
                  A practical first conversation
                </p>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
                  Start With Your Project Goals
                </h2>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li>✓ Discuss your goals and current challenges</li>
                  <li>✓ Identify the right website scope</li>
                  <li>✓ Confirm scope, availability, and next steps</li>
                </ul>
              </div>
            </aside>

          <motion.div variants={fadeInUp}>
            <Card className="surface-card p-6 sm:p-8 lg:p-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send a Message
              </h2>
              <div className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-gray-700">
                <h3 className="font-semibold mb-2">Want a focused review of your existing website?</h3>
                <p>The optional Website Audit &amp; Strategy Session is $100 CAD for 60 minutes with Nav. Select it below and share your URL and main concern. Sending this form is an inquiry, not a payment or confirmed booking.</p>
              </div>

              <form
                id="contact-form"
                name="contact_form"
                ref={formRef}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <input type="hidden" {...register("recommendedPackage")} />
                <input type="hidden" {...register("industry")} />
                <input type="hidden" {...register("source")} />
                {/* NAME */}
                <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-800 mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  autoComplete="name"
                  placeholder="Your Name"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                  className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                    errors.name
                      ? "border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border-gray-300 focus:ring-2 focus:ring-[#5e17eb]"
                  }`}
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="text-red-700 text-sm">
                    {errors.name.message}
                  </p>
                )}
                </div>

                {/* EMAIL */}
                <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-800 mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  autoComplete="email"
                  type="email"
                  placeholder="Your Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/i,
                      message: "Please enter a valid email",
                    },
                  })}
                  className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                    errors.email
                      ? "border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border-gray-300 focus:ring-2 focus:ring-[#5e17eb]"
                  }`}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="text-red-700 text-sm">
                    {errors.email.message}
                  </p>
                )}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-medium text-gray-800 mb-2">
                      Service needed <span className="font-normal text-gray-500">(optional)</span>
                    </label>
                    <select
                      id="contact-service"
                      {...register("service")}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none transition focus:ring-2 focus:ring-[#5e17eb]"
                    >
                      <option value="">Select a service</option>
                      <option value="New website">New website</option>
                      <option value="Website redesign">Website redesign</option>
                      <option>Website Optimization &amp; Fixes</option>
                      <option>Website SEO &amp; Technical Optimization</option>
                      <option>Custom Web Development &amp; Integrations</option>
                      <option value="SEO and conversion improvements">SEO &amp; conversion improvements</option>
                      <option value="Website care plan">Website care plan</option>
                      <option value="Website audit — $100 CAD">Website audit — $100 CAD / 60 minutes</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-sm font-medium text-gray-800 mb-2">
                      Estimated budget <span className="font-normal text-gray-500">(optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      {...register("budget")}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none transition focus:ring-2 focus:ring-[#5e17eb]"
                    >
                      <option value="">Select a range</option>
                      <option value="Under $1,200 CAD">Under $1,200 CAD — focused improvements</option>
                      <option value="$1,200–$2,000">$1,200–$2,000</option>
                      <option value="$2,200–$3,500">$2,200–$3,500</option>
                      <option value="$4,000+">$4,000+</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-800 mb-2">
                  Project details
                </label>
                <textarea
                  id="contact-message"
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  rows={6}
                  placeholder="Tell me about your project, your existing website URL (if any), and your main concern. Please do not include passwords or sensitive information."
                  {...register("message", {
                    required: "Message is required",
                    minLength: {
                      value: 10,
                      message:
                        "Message must be at least 10 characters",
                    },
                    maxLength: {
                      value: 3000,
                      message: "Message must be under 3,000 characters",
                    },
                  })}
                  maxLength={3000}
                  className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                    errors.message
                      ? "border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border-gray-300 focus:ring-2 focus:ring-[#5e17eb]"
                  }`}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="text-red-700 text-sm">
                    {errors.message.message}
                  </p>
                )}
                </div>

                {/* CONTACT INFO */}
                <div className="grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-4 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 shrink-0 text-[#5e17eb]" />
                    <a href="tel:+16476763466" className="whitespace-nowrap hover:text-[#5e17eb] transition">
                      647-676-3466
                    </a>
                  </div>

                  <div className="flex min-w-0 items-center gap-2">
                    <Mail className="h-5 w-5 shrink-0 text-[#5e17eb]" />
                    <a href="mailto:info@navwebdesign.com" className="min-w-0 break-words hover:text-[#5e17eb] transition">
                      info@navwebdesign.com
                    </a>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 shrink-0 text-[#5e17eb]" />
                    <span>GTA-based · Serving Toronto &amp; the GTA</span>
                  </div>
                </div>

                {/* SUBMIT */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="secondary"
                  className="w-full px-6 py-3"
                >
                  {isSubmitting
                    ? "Sending..."
                    : "Send My Inquiry"}
                  <Send className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  I aim to reply within two business days. No pressure and no obligation. Sending an inquiry does not reserve a project start date.
                </p>

                {/* RESPONSE */}
                {responseMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-4 text-center font-medium ${
                      responseMessage.includes("successfully")
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {responseMessage}
                  </p>
                )}
              </form>
            </Card>
          </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
