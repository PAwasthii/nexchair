import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NexChaire",
  description:
    "Read NexChaire's Privacy Policy — how we collect, use and protect your personal data under India's Digital Personal Data Protection Act, 2023.",
};

const tableData = [
  {
    source: "Request-a-quote, order and contact forms",
    collected:
      "Name, phone number, email, city/delivery address, company name, designation, number of seats, budget range, products of interest, and any message you write",
  },
  {
    source: "WhatsApp, phone calls and email",
    collected:
      "Your phone number or email, WhatsApp profile name, and the content of your messages, photos or files you send us",
  },
  {
    source: "Orders, billing and delivery",
    collected:
      "Billing and shipping address, GSTIN and company details for GST invoices, order history, payment reference details (we do not store full card or bank account numbers)",
  },
  {
    source: "Warranty and service requests",
    collected:
      "Invoice number, product details, photos or videos of the issue, and your contact details",
  },
  {
    source: "Automatically, when you browse",
    collected:
      "IP address, device and browser type, pages visited, time spent, referring site, approximate location, and actions such as form submissions or WhatsApp clicks, collected through cookies and tools like Google Tag Manager and Google Analytics",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="px-5 py-16 sm:px-9 sm:py-20 lg:py-24"
        style={{
          background:
            "linear-gradient(145deg, #092F30 0%, #073B38 48%, #0a3c39 100%)",
        }}
        aria-labelledby="privacy-heading"
      >
        <div className="mx-auto max-w-[1360px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#D9BD91]">
            Legal
          </p>
          <h1
            id="privacy-heading"
            className="font-display text-4xl font-semibold leading-tight text-[#FBF2E8] sm:text-5xl lg:text-[56px]"
          >
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#F5EBDD]/60">
            Effective date: 1 December 2026
          </p>
        </div>
      </section>

      {/* ── Accent strip ─────────────────────────────────────────── */}
      <div
        className="h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, #073B38, #D9BD91, #073B38)",
        }}
        aria-hidden="true"
      />

      {/* ── Content ──────────────────────────────────────────────── */}
      <section className="bg-[#FFF9F1] px-5 py-14 sm:px-9 lg:px-[5%] lg:py-20">
        <div className="mx-auto max-w-[800px] text-black">

          {/* ── 1. Who we are ──────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-0 text-2xl font-bold text-[#103B39] sm:text-3xl">
            1. Who we are and what this policy covers
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            This Privacy Policy explains how NexChaire collects, uses, shares and
            protects your personal data when you visit www.nexchair.in, request a
            quote, chat with us on WhatsApp, call or email us, or buy our chairs.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            NexChaire is a seating brand of Office Mantra, a modular office furniture
            manufacturer based in Pune. In this policy, &ldquo;NexChaire&rdquo;,
            &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean Rujula
            Furnitures, having its place of business at Chakan Talegaon Road, Chakan,
            Pune, Maharashtra 410501 (GSTIN: 27AEBPJ0508B1ZA). &ldquo;You&rdquo; means
            any visitor, customer or business buyer who shares personal data with us.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            We process personal data in line with the Digital Personal Data Protection
            Act, 2023 (DPDP Act), the Digital Personal Data Protection Rules, 2025, and
            the Information Technology Act, 2000 and its rules. By using our website or
            sharing your details with us, you agree to this policy. If you do not agree,
            please do not use the website or share your data.
          </p>

          {/* ── 2. Information we collect ──────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            2. Information we collect
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            We collect only what we need to answer your enquiry, supply your order and
            run our website.
          </p>

          <div className="mb-6 overflow-x-auto rounded-xl border border-[#E7D4C0]">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr>
                  <th className="bg-[#073B38] px-4 py-3 text-left font-semibold text-[#FBF2E8]">
                    Source
                  </th>
                  <th className="bg-[#073B38] px-4 py-3 text-left font-semibold text-[#FBF2E8]">
                    What we collect
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#FBF7F0]"}>
                    <td className="w-[38%] border-t border-[#E7D4C0] px-4 py-3 align-top font-medium text-[#103B39]">
                      {row.source}
                    </td>
                    <td className="border-t border-[#E7D4C0] px-4 py-3 leading-6 text-black">
                      {row.collected}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-4 text-[15px] leading-7">
            We do not knowingly collect sensitive personal data such as health, biometric
            or financial account information. Please do not send it to us.
          </p>

          {/* ── 3. How we use ──────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            3. How we use your information
          </h2>
          <p className="mb-3 text-[15px] leading-7">
            We use your personal data to:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
            <li>respond to your enquiry and send quotes, product details, catalogues and price lists;</li>
            <li>process, invoice, deliver and install your order, including GST invoicing for business buyers;</li>
            <li>handle warranty claims, repairs, after-sales service and complaints;</li>
            <li>talk to you by phone, email, SMS or WhatsApp about your enquiry or order;</li>
            <li>send offers, new launches and product updates, only where you have agreed (you can opt out at any time);</li>
            <li>understand how visitors use our website, and improve our products, pages and advertising;</li>
            <li>prevent fraud and misuse, and keep our website secure;</li>
            <li>meet our legal, tax and accounting duties and respond to lawful requests from authorities.</li>
          </ul>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Our legal basis.</strong>{" "}
            We process your data on the basis of your consent, which you give when you
            fill a form, message us or place an order. We may also process it for
            legitimate uses allowed under Section&nbsp;7 of the DPDP Act, such as
            completing a purchase you have asked for, complying with law, or responding
            to a legal claim.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Withdrawing consent.</strong>{" "}
            You can withdraw consent at any time by writing to the contact in
            Section&nbsp;10. Withdrawal does not affect processing already done, and we
            may still keep data that the law requires us to retain.
          </p>

          {/* ── 4. Cookies ─────────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            4. Cookies and analytics
          </h2>
          <p className="mb-3 text-[15px] leading-7">
            Our website uses cookies and similar technologies to work properly, remember
            your choices and measure traffic.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
            <li>
              <strong className="font-semibold">Essential cookies</strong> keep the site
              and forms working. They cannot be switched off.
            </li>
            <li>
              <strong className="font-semibold">Analytics cookies</strong> (Google
              Analytics, through Google Tag Manager) tell us which pages are visited and
              which enquiries come from where. Google processes this data under its own
              privacy policy.
            </li>
            <li>
              <strong className="font-semibold">Advertising cookies</strong>, if we run
              ads on Google or Meta, help us show relevant ads and measure their results.
            </li>
          </ul>
          <p className="mb-4 text-[15px] leading-7">
            You can block or delete cookies through your browser settings. Some parts of
            the website may not work fully if you do. You can also opt out of Google
            Analytics with Google&rsquo;s browser add-on.
          </p>

          {/* ── 5. Who we share ────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            5. Who we share it with
          </h2>
          <p className="mb-3 text-[15px] leading-7">
            We do not sell or rent your personal data. We share it only when needed, with:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
            <li>
              Office Mantra and its teams for sales, manufacturing, delivery and service,
              since NexChaire is an Office Mantra brand;
            </li>
            <li>
              logistics, delivery and installation partners, who receive your name, phone
              number and address to deliver your order;
            </li>
            <li>payment providers and banks, to process and confirm payments;</li>
            <li>
              service providers who host our website, store enquiries, send emails or
              messages, and provide analytics and advertising (for example Google,
              Meta/WhatsApp, and our website and marketing agencies), bound to use the
              data only for our work;
            </li>
            <li>professional advisers such as chartered accountants, auditors and lawyers;</li>
            <li>
              government and law enforcement authorities, when the law requires it or to
              protect our rights.
            </li>
          </ul>
          <p className="mb-4 text-[15px] leading-7">
            Some of these providers may store data on servers outside India. Where that
            happens, we transfer data only as permitted under Indian law.
          </p>

          {/* ── 6. How long ────────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            6. How long we keep it
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            We keep enquiry data for up to [24] months from your last contact, unless you
            become a customer. Customer, invoice and warranty records are kept for the
            warranty period and for as long as tax and accounting laws require (generally
            8 years under GST and income-tax rules). After that, we delete or anonymise
            the data.
          </p>

          {/* ── 7. How we protect ──────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            7. How we protect it
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            We use reasonable security safeguards, including access controls,
            password-protected systems, secure (HTTPS) website connections and limited
            staff access. No system is fully secure. If a personal data breach affects
            you, we will inform you and the Data Protection Board of India as the law
            requires.
          </p>

          {/* ── 8. Your rights ─────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            8. Your rights
          </h2>
          <p className="mb-3 text-[15px] leading-7">
            Under the DPDP Act, you can:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
            <li>ask for a summary of the personal data we hold about you and how we use it;</li>
            <li>ask us to correct, complete or update your data;</li>
            <li>ask us to erase data we no longer need to keep;</li>
            <li>
              withdraw consent, or opt out of marketing messages (reply
              &ldquo;STOP&rdquo; on WhatsApp or SMS, or use the unsubscribe link in
              emails);
            </li>
            <li>nominate another person to exercise your rights in case of death or incapacity;</li>
            <li>
              raise a grievance with us, and then with the Data Protection Board of India
              if you are not satisfied.
            </li>
          </ul>
          <p className="mb-4 text-[15px] leading-7">
            To use these rights, contact us using the details in Section&nbsp;10. We may
            need to verify your identity first.
          </p>

          {/* ── 9. Children, other websites and changes ────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            9. Children, other websites and changes
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Children.</strong>{" "}
            Our products and website are meant for adults. We do not knowingly collect
            data from anyone under 18. If you believe a child has shared data with us,
            contact us and we will delete it.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Other websites.</strong>{" "}
            Our site may link to WhatsApp, marketplaces or other websites. Their privacy
            practices are their own, and we are not responsible for them.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Changes.</strong>{" "}
            We may update this policy from time to time. The latest version will always
            be on this page with its effective date.
          </p>

          {/* ── 10. Grievance Officer ──────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            10. Grievance Officer and contact
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            For any question, request or complaint about your personal data, contact:
          </p>
          <div className="rounded-xl border border-[#E7D4C0] bg-white p-6">
            <dl className="space-y-3 text-[15px] leading-6">
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Grievance Officer:
                </dt>
                <dd>Rajendra Keshav Jadhav</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Address:
                </dt>
                <dd>
                  NexChaire (a brand of Office Mantra), Chakan Talegaon Road, Chakan,
                  Pune, Maharashtra 410501
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Email:
                </dt>
                <dd>
                  <a
                    href="mailto:nexchairsales@gmail.com"
                    className="text-[#073B38] underline underline-offset-2 transition hover:text-[#0a4f4b]"
                  >
                    nexchairsales@gmail.com
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Phone / WhatsApp:
                </dt>
                <dd>
                  <a
                    href="tel:+917798203669"
                    className="text-[#073B38] transition hover:text-[#0a4f4b]"
                  >
                    +91 77982 03669
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Hours:
                </dt>
                <dd>Monday to Saturday, 9:30 am to 8:00 pm</dd>
              </div>
            </dl>
          </div>
          <p className="mt-4 text-[15px] leading-7">
            We will acknowledge your request within 48 hours and resolve it within
            30 days.
          </p>

        </div>
      </section>
    </main>
  );
}
