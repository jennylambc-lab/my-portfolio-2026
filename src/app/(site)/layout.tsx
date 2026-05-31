import ScrollReveal from "@/components/ScrollReveal";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Removed the old <Header /> from here */}
      {children}
      <ScrollReveal />
    </>
  );
}