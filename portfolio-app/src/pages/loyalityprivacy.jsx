import React from "react";

// Before publishing: verify all statements against the production backend,
// third-party SDKs, business data-sharing agreements and retention procedures.
// This component is a policy page, not an account deletion implementation.
const contactEmail = "elevatetch@gmail.com";

const styles = {
  page: { minHeight: "100vh", boxSizing: "border-box", background: "#f8fafc", color: "#1e293b", fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', padding: "clamp(20px, 5vw, 64px) 20px", lineHeight: 1.75 },
  container: { maxWidth: 760, margin: "0 auto" },
  header: { borderBottom: "1px solid #e2e8f0", paddingBottom: 24, marginBottom: 30 },
  brand: { fontSize: 22, fontWeight: 750, letterSpacing: "-0.04em", color: "#0f172a", margin: "0 0 18px" },
  title: { fontSize: "clamp(30px, 5vw, 44px)", lineHeight: 1.2, letterSpacing: "-0.035em", color: "#0f172a", margin: "0 0 12px" },
  muted: { fontSize: 14, color: "#64748b", margin: 0 },
  section: { marginTop: 30 },
  heading: { fontSize: 21, fontWeight: 650, lineHeight: 1.4, color: "#0f172a", margin: "0 0 10px" },
  link: { color: "#1d4ed8", textDecoration: "underline", overflowWrap: "anywhere" },
  footer: { borderTop: "1px solid #e2e8f0", marginTop: 40, paddingTop: 20, fontSize: 14, color: "#64748b" },
};

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} style={styles.section}>
      <h2 id={id} style={styles.heading}>{title}</h2>
      {children}
    </section>
  );
}

export default function LoyalityPrivacy() {
  return (
    <main style={styles.page}>
      <article style={styles.container}>
        <header style={styles.header}>
          <p style={styles.brand}>Refii</p>
          <h1 style={styles.title}>Privacy Policy</h1>
          <p style={styles.muted}>Effective date: 18 December 2026</p>
        </header>

        <p>
          Refii is a loyalty and referral platform operated by Elevate Tech Pvt. Ltd.
          This Privacy Policy explains how personal information is handled when you
          use the Refii mobile application, website and related services (the Service).
        </p>

        <Section id="information" title="1. Information we collect">
          <p>Depending on the features you use, the Service may collect:</p>
          <ul>
            <li><strong>Account information:</strong> your name, email address, phone number and account identifier, when provided during registration or account updates.</li>
            <li><strong>Loyalty and referral information:</strong> loyalty balances, reward redemptions, referral codes, referral activity and relevant transactions recorded through participating businesses.</li>
            <li><strong>Communications:</strong> information you provide when contacting us for assistance or sending feedback.</li>
            <li><strong>Technical information:</strong> information such as IP address, browser or device details and service logs generated when you access the Service, where collected for operation and security.</li>
          </ul>
          <p>Information may be supplied directly by you, recorded during your use of the Service, or provided by a participating business in connection with its loyalty program.</p>
        </Section>

        <Section id="use" title="2. How we use information">
          <p>Personal information is used, as applicable, to:</p>
          <ul>
            <li>Create, authenticate and manage user accounts.</li>
            <li>Administer loyalty programs, rewards and referrals.</li>
            <li>Record eligible transactions and calculate or verify rewards.</li>
            <li>Provide customer support and communicate service-related information.</li>
            <li>Maintain, troubleshoot and protect the Service against misuse and fraud.</li>
            <li>Comply with applicable legal obligations and resolve disputes.</li>
          </ul>
        </Section>

        <Section id="sharing" title="3. Information sharing">
          <p>
            Information relevant to a loyalty or referral program may be shared with the
            participating business responsible for that program so that it can administer
            rewards, verify transactions and respond to related requests. Businesses may
            also have their own privacy policies for information they collect independently.
          </p>
          <p>
            Information may be processed by service providers that support the operation of
            Refii, such as hosting, authentication, data storage and communications providers,
            where these services are used. We require providers that process personal data on
            our behalf to protect it consistently with this policy and applicable obligations.
          </p>
          <p>Information may also be disclosed when legally required or necessary to protect the rights, safety or security of users and the Service.</p>
        </Section>

        <Section id="security" title="4. Data storage and security">
          <p>
            We aim to protect personal information using appropriate administrative and
            technical safeguards. No method of electronic storage or transmission can be
            guaranteed to be completely secure. You should protect your account credentials
            and notify us if you suspect unauthorized access.
          </p>
        </Section>

        <Section id="retention" title="5. Data retention and deletion">
          <p>
            Personal information is retained for as long as necessary to provide the Service,
            administer loyalty and referral programs, resolve disputes, prevent fraud and
            comply with applicable legal requirements. Retention periods depend on the type
            of information and the purpose for which it is held.
          </p>
          <p>
            You may request deletion of your account and associated personal information by
            contacting us at <a style={styles.link} href={`mailto:${contactEmail}?subject=Refii%20Account%20Deletion%20Request`}>{contactEmail}</a>.
            We may need to verify your identity before processing a request. Information that
            must be retained for legal, security or other legitimate obligations may be kept
            for the applicable retention period.
          </p>
          <p>Deleting an account may result in the loss of associated loyalty points, rewards and referral benefits, subject to the applicable program terms.</p>
        </Section>

        <Section id="choices" title="6. Your rights and choices">
          <p>
            Subject to applicable law, you may request access to, correction of or deletion
            of your personal information. You may also withdraw consent where processing
            relies on consent, or request that we stop optional communications.
            Withdrawing consent may affect features that depend on the relevant information.
          </p>
          <p>
            To exercise these choices, contact <a style={styles.link} href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            You may also manage permissions granted to the mobile application through your device settings.
          </p>
        </Section>

        <Section id="third-party" title="7. Third-party services and links">
          <p>
            Refii may provide links to participating businesses or other external services.
            When you leave Refii, the privacy practices of the external service apply to
            information you provide directly to it. We encourage you to review those policies.
          </p>
        </Section>

        <Section id="children" title="8. Children's privacy">
          <p>
            If you are a parent or guardian and believe that a child has provided personal
            information without any legally required consent, please contact us so that we
            can review the situation and take appropriate action.
          </p>
        </Section>

        <Section id="changes" title="9. Changes to this Privacy Policy">
          <p>
            We may update this policy as the Service or applicable requirements change.
            The revised policy will be published on this page with an updated effective date.
            Where required, we will provide additional notice or obtain consent.
          </p>
        </Section>

        <Section id="contact" title="10. Contact us">
          <p>If you have questions about this Privacy Policy, your personal information or a privacy request, please contact:</p>
          <address style={{ fontStyle: "normal" }}>
            <strong>Elevate Tech Pvt. Ltd.</strong><br />
            Nepal<br />
            <a style={styles.link} href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </address>
        </Section>

        <footer style={styles.footer}>© 2026 Elevate Tech Pvt. Ltd. All rights reserved.</footer>
      </article>
    </main>
  );
}
