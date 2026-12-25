/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Card cover photos (see content/photos.ts).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Security headers on every response. CSP is report-only until every
  // third-party host (GTM, Meta Pixel, Stape gateway, booking widget) is listed.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy-Report-Only", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
        ],
      },
    ];
  },
  // Renamed slugs keep their old links working and pass ranking to the new URL.
  async redirects() {
    return [
      // Blog cleanup, 24 Dec 2026: weak posts removed or merged (Atta approved).
      { source: "/blog/automated-employee-onboarding-n8n-ai-notion", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/automating-competitive-intelligence-n8n-tavily", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/building-multi-tool-ai-agent-n8n-competitor-intelligence", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/self-correcting-ai-data-extraction-n8n", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/n8n-3-0-breaking-changes-ai-agent-migration", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/scale-n8n-ai-agents-nodes-as-tools", destination: "/services/workflow-automation", permanent: true },
      { source: "/blog/automate-gohighlevel-noshow-recovery-n8n", destination: "/services/crm-lead-systems", permanent: true },
      { source: "/blog/missed-calls-are-lost-revenue", destination: "/missed-calls", permanent: true },
      { source: "/blog/one-engine-many-funnels", destination: "/services/crm-lead-systems", permanent: true },
      { source: "/blog/declined-repair-is-a-financing-lead", destination: "/industries/automotive", permanent: true },
      { source: "/blog/service-drive-acquisition-cheapest-used-cars", destination: "/blog/dealership-missed-calls-voicemail-leak", permanent: true },
      { source: "/blog/legitimate-vehicle-service-contract-call", destination: "/blog/fi-revenue-lost-after-delivery", permanent: true },
      { source: "/blog/lower-your-payment-beats-buy-a-car", destination: "/industries/auto-finance", permanent: true },
      { source: "/blog/negative-equity-car-loan-not-a-dead-deal", destination: "/industries/auto-finance", permanent: true },
      { source: "/blog/ai-receptionist-or-ai-agent", destination: "/blog/ai-answering-service-for-small-business", permanent: true },
      { source: "/blog/automated-lead-triage-n8n-voice-ai", destination: "/blog/book-more-jobs-after-hours-missed-calls", permanent: true },
      { source: "/blog/boost-job-volume-sms-reactivation-dead-leads", destination: "/blog/increase-repeat-bookings-database-reactivation-strategies", permanent: true },
      { source: "/blog/your-crm-is-a-revenue-list", destination: "/blog/increase-repeat-bookings-database-reactivation-strategies", permanent: true },
      { source: "/blog/hvac-install-base-is-a-service-drive", destination: "/blog/increase-repeat-bookings-database-reactivation-strategies", permanent: true },
      { source: "/blog/cited-expert-ai-search-local-service-pros", destination: "/blog/get-recommended-by-chatgpt-google-ai-overviews", permanent: true },
      {
        source: "/case-studies/dr-shifton-neurology",
        destination: "/case-studies/specialized-neurology-practice",
        permanent: true,
      },
      {
        source: "/case-studies/go-waka-car-finance",
        destination: "/case-studies/auto-finance-company",
        permanent: true,
      },
      {
        source: "/bundles/dental-medspa",
        destination: "/bundles/healthcare",
        permanent: true,
      },
      {
        source: "/bundles/law-firms",
        destination: "/bundles/professional-firms",
        permanent: true,
      },
      {
        source: "/bundles/full-stack-plus-reactivation",
        destination: "/bundles/full-stack-burkyflow",
        permanent: true,
      },
      {
        source: "/bundles/full-stack-plus-brand",
        destination: "/bundles/full-stack-burkyflow",
        permanent: true,
      },
      {
        source: "/bundles/brand-and-demand",
        destination: "/bundles",
        permanent: true,
      },
      {
        source: "/bundles/founder-persona-stack",
        destination: "/bundles",
        permanent: true,
      },
      {
        source: "/bundles/b2b-saas",
        destination: "/bundles",
        permanent: true,
      },
      {
        source: "/bundles/agencies-white-label",
        destination: "/bundles",
        permanent: true,
      },
      {
        source: "/bundles/ecommerce-shopify",
        destination: "/bundles",
        permanent: true,
      },
      {
        source: "/bundles/full-stack-unitzero",
        destination: "/bundles/full-stack-burkyflow",
        permanent: true,
      },
      {
        source: "/bundles/the-wedge-service-business",
        destination: "/bundles/service-business-core",
        permanent: true,
      },
      // Unpublished Nov 12, 2026 post; its link was already shared on LinkedIn.
      {
        source: "/blog/automate-linkedin-lead-qualification-n8n-openai",
        destination: "/blog/estimate-follow-up-crm-unanswered-quotes",
        statusCode: 301,
      },
      // Unpublished Nov 13, 2026 posts; both now point at the post that replaced them.
      {
        source: "/blog/automate-multi-channel-lead-sync-ai-qualification",
        destination: "/blog/get-recommended-by-chatgpt-google-ai-overviews",
        statusCode: 301,
      },
      {
        source: "/blog/pest-control-missed-calls-peak-season",
        destination: "/blog/get-recommended-by-chatgpt-google-ai-overviews",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
