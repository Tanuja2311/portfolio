// Layout for every page except the homepage: the existing nav, footer and page transitions.
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { MotionProvider } from "@/components/motion-provider";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <Nav />
      <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer />
    </MotionProvider>
  );
}
