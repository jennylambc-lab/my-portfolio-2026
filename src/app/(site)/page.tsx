"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type PageId = "home" | "graphic" | "exhibition" | "creation";

const navItems: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "graphic", label: "Graphic" },
  { id: "exhibition", label: "Exhibition" },
  { id: "creation", label: "Creation" },
];

const heroSlides = [
  "/images/g-002-storm-navy.jpg",
  "/images/g-005-planet.jpg",
  "/images/e001-DEM-portfolio-01.jpg",
  "/images/g-004-line-art-decro-pattern.jpg",
];

export default function Home() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [slideIdx, setSlideIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0); // 💡 Tracks scroll progress from 0% to 100%

  useEffect(() => {
    const timer = window.setInterval(() => changeSlide(1), 5000);
    
    const handleScroll = () => {
      // 💡 Calculate total scrollable height of the current window
      const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (totalScrollableHeight > 0) {
        const currentPercentage = (window.scrollY / totalScrollableHeight) * 100;
        setScrollPercent(currentPercentage);
      }
    };

// ... This is the end of your scroll event listener hook
window.addEventListener("scroll", handleScroll, { passive: true });
    
return () => {
  window.clearInterval(timer);
  window.removeEventListener("scroll", handleScroll);
};
}, []); // 💡 This accurately closes your useEffect block!

// 💡 PASTE THESE THREE HELPER FUNCTIONS HERE:
const isActive = (page: PageId) => activePage === page;

const navigateTo = (page: PageId) => {
  setActivePage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const changeSlide = (direction: number) => {
  setSlideIdx((prev) => {
    const next = prev + direction;
    if (next < 0) return heroSlides.length - 1;
    if (next >= heroSlides.length) return 0;
    return next;
  });
};

return (
  <div
    className="min-h-screen text-[#021031]"
    style={{
    fontFamily: "Inter, sans-serif",
    backgroundImage:
      "linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0)), url('/images/Retouch-Background2.jpg')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: activePage === "home" ? "scroll" : "fixed",
    backgroundPosition: activePage === "home" ? `right ${scrollPercent}%` : "right top",
  }}
>

      {/* 💡 Replaced the solid border/background with the same white/5 backdrop-blur setup as your inquiry card */}
      <header className="glass-header sticky top-0 z-50 !bg-white/5 backdrop-blur-md border-b border-white/20 px-6 py-5 shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-center">
          <div className="flex space-x-12 text-[11px] tracking-[0.4em] text-[#012E86]">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`nav-link pb-1 font-medium transition-all hover:text-[#043CB1] ${
                  isActive(item.id) ? "active" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        {isActive("home") && (
          <section className="py-12 space-y-36">
            {/* 💡 Edit the aspect- ratio utility right here: */}
            <div className="group relative mx-auto w-full max-w-5xl aspect-[16/9] overflow-hidden rounded-sm bg-white/10">
            {heroSlides.map((src, index) => (
                <div key={src} className={`hero-slide ${index === slideIdx ? "active" : ""}`}>
                  <Image
                    src={src}
                    alt={`Hero slide ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    priority={index === 0}
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => changeSlide(-1)}
                className="slide-btn absolute top-1/2 left-8 -translate-y-1/2"
                aria-label="Previous slide"
              >
                {"<"}
              </button>
              <button
                type="button"
                onClick={() => changeSlide(1)}
                className="slide-btn absolute top-1/2 right-8 -translate-y-1/2"
                aria-label="Next slide"
              >
                {">"}
              </button>
            </div>

            <div className="space-y-12">
              <div className="flex items-center justify-between border-b border-[#043CB1]/20 pb-4">
                <h2 className="section-name text-3xl font-bold uppercase text-[#043CB1]">Graphic Design</h2>
                <button
                  type="button"
                  onClick={() => navigateTo("graphic")}
                  className="border border-[#043CB1] px-6 py-2 text-[10px] font-bold tracking-[0.4em] uppercase text-[#043CB1] transition-all hover:bg-[#043CB1] hover:text-white"
                >
                  More
                </button>
              </div>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => navigateTo("graphic")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/g-009-f-poster.jpg"
                      alt="Fleur de bleue"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">Fleur de bleue</h3>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo("graphic")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/g-002-storm-navy.jpg"
                      alt="Storm of Abstract"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">Storm of Abstract</h3>
                </button>
              </div>
            </div>

            <div className="space-y-12">
              <div className="flex items-center justify-between border-b border-[#043CB1]/20 pb-4">
                <h2 className="section-name text-3xl font-bold uppercase text-[#043CB1]">Exhibition Design</h2>
                <button
                  type="button"
                  onClick={() => navigateTo("exhibition")}
                  className="border border-[#043CB1] px-6 py-2 text-[10px] font-bold tracking-[0.4em] uppercase text-[#043CB1] transition-all hover:bg-[#043CB1] hover:text-white"
                >
                  More
                </button>
              </div>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => navigateTo("exhibition")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/e002-DEM-portfolio-02.jpg"
                      alt="How Should We communicate?"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">
                    How Should We communicate?
                  </h3>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo("exhibition")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/e005-Andy-portfolio-01.jpg"
                      alt="Andy Warhol THE FACTORY"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">Andy Warhol THE FACTORY</h3>
                </button>
              </div>
            </div>

            <div className="space-y-12">
              <div className="flex items-center justify-between border-b border-[#043CB1]/20 pb-4">
                <h2 className="section-name text-3xl font-bold uppercase text-[#043CB1]">Creations</h2>
                <button
                  type="button"
                  onClick={() => navigateTo("creation")}
                  className="border border-[#043CB1] px-6 py-2 text-[10px] font-bold tracking-[0.4em] uppercase text-[#043CB1] transition-all hover:bg-[#043CB1] hover:text-white"
                >
                  More
                </button>
              </div>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => navigateTo("creation")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/c-008-lost-city-02.jpg"
                      alt="The Water Tower of Lost City"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">
                    The Water Tower of Lost City
                  </h3>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo("creation")}
                  className="glass-card group cursor-pointer p-6 text-left"
                >
                  <div className="relative mb-6 aspect-square overflow-hidden">
                    <Image
                      src="/images/c-006-mist.jpg"
                      alt="MIST"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-[11px] font-bold tracking-[0.4em] uppercase text-[#012E86]">MIST</h3>
                </button>
              </div>
            </div>


            {/* 💡 Changed py-24 to pt-24 pb-4 to drastically reduce the bottom spacing */}
<div className="border-t border-[#012E86]/10 pt-4 pb-4">
  {/* Keeps the main title centered at the top */}
  <h2 className="mb-12 text-center text-4xl font-bold tracking-widest uppercase text-[#043cb1]">
    Hello and welcome!
  </h2>

  {/* Flex container: stacks vertically on mobile, side-by-side on desktop */}
  <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-6 md:flex-row md:items-start">
    
    {/* 1. Square Profile Picture Container */}
    <div className="relative aspect-square w-100 flex-shrink-0 overflow-hidden rounded-xl border border-[#012E86]/10 bg-slate-100 shadow-sm">
      <img
        src="/images/profile-moon.jpg" 
        alt="Jenny Lam Profile Picture"
        className="h-full w-full object-cover scale-[1.5] origin-[50%_33%]"
      />
    </div>

    {/* 2. Introduction Paragraph */}
    <p className="text-base font-light leading-snug text-[#012E86] opacity-90 text-left">
      My passion for art and design began at a young age, My passion for art and design began at a young age, blending a love for spatial layouts and graphic storytelling with a lifelong fascination for astrophotography—
      <br />
      a personal passion captured in the moon photograph displayed here.
      <br />
      <br />
      Through my academic training and freelance graphic design experience,
      <br />
      I have developed strong design thinking and logical problem-solving skills that allow me to approach every project from a unique perspective.
      <br />
      <br />
      As I take my steps into the industry, I am eager to bring my dedication, technical skills, and fresh
      eye to a collaborative team.
      <br />
      <br />
      Please feel free to explore my portfolio, and do not hesitate to reach out if you would like to
      connect or discuss how we can work together!
    </p>
  </div>
</div>


{/* 💡 Changed py-14 to pt-6 pb-14 to minimize the gap right at the border-t line */}
<div className="mx-auto max-w-5xl border-t border-[#012E86]/10 pt-2 pb-14 px-24">
  <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
    {/* Left Column: Get In Touch Details */}
    <div className="flex flex-col justify-center text-left">
      <h2 className="mb-4 text-3xl font-bold tracking-widest uppercase text-[#043CB1]">
        Get In Touch
      </h2>
      
      <div className="text-xl font-light text-[#043CB1] leading-relaxed">
        Jenny Lam
        <br />
        <span className="inline-block mt-4">
          <a
            href="mailto:jennylambc@gmail.com"
            className="underline underline-offset-[12px] transition-colors hover:text-[#043CB1]"
          >
            jennylambc@gmail.com
          </a>
        </span>
      </div>
    </div>

    {/* Right Column: Glass Card Form */}
    <div className="glass-card p-10 bg-white/5 backdrop-blur-md rounded-sm border border-white/20 shadow-sm">
      <form
        className="space-y-8"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div className="border-b border-[#012E86]/20 pb-2">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent font-light placeholder-[#012E86]/50 focus:outline-none text-[#021031]"
          />
        </div>
        <div className="border-b border-[#012E86]/20 pb-2">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent font-light placeholder-[#012E86]/50 focus:outline-none text-[#021031]"
          />
        </div>
        <div className="border-b border-[#012E86]/20 pb-2">
          <textarea
            placeholder="Message"
            className="h-32 w-full bg-transparent font-light placeholder-[#012E86]/50 focus:outline-none text-[#021031]"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#043CB1] py-4 font-bold tracking-[0.4em] uppercase text-white transition-all hover:bg-[#021031]"
        >
          Send Inquiry
        </button>
      </form>
    </div>
  </div>
</div>
          </section>
        )}



        {isActive("graphic") && (
          <section className="space-y-32 py-20">
            <h1 className="section-name inline-block border-b-2 border-[#043CB1]/10 pb-4 text-3xl font-bold uppercase text-[#043CB1]">
              Graphic Design
            </h1>
            <div className="space-y-40">



  <article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    01 | Fleur de Bleue |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Logo | Banner | Poster |
  </p>

  {/* NEW REARRANGED IMAGE LAYOUT GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
    {/* Left Side: Stacks Banner, Logo, and now the Description Paragraph (Spans 6 columns) */}
    <div className="md:col-span-6 flex flex-col gap-6">
      {/* 1. The Dark Blue Banner */}
      <div className="relative aspect-[16/6] w-full overflow-hidden rounded-sm bg-white/10 shadow-sm">
        <Image
          src="/images/g-008-f-banner.jpg"
          alt="Fleur de Bleue Banner"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>

      {/* 2. The Isolated Center Logo */}
      <div className="relative aspect-square w-full max-w-[320px] mx-auto md:mr-0 md:ml-auto overflow-hidden rounded-sm bg-white/40 p-4 shadow-sm border border-white/60">
        <Image
          src="/images/g-010-f-logo.png"
          alt="Fleur de Bleue Logo"
          fill
          className="object-contain p-1"
          sizes="(max-width: 768px) 100vw, 30vw"
        />
      </div>

      {/* 💡 3. Moved Paragraph Here: Fits beautifully in the empty space under the logo */}
      <p className="text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left md:text-left">
        Brand Name: Fleur de Bleue (French for "Flower of Blue") The name "Fleur de" is a
        French heritage—a symbol of royalty, perfection, and light. This romantic spirit is
        paired with our signature flower, the Muscari.
        <br />
        <br />
        The logo featuring three Muscari blooms tied with a blue ribbon, represents a gift-
        ready experience for every flower lover. The brand aesthetic and banners are
        designed to evoke an elegant, decorative atmosphere, reflecting the high quality of
        the products.
      </p>
    </div>

    {/* Right Side: Showcase Poster Piece (Spans 6 columns out of 12) */}
    <div className="md:col-span-6">
      {/* 4. The Grand Opening Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm shadow-sm border border-white/40">
        <Image
          src="/images/g-009-f-poster.jpg"
          alt="Fleur de Bleue Grand Opening Poster"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  </div>
</article>


<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    02 | CAREERS HAVE NO GENDER |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Paper Texture | 3D Effect |
  </p>

  {/* IMAGES & DESCRIPTION LAYOUT GRID */}
  {/* 💡 Changed 'items-start' to 'md:items-stretch' so both columns match heights perfectly */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
    
    {/* Left Side: Stacks Detail Image and pushes the Paragraph to the absolute bottom (Spans 6 columns) */}
    <div className="md:col-span-6 flex flex-col gap-6">
      {/* 1. The Detail Image */}
      <div className="relative aspect-square w-full max-w-[350px] mx-auto md:mr-0 md:ml-auto overflow-hidden rounded-sm bg-white/10 shadow-sm">
        <Image
          src="/images/g-001-gender.jpg"
          alt="CAREERS HAVE NO GENDER Detail Texture"
          fill
          className="object-cover scale-[4] origin-center" 
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>

      {/* 💡 2. Paragraph stays on the left, but 'md:mt-auto' forces its bottom line to align with the poster's bottom */}
      <p className="text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left md:mt-auto">
        Gender equality has been a big issue these days.
        <br />
        <br />
        The concept seems ordinary but easy to forget, because culture, history, society told us what to do. White as a neutral colour to express the pure of gender, clean and simple three-dimension elements makes the atmosphere strong and firm.
      </p>
    </div> 

    {/* Right Side: Showcase Poster Piece (Spans 6 columns) */}
    <div className="md:col-span-6">
      {/* 3. The Main Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm shadow-sm border border-white/40">
        <Image
          src="/images/g-001-gender.jpg"
          alt="CAREERS HAVE NO GENDER Poster"
          fill
          className="object-center"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  </div>
</article>


<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    03 | Escape the Gravity | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
  | Ripples on the Planet | Storm of the Sky | Wave of the Air | Falling for Gravity
  </p>

  {/* NEW REARRANGED IMAGE LAYOUT GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
    {/* Left Side: Stacks Banner (Spans 7 columns out of 12) */}
    <div className="md:col-span-6 flex flex-col gap-6">
      {/* 1. The Detail Image */}
      <div className="relative aspect-square w-full max-w-[350px] mx-auto md:mr-0 md:ml-auto overflow-hidden rounded-sm bg-white/10 shadow-sm">
        <Image
          src="/images/g-005-planet.jpg"
          alt="Escape the Gravity poster Detail Texture"
          fill
          className="object-cover scale-[2] origin-bottom" 
          /* 💡 scale-[1.8] crops deep into the original image size to show the 3D paper shadow details */
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>
      {/* 2. Put the paragraph at the bottom of the left column and add 'md:mt-auto' */}
       <p className="text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left md:mt-auto">
       The structure of this graphic seems like a place between the earth and space. No matter if we want to fly high into the sky or try to stay away from things on the ground, we can't, and that is gravity. The space between the sky and planet seems fantasy and dreamy and beautiful, with a soft and fluffy cloud. 
       <br />
       What would that be, if we can stay there? 
       Even though the truth is we can never escape from gravity.
       </p>
    </div> {/* <--- FIX 1: This closes your Left Side Column! */}

    {/* Right Side: Showcase Poster Piece (Spans 5 columns out of 12) */}
    <div className="md:col-span-6">
      {/* 3. The Main Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm shadow-sm border border-white/40">
        <Image
          src="/images/g-005-planet.jpg"
          alt="Escape the Gravity Poster"
          fill
          className="object-center "
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  </div>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    04 | B&B Bakery | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Graphic Design | Brand Poster
  </p>

  {/* NEW REARRANGED IMAGE LAYOUT GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
    {/* Left Side: Detail Column (Spans 6 columns out of 12) */}
    <div className="md:col-span-6 flex flex-col gap-6">
      {/* 1. The Detail Image - Fixed crop origin for a higher view */}
      <div className="relative aspect-square w-full max-w-[450px] mx-auto md:mr-0 md:ml-auto overflow-hidden rounded-sm bg-white/10 shadow-sm">
        <Image
          src="/images/g-003-cube-bread.jpg"
          alt="B&B Bakery poster Detail Texture"
          fill
          unoptimized
          className="object-cover scale-[1.9] origin-[100%_0%]" 
          /* 💡 origin-[50%_12%] locks the horizontal center and forces the vertical crop directly onto the logo */
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>
      {/* 2. Put the paragraph at the bottom of the left column and add 'md:mt-auto' */}
       <p className="text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left md:mt-auto">
         Wrapped in the warm, comforting glow of a golden afternoon, the inviting charm of a classic neighborhood storefront.
          <br />
          Fine architectural line art outlines the boutique bakery windows, framing a centerpiece illustration of a beautifully textured, hand-painted loaf of cube bread.
          </p>
    </div>

    {/* Right Side: Showcase Poster Piece (Spans 6 columns out of 12) */}
    <div className="md:col-span-6">
      {/* 3. The Main Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm shadow-sm border border-white/40">
        <Image
          src="/images/g-003-cube-bread.jpg"
          alt="B&B Bakery Poster"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  </div>
</article>


<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    05 | Storm of abstract | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Digital Art | Abstract Series |
  </p>

  {/* FIXED EQUAL 2-COLUMN IMAGE GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
    
    {/* Left Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/g-002-storm-navy.jpg"
          alt="Storm of abstract Navy Piece"
          fill
          className="object-cover" 
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

    {/* Right Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/g-006-storm-orange.jpg"
          alt="Storm of abstract Orange Piece"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-3xl text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left">
    A dynamic exploration of color and motion, contrasting deep atmospheric blues 
    with energetic strokes of vibrant orange. 
    <br / >
    These pieces capture raw movement and emotional texture through digital canvas layering.
  </p>
</article>





<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    06 | Phases of the Sun, Moon and Star | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Digital Art | Abstract Series |
  </p>

  {/* FULL SCREEN WIDTH LANDSCAPE IMAGE CONTAINER */}
  <div className="mb-8 w-full">
    {/* Aspect ratio set to a standard horizontal widescreen frame */}
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-black/5 shadow-md border border-white/40">
      <Image
        src="/images/g-004-line-art-decro-pattern.jpg"
        alt="Phases of the Sun, Moon and Star - Widescreen Feature"
        fill
        className="object-contain" 
        /* 💡 object-cover fills the entire widescreen aspect area edge-to-edge beautifully */
        sizes="(max-width: 1200px) 100vw, 85vw"
        priority
      />
    </div>
  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-[1100px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left">
  This intricate digital artwork blends sacred geometry with astronomical motifs, capturing the cosmic alignment of the sun, moon, and stars within a highly detailed decorative pattern. 
  <br / >
  Fine gold linework radiates outwards from a central radiant sun, creating a mesmerizing rhythm of symmetric shapes against a deep black void. The composition balances complexity and precision, evoking an elegant, mysterious, and timeless celestial architecture.
  
  </p>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    07 | Tsukimi | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
  | Tsukimi | Otsukimi | moon-viewing |
  </p>

  {/* NEW REARRANGED IMAGE LAYOUT GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
    {/* Left Side: Stacks Banner (Spans 7 columns out of 12) */}
    <div className="md:col-span-6 flex flex-col gap-6">
      {/* 1. The Detail Image */}
      <div className="relative aspect-square w-full max-w-[350px] mx-auto md:mr-0 md:ml-auto overflow-hidden rounded-sm bg-white/10 shadow-sm">
        <Image
          src="/images/g-007-jp-night-moon.jpg"
          alt="Tsukimi Detail Texture"
          fill
          className="object-cover scale-[3] origin-bottom" 
          /* 💡 scale-[1.8] crops deep into the original image size to show the 3D paper shadow details */
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>
      {/* 2. Put the paragraph at the bottom of the left column and add 'md:mt-auto' */}
       <p className="text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left md:mt-auto">
       Inspired by autumn moon-viewing traditions, Tsukimi serves as a visual window into a quiet, mystical night.
    <br />
    The composition utilizes precise, symmetrical geometry to map out a celestial stage of hanging crescent moons, glowing lanterns, and delicate patterns.
    <br />
    By contrasting crisp white linework against a rich, shifting gradient sky, the piece evokes a deep sense of stillness and architectural wonder.
       </p>
      </div> {/* Closes Left Column */}

    {/* Right Side: Showcase Poster Piece (Spans 5 columns out of 12) */}
    <div className="md:col-span-6">
      {/* 3. The Main Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm shadow-sm border border-white/40">
        <Image
          src="/images/g-007-jp-night-moon.jpg"
          alt="Tsukimi Poster"
          fill
          className="object-center "
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  </div>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    08 | The Water Tower of Lost City |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Isometric art |
  </p>

  {/* NEW REARRANGED IMAGE LAYOUT GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-12 items-stretch">
    {/* Left Side Column: Two matching detail boxes (Spans 5 columns out of 12) */}
    <div className="md:col-span-4 grid grid-rows-2 gap-4">
      
      {/* Left-Top: Zooms into the top architectural elements */}
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-009-lost-city-03.jpg"
          alt="The Lost City - Top Architectural Detail"
          fill
          unoptimized
          className="object-cover scale-[3] origin-top" 
          /* 💡 origin-top crops and shifts focus right into the upper dome structures */
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      {/* Left-Bottom: Zooms into the central tower elements */}
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-007-lost-city-01.jpg"
          alt="The Lost City - Central Tower Detail"
          fill
          unoptimized
          className="object-cover scale-[3] origin-center" 
          /* 💡 scale-[1.9] zooms deep into the center columns and waterfalls */
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
    </div>

    {/* Right Side Column: Main Showcase (Spans 7 columns out of 12) */}
    <div className="md:col-span-8 flex items-center">
      {/* 3. The Main Uncropped Artwork - Fixed to square ratio */}
      <div className="relative aspect-square w-full overflow-hidden rounded-sm shadow-md border border-white/40">
        <Image
          src="/images/c-008-lost-city-02.jpg"
          alt="The Water Tower of Lost City - Full Uncropped Artwork"
          fill
          unoptimized
          className="object-center" 
          /* 💡 object-contain preserves the exact true ratio without cutting anything off */
          sizes="(max-width: 768px) 100vw, 60vw"
          priority
        />
      </div>
    </div>
  </div>

  {/* Description Layout (Updated with 3-sentence description) */}
  <p className="max-w-[900px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left">
    Rendered in a precise isometric perspective, explores a surreal, utopian architecture suspended in a cosmic void.
    <br />
    Elegant pastel pillars, flowing waterfalls, and majestic domes blend classical monumentality with a futuristic, clean-line aesthetic.
    <br />
    The composition uses contrasting day and night color gradients to evoke a dreamlike sense of isolation, serenity, and ancient mystery.
  </p>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    09 | Plants and Leaves collection | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Botanical Illustration | Digital Art |
  </p>

  {/* FIXED EQUAL 2-COLUMN IMAGE GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
    
    {/* Left Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-004-leaves.jpg"
          alt="Red Leaves"
          fill
          className="object-cover" 
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

    {/* Right Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-003-plants.jpg"
          alt="Blue plants"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-[900px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left">
  Into a lush botanical sanctuary where the vibrant energy of the jungle shifts with the passing light.  
    <br / >
    Basks in a sun-drenched afternoon, awash with radiant corals, warm peaches, and golden autumn tones. 
    <br / >
    As twilight approaches, draws you deeper into a moody, moonlit forest draped in quiet mysteries of deep navy, teal, and velvet emerald foliage.
  </p>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    10 | Girls Power | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | silhouettes | Digital Art |
  </p>

  {/* FIXED EQUAL 2-COLUMN IMAGE GRID */}
  <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
    
    {/* Left Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-001-girls-power-01.jpg"
          alt="girls coloured"
          fill
          className="object-cover" 
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

    {/* Right Side Piece (Equal 1/2 Width) */}
    <div className="w-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/10 shadow-sm border border-white/20">
        <Image
          src="/images/c-002-girls-power-02.jpg"
          alt="girls 2 colours"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>

  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-[900px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-left">
  A minimalist line-art counterpart strips away the noise to trace the raw, elegant contours of individual voices standing as one.
    <br / >
    To creating a bold mosaic of shared strength, identity, and unity.
  </p>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    11 | Scatter Like Mist | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Typography Art | Abstract Series |
  </p>

  {/* CENTERED IMAGE CONTAINER */}
  <div className="mb-8 w-full flex justify-center">
    {/* Aspect ratio set to a standard horizontal widescreen frame */}
    <div className="relative aspect-square w-full max-w-[580px] overflow-hidden rounded-sm bg-white/5 shadow-md border border-white/20">
      <Image
        src="/images/c-006-mist.jpg"
        alt="Scatter Like Mist"
        fill
        className="object-contain" 
        /* 💡 object-cover fills the entire widescreen aspect area edge-to-edge beautifully */
        sizes="(max-width: 1200px) 100vw, 85vw"
        priority
      />
    </div>
  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-[1300px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-center">
  Delicate golden currents swirl across a moody, deep indigo background, capturing the fluid movement of vapor drifting through a quiet night.
  <br / >
  Four minimalist, boldly anchored letters stand firm amid the shifting tides of the smoke, giving structure to the beautiful chaos around them.
  <br / >
  It is a visual dance between presence and disappearance, evoking a serene sense of calm, elegance, and fleeting mystery.
  </p>
</article>



<article className="glass-card p-8">
  {/* Project Heading */}
  <h3 className="mb-2 text-3xl font-bold tracking-widest uppercase text-[#012E86]">
    12 | Musubi Knot | Art Creation |
  </h3>
  <p className="mb-8 text-xs font-medium tracking-[0.2em] text-[#0054C9]/60 uppercase">
    | Digital Art | Abstract Series |
  </p>

  {/* CENTERED IMAGE CONTAINER */}
  <div className="mb-8 w-full flex justify-center">
    {/* Aspect ratio set to a standard horizontal widescreen frame */}
    <div className="relative aspect-square w-full max-w-[580px] overflow-hidden rounded-sm bg-white/5 shadow-md border border-white/20">
      <Image
        src="/images/c-005-jp-knok.jpg"
        alt="Musubi Knot"
        fill
        className="object-contain" 
        /* 💡 object-cover fills the entire widescreen aspect area edge-to-edge beautifully */
        sizes="(max-width: 1200px) 100vw, 85vw"
        priority
      />
    </div>
  </div>

  {/* Description Layout (Kept untouched at the bottom) */}
  <p className="max-w-[1300px] text-[13px] leading-relaxed font-light text-[#012E86] opacity-90 text-center">
  Deeply rooted in ancient tradition, Musubi Knot weaves together five intricate Japanese decorative knots to form a sacred emblem of binding blessings and protection.
  <br / >
  The composition utilizes a monotone blueprint aesthetic, where delicate, hand-drawn lines emerge softly from a quiet navy blue canvas like a meditative tapestry.
  <br / >
  Each meticulous twist and loop stands as a timeless connection between art, destiny, and goodwill, evoking an atmosphere of profound calm and spiritual elegance.
  </p>
</article>
            </div> {/* 💡 This closes the <div className="space-y-40"> wrapper */}

            {/* 👇 PASTE THE NEW BUTTON BLOCK RIGHT HERE 👇 */}
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="border border-[#043CB1] px-6 py-2 text-[10px] font-bold tracking-[0.4em] uppercase text-[#043CB1] transition-all hover:bg-[#043CB1] hover:text-white"
              >
                Back to Top
              </button>
            </div>

          </section>
        )} {/* 💡 This closes the {isActive("graphic") && ( container */}




        {isActive("exhibition") && (
          <section className="space-y-32 py-20">
            <h1 className="section-name inline-block border-b-2 border-[#043CB1]/10 pb-4 text-3xl font-bold uppercase text-[#043CB1]">
              Exhibition Design
            </h1>
            <div className="space-y-40">
              <article className="glass-card p-8">
                <video controls loop muted playsInline className="w-full aspect-video object-cover">
                  <source src="/videos/exhibition-1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </article>
              <article className="glass-card p-8">
                <video controls loop muted playsInline className="w-full aspect-video object-cover">
                  <source src="/videos/exhibition-2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </article>
              <article className="glass-card p-8">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/exhibition-3.jpg"
                    alt="Exhibition project 3"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                </div>
              </article>
              <article className="glass-card p-8">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/exhibition-4.jpg"
                    alt="Exhibition project 4"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                </div>
              </article>
            </div>
          </section>
        )}

        {isActive("creation") && (
          <section className="py-20">
            <h1 className="section-name mb-24 inline-block border-b-2 border-[#043CB1]/10 pb-4 text-3xl font-bold uppercase text-[#043CB1]">
              Creations
            </h1>
            <article className="glass-card p-12">
              <div className="relative aspect-[21/9] overflow-hidden">
                <Image
                  src="/images/creation-1.jpg"
                  alt="Creation project 1"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                />
              </div>
            </article>
          </section>
        )}
      </main>

      <footer className="mx-auto flex max-w-7xl justify-between border-t border-[#012E86]/10 px-6 py-12 text-[9px] font-bold tracking-[0.5em] uppercase text-[#012E86]/40">
        <p>© 2026 DESIGNER PORTFOLIO</p>
        <p>ALL RIGHTS RESERVED</p>
      </footer>

      <style jsx global>{`
        .nav-link.active {
          color: #043cb1;
          font-weight: 700;
        }

        .hero-slide {
          opacity: 0;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transition: opacity 1s ease-in-out;
        }

        .hero-slide.active {
          opacity: 1;
          z-index: 1;
        }

        .glass-header {
          background-color: rgba(255, 255, 255, 0);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        /* 💡 Locate this at the absolute bottom of your file and update it: */
.glass-card {
  background-color: rgba(255, 255, 255, 0.4); /* 👈 Changed from 0.4 to 0.05 to match the header */
  backdrop-filter: blur(16px);                  /* 👈 Increased from 8px to 12px for a stronger blur */
  -webkit-backdrop-filter: blur(16px);
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.05),
    0 10px 10px -5px rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.4);  /* 👈 Made the border slightly softer */
  border-radius: 2px;
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

        .section-name {
          letter-spacing: 0.6em;
        }

        .slide-btn {
          color: #043cb1;
          font-size: 2.5rem;
          z-index: 20;
          transition: transform 0.3s ease;
          font-weight: 300;
        }

        .slide-btn:hover {
          transform: scale(1.1);
`}
      </style>
    </div>
  );
}
