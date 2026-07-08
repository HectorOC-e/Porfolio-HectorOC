import AmbientBg from "@/components/landing/AmbientBg";
import Nav from "@/components/landing/Nav";
import ScrollProgress from "@/components/landing/ScrollProgress";
import BackToTop from "@/components/landing/BackToTop";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <AmbientBg />
      <ScrollProgress />
      <BackToTop />
      <Nav />
      {children}
    </div>
  );
}
