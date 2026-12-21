import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | NexChaire",
  description:
    "Read NexChaire's Terms & Conditions governing the use of nexchair.in and every quote, order and purchase of NexChaire products.",
};

export default function TermsAndConditionsPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="px-5 py-16 sm:px-9 sm:py-20 lg:py-24"
        style={{
          background:
            "linear-gradient(145deg, #092F30 0%, #073B38 48%, #0a3c39 100%)",
        }}
        aria-labelledby="terms-heading"
      >
        <div className="mx-auto max-w-[1360px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#D9BD91]">
            Legal
          </p>
          <h1
            id="terms-heading"
            className="font-display text-4xl font-semibold leading-tight text-[#FBF2E8] sm:text-5xl lg:text-[56px]"
          >
            Terms &amp; Conditions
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

          {/* ── 1. About these terms ───────────────────────────────── */}
          <h2 className="font-display mb-4 mt-0 text-2xl font-bold text-[#103B39] sm:text-3xl">
            1. About these terms
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            These Terms &amp; Conditions govern your use of www.nexchair.in and every
            quote, order and purchase of NexChaire products. NexChaire is a seating brand
            of Office Mantra, operated by Rujula Furnitures, Chakan Talegaon Road,
            Chakan, Pune, Maharashtra 410501 (GSTIN: 27AEBPJ0508B1ZA)
            (&ldquo;NexChaire&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
          </p>
          <p className="mb-4 text-[15px] leading-7">
            By using the website, requesting a quote or placing an order, you accept
            these terms and our Privacy Policy. If you are buying for a company, you
            confirm you are authorised to bind it.
          </p>

          {/* ── 2. Using the website ───────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            2. Using the website
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            The website shows our product range for information and enquiry. It is not an
            online store; orders are confirmed only through a written quote or order
            confirmation.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            Product photos, colours and finishes are shown as accurately as possible.
            Actual shades, fabric textures and mesh may vary slightly due to screens,
            lighting and production batches.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            Dimensions and specifications may vary within normal manufacturing tolerances
            (about &plusmn;2&ndash;3%). We may improve designs or materials without
            notice, provided function and quality are not reduced.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            You agree not to misuse the website, submit false information, copy its
            content, or attempt to disrupt or hack it.
          </p>

          {/* ── 3. Quotes, prices and payment ─────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            3. Quotes, prices and payment
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Quotes.</strong>{" "}
            Prices on the website, catalogues or price ranges are indicative. A quote is
            valid for [15] days from its date unless it says otherwise.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Prices.</strong>{" "}
            Prices are in Indian Rupees (INR). GST and, unless stated in the quote,
            freight, packing, loading/unloading and installation are charged extra.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">GST invoices.</strong>{" "}
            Business buyers must share a correct GSTIN and billing details before
            invoicing. We are not responsible for input-tax credit lost due to incorrect
            details you provide.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Order confirmation.</strong>{" "}
            An order is binding only when we issue a written order confirmation or
            proforma invoice and receive the agreed advance.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Payment terms.</strong>{" "}
            Unless agreed in writing: retail orders, 100% before dispatch; bulk and
            corporate orders, [50]% advance with the order and the balance before
            dispatch. Payment is accepted by bank transfer (NEFT/RTGS/IMPS), UPI or
            cheque. Cheques are subject to realisation.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Custom orders.</strong>{" "}
            Orders with custom sizes, colours, fabrics, branding or specifications are
            made to order and can be produced only after you approve the drawing or
            sample.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Late payment.</strong>{" "}
            We may hold dispatch, delivery or warranty service until overdue amounts are
            cleared. Ownership of the goods passes to you only on full payment.
          </p>

          {/* ── 4. Delivery, installation and returns ─────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            4. Delivery, installation and returns
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Delivery.</strong>{" "}
            We deliver across India. Standard chairs are usually dispatched within
            [7&ndash;10] working days and bulk or custom orders within [2&ndash;4] weeks
            of order confirmation and advance. These timelines are estimates. Delays
            caused by transport, weather, strikes or your site not being ready do not
            entitle you to cancel or claim damages, but we will keep you informed.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Site readiness.</strong>{" "}
            You must provide clear access, a lift or stairway suitable for the goods, and
            a person to receive them. Extra charges for repeated delivery attempts,
            storage beyond 7 days, or floor/lift charges are payable by you.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Installation.</strong>{" "}
            Assembly and installation are included only where stated in the quote.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">
              Inspection on delivery.
            </strong>{" "}
            Please check the boxes and products at delivery. Report any transit damage,
            shortage or wrong item within 48 hours, with photos or video and the invoice
            number. Claims after this time may not be accepted.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">Cancellation.</strong>{" "}
            Standard orders can be cancelled before dispatch; we may deduct up to [10]%
            for processing. Custom and made-to-order products cannot be cancelled once
            production starts, and the advance is not refundable.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">
              Returns and replacement.
            </strong>{" "}
            We replace or repair products that arrive damaged, defective or different from
            the order confirmation, if reported within 48 hours. We do not accept returns
            for change of mind, colour or comfort preference, or of custom products.
            Approved refunds are made to the original payment method within [10] working
            days of the goods being received back.
          </p>

          {/* ── 5. Warranty ────────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            5. Warranty
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            Every NexChaire chair carries a 1-year warranty from the invoice date against
            manufacturing defects in material and workmanship, under normal office or
            home use.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">What is covered:</strong>{" "}
            the frame and base, gas lift, mechanism (tilt, lock, recline), armrests,
            castors and structural welds. We will repair or replace the defective part,
            or the chair, at our option.
          </p>
          <p className="mb-2 text-[15px] font-semibold leading-7 text-[#103B39]">
            What is not covered:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6 text-[15px] leading-7">
            <li>
              normal wear and tear, including fading, pilling, stretching or creasing of
              fabric, mesh, leatherette or foam;
            </li>
            <li>
              damage from misuse, overloading beyond the rated weight capacity, standing
              on the chair, accidents, or improper assembly by anyone other than our team;
            </li>
            <li>
              damage from water, moisture, heat, direct sunlight, pests, or harsh cleaning
              chemicals;
            </li>
            <li>
              chairs repaired, modified or moved to unsuitable surfaces without our
              approval;
            </li>
            <li>
              cosmetic variations in colour or texture, and consumables such as castors
              damaged by rough floors;
            </li>
            <li>products without a valid invoice.</li>
          </ul>
          <p className="mb-4 text-[15px] leading-7">
            <strong className="font-semibold text-[#103B39]">How to claim:</strong>{" "}
            WhatsApp or email us with the invoice number, product name and photos or a
            short video of the issue. We will respond within [2] working days and arrange
            repair at your site or our workshop. Inside Pune, Pimpri Chinchwad and
            Chakan, service is free under warranty; outside these areas, freight for
            sending parts or the chair may be charged.
          </p>
          <p className="mb-4 text-[15px] leading-7">
            Replaced or repaired parts are covered for the remaining original warranty
            period. This warranty does not affect your rights under the Consumer
            Protection Act, 2019.
          </p>

          {/* ── 6. Intellectual property ───────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            6. Intellectual property
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            The NexChaire name and logo, product designs, photos, text and website content
            belong to NexChaire / Office Mantra or its licensors. You may not copy,
            reproduce, sell or use them commercially without our written permission.
            Third-party brand names shown on the website belong to their owners.
          </p>

          {/* ── 7. Limitation of liability ─────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            7. Limitation of liability
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            To the extent the law allows, our total liability for any claim about a
            product or order is limited to the price you paid for that product. We are
            not liable for indirect or consequential loss, such as loss of profit,
            business or data, or for injury caused by misuse of the product. Nothing in
            these terms limits liability that cannot be limited under Indian law.
          </p>

          {/* ── 8. Indemnity ───────────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            8. Indemnity
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            You agree to indemnify us against losses caused by your breach of these
            terms, false information you provide, or misuse of the website or products.
          </p>

          {/* ── 9. Force majeure ───────────────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            9. Force majeure
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            We are not responsible for delays or failures caused by events beyond our
            reasonable control, including natural disasters, floods, pandemics, strikes,
            transport disruptions, government orders, power failures or raw-material
            shortages.
          </p>

          {/* ── 10. Governing law and disputes ─────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            10. Governing law and disputes
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            These terms are governed by the laws of India. We will first try to resolve
            any dispute through good-faith discussion within 30 days. If it remains
            unresolved, the courts at Pune, Maharashtra will have exclusive jurisdiction,
            without affecting your right as a consumer to approach the consumer
            commission under the Consumer Protection Act, 2019.
          </p>

          {/* ── 11. Changes to these terms ─────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            11. Changes to these terms
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            We may update these terms at any time. The version on this page on the date
            of your order confirmation applies to that order.
          </p>

          {/* ── 12. Grievances and contact ─────────────────────────── */}
          <h2 className="font-display mb-4 mt-10 text-2xl font-bold text-[#103B39] sm:text-3xl">
            12. Grievances and contact
          </h2>
          <p className="mb-4 text-[15px] leading-7">
            For questions, complaints or warranty claims, contact our Grievance Officer:
          </p>
          <div className="rounded-xl border border-[#E7D4C0] bg-white p-6">
            <dl className="space-y-3 text-[15px] leading-6">
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-[#103B39] sm:w-44 sm:shrink-0">
                  Name:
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
            We will acknowledge complaints within 48 hours and aim to resolve them within
            30 days.
          </p>

        </div>
      </section>
    </main>
  );
}
