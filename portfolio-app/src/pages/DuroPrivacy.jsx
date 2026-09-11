import React, { useState } from "react";

const SUPPORT_EMAIL = "elevatetch@gmail.com"; // Replace before publishing

const sections = [
  {
    id: "information",
    number: "01",
    title: "Information We Collect",
    content: (
      <>
        <p>
          The information DURO collects depends on the features you choose to
          use and the permissions you grant.
        </p>

        <h3>Account Information</h3>

        <p>When you create or use a DURO account, we may collect:</p>

        <ul>
          <li>Name or display name</li>
          <li>Email address</li>
          <li>Profile picture</li>
          <li>User ID or account identifier</li>
          <li>Authentication information</li>
          <li>Sign-in provider information</li>
          <li>Information provided through Sign in with Apple</li>
          <li>Information provided through Google Sign-In</li>
        </ul>

        <p>
          We use this information to create, authenticate, secure, and maintain
          your DURO account.
        </p>

        <div className="policy-callout">
          When you use <strong>Sign in with Apple</strong>, DURO supports
          Apple's privacy features, including <strong>Hide My Email</strong>,
          when made available by Apple.
        </div>
      </>
    ),
  },

  {
    id: "location",
    number: "02",
    title: "Location Information",
    content: (
      <>
        <p>
          DURO is a fitness and territory-based activity application. Certain
          features require location information to function correctly.
        </p>

        <p>
          When you choose to use a location-dependent feature, such as starting
          an outdoor activity, DURO may collect and process:
        </p>

        <ul>
          <li>Precise GPS coordinates</li>
          <li>Running, walking, and cycling routes</li>
          <li>Distance traveled</li>
          <li>Speed and pace</li>
          <li>Elevation information</li>
          <li>Activity start and end locations</li>
          <li>Territory or geographic area covered</li>
          <li>Route history associated with recorded activities</li>
        </ul>

        <h3>How We Use Location Information</h3>

        <ul>
          <li>Record outdoor activities</li>
          <li>Calculate distance, pace, and speed</li>
          <li>Display routes on maps</li>
          <li>Calculate territory or areas covered</li>
          <li>Maintain activity history</li>
          <li>Display location-related activity statistics</li>
        </ul>

        <div className="policy-callout">
          <strong>Important:</strong> DURO does not use precise location
          information for purposes unrelated to fitness, activity tracking,
          mapping, or territory-based functionality.
        </div>

        <p>
          DURO does not sell precise location information or share it with
          unrelated third parties for their independent advertising or
          marketing purposes.
        </p>

        <h3>Location Permission</h3>

        <p>
          DURO requests permission before accessing location information where
          required by your device operating system.
        </p>

        <p>
          Location permission is required only for features that directly
          depend on location. If permission is denied, GPS activity recording,
          route tracking, distance tracking, and territory tracking may not
          function correctly.
        </p>

        <p>
          Features that do not depend on location may continue to be used
          without location access.
        </p>
      </>
    ),
  },

  {
    id: "activity",
    number: "03",
    title: "Activity & Fitness Information",
    content: (
      <>
        <p>
          When you record or save an activity, DURO may process information
          such as:
        </p>

        <ul>
          <li>Activity type</li>
          <li>Distance and duration</li>
          <li>Moving time</li>
          <li>Pace and average pace</li>
          <li>Speed, average speed, and maximum speed</li>
          <li>Elevation gain or loss</li>
          <li>Routes and splits</li>
          <li>Calories</li>
          <li>Territory or area captured</li>
          <li>Experience points (XP)</li>
          <li>Levels and achievements</li>
          <li>Personal records</li>
          <li>Activity statistics</li>
          <li>Activity start and end time</li>
        </ul>

        <p>
          This information is used to provide DURO's fitness tracking,
          progress, territory, personal record, leaderboard, and
          activity-history functionality.
        </p>

        <p>
          Activity information may be synchronized with DURO's servers so that
          users can access activity records and related features through their
          account.
        </p>
      </>
    ),
  },

  {
    id: "health",
    number: "04",
    title: "Health & Fitness Services",
    content: (
      <>
        <p>
          DURO may provide integrations with Apple Health or other supported
          health and fitness services.
        </p>

        <p>
          If you choose to use such an integration, DURO will request
          permission before accessing information made available through that
          service.
        </p>

        <ul>
          <li>DURO accesses only information necessary for the selected feature.</li>
          <li>You may revoke health permissions through your device settings.</li>
          <li>DURO does not sell health information.</li>
          <li>DURO does not use health information for targeted advertising.</li>
        </ul>
      </>
    ),
  },

  {
    id: "photos",
    number: "05",
    title: "Photos & Media",
    content: (
      <>
        <p>
          Certain DURO features may allow you to voluntarily select or upload
          images, including:
        </p>

        <ul>
          <li>Profile pictures</li>
          <li>Activity images</li>
          <li>Event images</li>
          <li>Community or social content</li>
        </ul>

        <p>
          DURO requests photo access only when it is relevant to a feature you
          choose to use.
        </p>

        <p>
          Denying photo-library permission will not prevent you from using
          unrelated DURO features.
        </p>
      </>
    ),
  },

  {
    id: "leaderboards",
    number: "06",
    title: "Leaderboards & Rankings",
    content: (
      <>
        <p>
          DURO provides competitive and community features that may include
          global, regional, friend, clan, event, or other leaderboards.
        </p>

        <p>Leaderboard-related information may include:</p>

        <ul>
          <li>Display name or username</li>
          <li>Profile picture</li>
          <li>User identifier</li>
          <li>Activity distance and score</li>
          <li>Experience points (XP)</li>
          <li>Activity statistics</li>
          <li>Ranking position</li>
          <li>Level and achievements</li>
        </ul>

        <div className="policy-callout">
          Certain leaderboard information may be visible to other DURO users,
          including your display name, profile picture, ranking, XP, score,
          distance, level, and public performance statistics.
        </div>

        <p>
          DURO does not use leaderboard information for unrelated advertising
          or marketing purposes.
        </p>
      </>
    ),
  },

  {
    id: "social",
    number: "07",
    title: "Social & Community Features",
    content: (
      <>
        <p>DURO may provide social and community features such as:</p>

        <ul>
          <li>Friends and connections</li>
          <li>Clans or groups</li>
          <li>Events</li>
          <li>Community activities</li>
          <li>Messages</li>
          <li>Rankings and leaderboards</li>
          <li>Shared activity information</li>
        </ul>

        <p>
          Information you intentionally make public or share through social,
          clan, event, community, or leaderboard functionality may be visible
          to other DURO users.
        </p>

        <p>
          Users should avoid posting sensitive personal information in public
          or community areas of DURO.
        </p>
      </>
    ),
  },

  {
    id: "messages",
    number: "08",
    title: "Messages & Communication",
    content: (
      <>
        <p>
          If you use messaging or communication functionality within DURO, we
          may process messages and related technical information necessary to:
        </p>

        <ul>
          <li>Deliver messages</li>
          <li>Display conversation history where applicable</li>
          <li>Prevent abuse</li>
          <li>Maintain security</li>
          <li>Investigate reported content</li>
          <li>Operate community functionality</li>
        </ul>

        <p>
          Messages may be retained temporarily or for a limited period
          depending on the feature and operational requirements.
        </p>
      </>
    ),
  },

  {
    id: "device",
    number: "09",
    title: "Device & Technical Information",
    content: (
      <>
        <p>
          DURO may collect limited technical information necessary to operate,
          secure, troubleshoot, and improve the application.
        </p>

        <ul>
          <li>Device type and model</li>
          <li>Operating system and version</li>
          <li>DURO app version</li>
          <li>Device or installation identifiers</li>
          <li>Push-notification identifiers</li>
          <li>Firebase Cloud Messaging token</li>
          <li>Crash and diagnostic information</li>
          <li>Network and application errors</li>
          <li>Technical and security logs</li>
        </ul>
      </>
    ),
  },

  {
    id: "notifications",
    number: "10",
    title: "Push Notifications",
    content: (
      <>
        <p>DURO may request permission to send notifications for:</p>

        <ul>
          <li>Activity updates</li>
          <li>Friend and clan activity</li>
          <li>Messages</li>
          <li>Event information</li>
          <li>Achievements</li>
          <li>Account and security information</li>
          <li>Service-related updates</li>
        </ul>

        <p>
          Push notifications are optional and can be disabled through your
          device settings at any time.
        </p>
      </>
    ),
  },

  {
    id: "usage",
    number: "11",
    title: "How We Use Your Information",
    content: (
      <>
        <p>Depending on the features you use, DURO may use information to:</p>

        <ul>
          <li>Create, authenticate, and secure accounts</li>
          <li>Record supported fitness activities</li>
          <li>Track and display routes</li>
          <li>Calculate distance, pace, speed, and calories</li>
          <li>Calculate territory or geographic coverage</li>
          <li>Maintain activity history</li>
          <li>Calculate personal records, XP, levels, and achievements</li>
          <li>Generate leaderboard rankings</li>
          <li>Provide social, friend, clan, and event functionality</li>
          <li>Enable messaging and notifications</li>
          <li>Synchronize information with DURO servers</li>
          <li>Provide customer support</li>
          <li>Diagnose technical problems</li>
          <li>Prevent fraud, abuse, and unauthorized access</li>
          <li>Maintain application security</li>
          <li>Improve reliability and functionality</li>
          <li>Comply with applicable legal requirements</li>
        </ul>
      </>
    ),
  },

  {
    id: "third-party",
    number: "12",
    title: "Third-Party Services",
    content: (
      <>
        <p>
          DURO may use trusted third-party services to provide specific
          application functionality.
        </p>

        <div className="service-grid">
          {[
            "Sign in with Apple",
            "Apple Platform Services",
            "Apple Health",
            "Google Sign-In",
            "Google Firebase",
            "Firebase Cloud Messaging",
            "Mapbox",
            "Mapping Providers",
            "Cloud Hosting",
            "Database Providers",
            "Infrastructure Providers",
            "Crash & Diagnostic Services",
          ].map((service) => (
            <div key={service} className="service-pill">
              {service}
            </div>
          ))}
        </div>

        <p>
          These providers may process only the information reasonably necessary
          to provide their respective services and may also be subject to their
          own privacy policies.
        </p>
      </>
    ),
  },

  {
    id: "sharing",
    number: "13",
    title: "Sharing & Disclosure",
    content: (
      <>
        <div className="policy-callout">
          <strong>DURO does not sell your personal information.</strong>
        </div>

        <p>Information may be disclosed where reasonably necessary:</p>

        <ul>
          <li>To provide DURO functionality</li>
          <li>To service providers operating infrastructure on our behalf</li>
          <li>When you intentionally make information public</li>
          <li>To maintain application security</li>
          <li>To investigate fraud, abuse, or unauthorized activity</li>
          <li>To protect DURO, our users, or others</li>
          <li>To comply with applicable laws or valid legal processes</li>
        </ul>
      </>
    ),
  },

  {
    id: "advertising",
    number: "14",
    title: "Advertising & Tracking",
    content: (
      <>
        <p>
          DURO will comply with applicable platform requirements concerning
          advertising, analytics, and tracking.
        </p>

        <p>
          If DURO uses technology that constitutes tracking under Apple's
          policies, any required permission will be requested before such
          tracking occurs.
        </p>

        <p>
          DURO does not use location information or health information for
          targeted advertising.
        </p>
      </>
    ),
  },

  {
    id: "security",
    number: "15",
    title: "Security",
    content: (
      <>
        <p>
          We use reasonable technical and organizational safeguards designed to
          protect information processed by DURO from unauthorized access,
          disclosure, misuse, modification, loss, or destruction.
        </p>

        <p>
          Information transmitted between DURO and our servers may be protected
          using secure network communication technologies.
        </p>

        <p>
          However, no method of internet transmission or electronic storage can
          guarantee absolute security.
        </p>
      </>
    ),
  },

  {
    id: "storage",
    number: "16",
    title: "Data Storage",
    content: (
      <>
        <p>
          DURO may store user information on servers or infrastructure operated
          by DURO or authorized service providers.
        </p>

        <p>
          Depending on infrastructure providers, information may be processed
          or stored in countries other than the country in which you live.
        </p>
      </>
    ),
  },

  {
    id: "retention",
    number: "17",
    title: "Data Retention",
    content: (
      <>
        <p>
          DURO retains personal information only for as long as reasonably
          necessary to provide services, maintain accounts, protect security,
          resolve disputes, prevent abuse, and comply with legal obligations.
        </p>

        <p>
          When an account is permanently deleted, personal information
          associated with that account will be deleted or anonymized unless
          retention is reasonably necessary or legally required.
        </p>
      </>
    ),
  },

  {
    id: "choices",
    number: "18",
    title: "Your Privacy Choices",
    content: (
      <>
        <p>Depending on the features you use, you may be able to:</p>

        <ul>
          <li>Allow or deny location permission</li>
          <li>Allow or deny photo-library permission</li>
          <li>Allow or deny notification permission</li>
          <li>Allow or deny health-data permissions</li>
          {/* <li>Manage profile visibility</li> */}
          {/* <li>Manage social or leaderboard settings</li> */}
          <li>Edit certain account information</li>
          <li>Request correction or deletion of information</li>
          <li>Permanently delete your DURO account</li>
        </ul>
      </>
    ),
  },

  {
    id: "permissions",
    number: "19",
    title: "Revoking Permissions",
    content: (
      <>
        <p>
          You may revoke permissions through your device settings or through
          controls made available inside DURO.
        </p>

        <ul>
          <li>Location access</li>
          <li>Photo access</li>
          <li>Notifications</li>
          <li>Health-related permissions</li>
        </ul>

        <p>
          Revoking permission may prevent DURO from providing the specific
          feature requiring that permission.
        </p>
      </>
    ),
  },

  {
    id: "deletion",
    number: "20",
    title: "Account Deletion",
    content: (
      <>
        <p>
          DURO allows users who create an account to initiate permanent account
          deletion from within the application through the account or settings
          area.
        </p>

        <p>
          When your account is permanently deleted, DURO will delete or
          anonymize applicable information associated with your account,
          including:
        </p>

        <ul>
          <li>Account and profile information</li>
          <li>Profile picture</li>
          <li>Authentication information</li>
          <li>Activity records and stored routes</li>
          <li>Associated location information</li>
          <li>Personal records</li>
          <li>XP, levels, and leaderboard information</li>
          <li>Friend and clan relationships</li>
          <li>Event participation</li>
          <li>User-generated content where applicable</li>
          <li>Device identifiers and notification tokens</li>
        </ul>

        <div className="policy-callout">
          Account deletion is permanent and may not be reversible once
          completed.
        </div>
      </>
    ),
  },

  {
    id: "children",
    number: "21",
    title: "Children & Minors",
    content: (
      <>
        <p>DURO is not directed to children under the age of 13.</p>

        <p>
          We do not knowingly collect personal information from children under
          13 in violation of applicable law.
        </p>

        <p>
          If we become aware that information has been collected contrary to
          applicable requirements, we will take reasonable steps to remove it.
        </p>
      </>
    ),
  },

  {
    id: "international",
    number: "22",
    title: "International Data Processing",
    content: (
      <>
        <p>
          DURO may use service providers or infrastructure located in countries
          other than your country of residence.
        </p>

        <p>
          Where applicable, we take reasonable steps intended to ensure that
          personal information receives appropriate protection.
        </p>
      </>
    ),
  },

  {
    id: "rights",
    number: "23",
    title: "Privacy Rights",
    content: (
      <>
        <p>
          Depending on applicable law and the nature of your request, you may
          have the ability to:
        </p>

        <ul>
          <li>Request information associated with your account</li>
          <li>Request correction of inaccurate information</li>
          <li>Request deletion of your information</li>
          <li>Permanently delete your account</li>
          <li>Revoke previously granted device permissions</li>
          <li>Raise a privacy concern</li>
        </ul>
      </>
    ),
  },

  {
    id: "changes",
    number: "24",
    title: "Changes to This Policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time when DURO's
          functionality, technology, service providers, data practices, or
          applicable legal requirements change.
        </p>

        <p>
          The latest version will be made available through the DURO website or
          application.
        </p>

        <p>
          When this policy is updated, the Last Updated date displayed on this
          page will also be updated.
        </p>
      </>
    ),
  },

  {
    id: "contact",
    number: "25",
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have questions, concerns, or requests regarding this Privacy
          Policy, DURO's privacy practices, your account, personal information,
          or account deletion, please contact us.
        </p>

        <div className="contact-card">
          <div>
            <span>Application</span>
            <strong>DURO</strong>
          </div>

          <div>
            <span>Developed & Operated By</span>
            <strong>Elevate Tech Pvt. Ltd.</strong>
          </div>

          <div>
            <span>Location</span>
            <strong>Pokhara, Nepal</strong>
          </div>

          <div>
            <span>Email</span>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </div>
        </div>
      </>
    ),
  },
];

export default function DuroPrivacyPolicy() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #090909;
        }

        * {
          box-sizing: border-box;
        }

        .policy-content p {
          color: #a6a6a6;
          font-size: 15px;
          line-height: 1.85;
          margin: 0 0 18px;
        }

        .policy-content h3 {
          color: #ffffff;
          font-size: 17px;
          font-weight: 600;
          margin: 30px 0 14px;
          letter-spacing: -0.02em;
        }

        .policy-content ul {
          list-style: none;
          margin: 18px 0 24px;
          padding: 0;
          display: grid;
          gap: 10px;
        }

        .policy-content li {
          position: relative;
          color: #b8b8b8;
          font-size: 14px;
          line-height: 1.7;
          padding-left: 23px;
        }

        .policy-content li::before {
          content: "";
          position: absolute;
          left: 2px;
          top: 10px;
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #F1FF0A;
          box-shadow: 0 0 12px rgba(241, 255, 10, 0.3);
        }

        .policy-callout {
          margin: 24px 0;
          padding: 18px 20px;
          border: 1px solid rgba(241, 255, 10, 0.18);
          background: rgba(241, 255, 10, 0.045);
          border-radius: 14px;
          color: #d1d1d1;
          font-size: 14px;
          line-height: 1.75;
        }

        .policy-callout strong {
          color: #F1FF0A;
          font-weight: 600;
        }

        .service-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 22px 0 26px;
        }

        .service-pill {
          border: 1px solid #252525;
          background: #111111;
          border-radius: 999px;
          color: #bdbdbd;
          font-size: 12px;
          padding: 8px 12px;
        }

        .contact-card {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          border: 1px solid #242424;
          background: #242424;
          border-radius: 16px;
          overflow: hidden;
          margin-top: 24px;
        }

        .contact-card > div {
          background: #101010;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .contact-card span {
          color: #686868;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .contact-card strong,
        .contact-card a {
          color: white;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
        }

        .contact-card a:hover {
          color: #F1FF0A;
        }

        @media (max-width: 640px) {
          .contact-card {
            grid-template-columns: 1fr;
          }

          .policy-content p {
            font-size: 14px;
          }
        }
      `}</style>

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#F1FF0A]/[0.035] blur-[120px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#090909]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-8 lg:px-12">
          <a href="/" className="flex items-center gap-3 no-underline">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1FF0A]">
              <span className="text-[13px] font-black tracking-[-0.06em] text-black">
                D
              </span>
            </div>

            <div>
              <div className="text-[15px] font-semibold tracking-[-0.03em]">
                DURO
              </div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-neutral-600">
                Move. Conquer. Repeat.
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border border-white/[0.08] px-4 py-2 text-[11px] text-neutral-500">
              Legal
            </span>

            {/* <a
              href="/"
              className="rounded-full bg-[#F1FF0A] px-5 py-2.5 text-[12px] font-semibold text-black no-underline transition hover:bg-white"
            >
              Back to DURO
            </a> */}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-transparent text-white md:hidden"
            aria-label="Open table of contents"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-[72px] z-40 max-h-[calc(100vh-72px)] overflow-y-auto border-b border-white/[0.08] bg-[#0c0c0c] p-5 md:hidden">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-600">
            Table of contents
          </p>

          <div className="grid gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-white/[0.04]"
              >
                <span className="w-6 text-[10px] text-[#F1FF0A]">
                  {section.number}
                </span>

                <span className="text-[13px] text-neutral-400">
                  {section.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="max-w-[850px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F1FF0A]/20 bg-[#F1FF0A]/[0.04] px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F1FF0A]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#F1FF0A]">
                Privacy & Data
              </span>
            </div>

            <h1 className="max-w-[800px] text-[44px] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-[58px] md:text-[74px]">
              Privacy should never
              <span className="block text-neutral-500">
                slow you down.
              </span>
            </h1>

            <p className="mt-8 max-w-[650px] text-[15px] leading-7 text-neutral-500 md:text-[17px]">
              This Privacy Policy explains what information DURO collects, why
              we use it, how it may be shared, and the choices you have over
              your information.
            </p>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/[0.06] pt-7">
              <div>
                <div className="mb-1 text-[10px] uppercase tracking-[0.14em] text-neutral-700">
                  Effective
                </div>
                <div className="text-[13px] text-neutral-300">
                  September 11, 2026
                </div>
              </div>

              <div>
                <div className="mb-1 text-[10px] uppercase tracking-[0.14em] text-neutral-700">
                  Last Updated
                </div>
                <div className="text-[13px] text-neutral-300">
                  September 11, 2026
                </div>
              </div>

              <div>
                <div className="mb-1 text-[10px] uppercase tracking-[0.14em] text-neutral-700">
                  Operated By
                </div>
                <div className="text-[13px] text-neutral-300">
                  Elevate Tech Pvt. Ltd.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 px-5 md:px-8 lg:grid-cols-[260px_minmax(0,760px)_1fr] lg:gap-16 lg:px-12">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-[105px] max-h-[calc(100vh-130px)] overflow-y-auto py-12 pr-4">
            <div className="mb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-700">
              Contents
            </div>

            <nav className="flex flex-col gap-0.5">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className="group flex items-center gap-3 rounded-lg px-2 py-2 text-left transition hover:bg-white/[0.025]"
                >
                  <span className="w-5 text-[9px] text-neutral-700 transition group-hover:text-[#F1FF0A]">
                    {section.number}
                  </span>

                  <span className="text-[11px] leading-4 text-neutral-600 transition group-hover:text-neutral-300">
                    {section.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Policy content */}
        <article className="policy-content min-w-0 py-12 md:py-16 lg:py-20">
          <div className="mb-16 border-b border-white/[0.06] pb-12">
            <p>
              DURO ("DURO," "we," "our," or "us") is developed and operated by{" "}
              <strong className="font-medium text-white">
                Elevate Tech Pvt. Ltd., Pokhara, Nepal
              </strong>
              .
            </p>

            <p>
              We respect your privacy and are committed to protecting your
              personal information.
            </p>

            <p>
              By creating an account or using DURO, you acknowledge the
              practices described in this Privacy Policy.
            </p>
          </div>

          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-b border-white/[0.06] py-12 first:pt-0 md:py-16"
            >
              <div className="mb-8 flex items-start gap-5">
                <span className="mt-1 min-w-[32px] font-mono text-[11px] text-[#F1FF0A]">
                  {section.number}
                </span>

                <h2 className="m-0 text-[27px] font-medium leading-tight tracking-[-0.04em] text-white md:text-[34px]">
                  {section.title}
                </h2>
              </div>

              <div className="pl-0 md:pl-[52px]">{section.content}</div>
            </section>
          ))}
        </article>

        {/* Right rail */}
        <aside className="hidden xl:block">
          <div className="sticky top-[120px] ml-auto w-[230px] py-20">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.018] p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1FF0A]/10 text-[#F1FF0A]">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>

              <h4 className="mb-2 text-[13px] font-medium text-white">
                Your privacy matters
              </h4>

              <p className="text-[11px] leading-[1.7] text-neutral-600">
                DURO only requests permissions when they are relevant to the
                feature you choose to use.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1FF0A] text-[10px] font-black text-black">
                  D
                </div>

                <span className="text-[13px] font-semibold tracking-[-0.03em]">
                  DURO
                </span>
              </div>

              <p className="max-w-[420px] text-[11px] leading-[1.7] text-neutral-700">
                Built by Elevate Tech Pvt. Ltd. in Pokhara, Nepal.
              </p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-[11px] text-neutral-700">
                © 2026 Elevate Tech Pvt. Ltd.
              </p>

              <p className="mt-1 text-[11px] text-neutral-700">
                All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}