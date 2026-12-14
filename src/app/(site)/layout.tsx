import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Scroll-reveal content must stay readable when scripts are off. */}
      <noscript>
        <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">Skip to content</a>
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col overflow-x-clip">{children}</main>
      <SiteFooter />
    </>
  );
}
