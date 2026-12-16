import { EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/constants";

export default function Head() {
  return (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#111827" />
      <meta name="color-scheme" content="dark" />
      <link rel="canonical" href={SITE_URL} />
      <link rel="icon" href="/images/fizzledev-logo.png" sizes="32x32" />
      <link rel="apple-touch-icon" href="/images/fizzledev-logo.png" />
      <link rel="shortcut icon" href="/images/fizzledev-logo.png" />

      {/* Structured Data - Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Faisal Hakimi",
            jobTitle: "Senior Software Engineer",
            description:
              "Senior full stack software engineer with 5+ years of experience building production software end to end in Python, TypeScript, and React.",
            url: SITE_URL,
            image: `${SITE_URL}/images/fizzledev-logo.png`,
            sameAs: [GITHUB_URL, LINKEDIN_URL],
            knowsAbout: [
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "Python",
              "Full Stack Development",
              "AI Development",
              "Web Development",
            ],
            contactPoint: {
              "@type": "ContactPoint",
              email: EMAIL,
              contactType: "professional",
            },
          }),
        }}
      />

      {/* Structured Data - WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "FizzleDev",
            url: SITE_URL,
            description:
              "The portfolio of Faisal Hakimi, senior full stack software engineer: skills, experience, and projects.",
            image: `${SITE_URL}/images/fizzledev-logo.png`,
            publisher: {
              "@type": "Person",
              name: "Faisal Hakimi",
            },
          }),
        }}
      />
    </>
  );
}
