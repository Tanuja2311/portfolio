import Script from "next/script";

// Google Analytics 4. Loads only when NEXT_PUBLIC_GA_ID is set (in Vercel: Project, Settings,
// Environment Variables). Page views on client-side navigation are tracked by GA4's
// enhanced measurement ("Page changes based on browser history events"), which is on by default.
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
