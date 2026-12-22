import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function StudioShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
