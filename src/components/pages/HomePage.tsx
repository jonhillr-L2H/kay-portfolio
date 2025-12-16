import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useMemo } from "react";
import { Youtube, Instagram, Facebook } from "lucide-react";
import { XLogo } from "../icons/XLogo";
import { PageType } from "../../App";

// Logo images
const logo1 = "https://lh3.googleusercontent.com/d/1YkEOMnQnqElpZc65DuzhiQuTDr0OW7W5";
const logo2 = "https://lh3.googleusercontent.com/d/11mXCXzfR5q_6maU1Dv5kAeVJf--cuCqz";
const logo3 = "https://lh3.googleusercontent.com/d/1ZW6ytJNJTKVVJye0NAwetJie16cJp7yj";
const logo4 = "https://lh3.googleusercontent.com/d/1aIUcW750zwvUyfFruQOGzVSEhppVgWYz";
const logo5 = "https://lh3.googleusercontent.com/d/1LdImbhGsgRXskQxO35jRELfazcKVK_KA";
const logo6 = "https://lh3.googleusercontent.com/d/1b-XtebCFYV701cS2uLDAbIaZ13rqe_GC";
const logo7 = "https://lh3.googleusercontent.com/d/1gzRacTKbgPiz6YWPWG8XqjdolmINeE5O";
const logo8 = "https://lh3.googleusercontent.com/d/1YVIxL0E3io27-kSlDszc5w5DJPuXr7YU";
const logo9 = "https://lh3.googleusercontent.com/d/1NdirYjqFP3ddK7FdIxEUgFQ4pi8uPWrN";
const logo10 = "https://lh3.googleusercontent.com/d/1eu-xgN1j3XXAyZotgHxPp4KjsbO1xs3T";
const logo11 = "https://lh3.googleusercontent.com/d/1K7mjkBmjHlKYa4SoMkgQTPTKqIg6oil4";
const logo12 = "https://lh3.googleusercontent.com/d/11ebFG6LQ6pdlu_zKzSmMjfmWIGo_gtkN";
const logo13 = "https://lh3.googleusercontent.com/d/1hK-DbZ2ujh4RRfknqPz6qy431FBfivLl";
const logo14 = "https://lh3.googleusercontent.com/d/1g3g88NwV2MqOPTTUf8jvmXPRvMLa5Gy1";
const contactImage = "https://lh3.googleusercontent.com/d/1UZ0aPDSMqSq56HOX59egbtw0dnc9X1lz";

interface HomePageProps {
  setCurrentPage: (page: PageType) => void;
}

export function HomePage({ setCurrentPage }: HomePageProps) {
  // Array of hero images from Google Drive
  const heroImages = [
    "https://lh3.googleusercontent.com/d/1SKMDXHq0XdM7FT3ewluysds1XtcI5iXN",
    "https://lh3.googleusercontent.com/d/1gXKKKl7SRh-a2mjqlnNZQT8QUme2-Bxk",
    "https://lh3.googleusercontent.com/d/1SbhSaQxuny_flvoEwDO2InVt-1rLD1Gf",
    "https://lh3.googleusercontent.com/d/1cmUv7PfzYlJR1RpC8oRnJBjHm1Ddfvh-",
    "https://lh3.googleusercontent.com/d/1A-qLjZD-ENZCHiv9F4i1HshVLtTL4puK",
  ];

  // Randomly select one image on component mount
  const randomImage = useMemo(() => {
    return heroImages[Math.floor(Math.random() * heroImages.length)];
  }, []);

  return (
    <div className="min-h-[80vh]">
      {/* Hero Section with Random Image - Full width, minimal design */}
      <div 
        className="group cursor-pointer transition-opacity hover:opacity-95"
        onClick={() => window.location.reload()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            window.location.reload();
          }
        }}
        aria-label="Click to see another image"
      >
        <div className="w-full">
          <ImageWithFallback
            src={randomImage}
            alt="Kay Smythe Hill - Click to refresh"
            className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      {/* About Section */}
      <div className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24">
        <p className="text-center leading-relaxed">
          Kay Smythe Hill is a writer and researcher who specializes in contemporary social sciences, ancient histories, and human and physical geographies.
        </p>
      </div>

      {/* Kay's Work Headline */}
      <div className="mx-auto max-w-3xl px-6 pb-8 md:px-8">
        <h2 className="text-center font-bold">KAY'S WORK</h2>
      </div>

      {/* Featured Publications/Brands Logo Grid */}
      <div className="mx-auto max-w-5xl px-6 pb-16 md:px-8 md:pb-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-12">
          <a 
            href="https://www.youtube.com/@WanderingWolf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo1} alt="Wandering Wolf Productions" className="h-24 w-24 object-contain md:h-32 md:w-32" />
          </a>
          <a 
            href="https://dailycaller.com/author/KSmythe/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo2} alt="Daily Caller" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://x.com/FLVoiceNews/status/1952826452233093608" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo3} alt="Florida's Voice" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.instagram.com/kaysmythehill/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo4} alt="Newsmax" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.youtube.com/results?search_query=kay+smythe+hill+joe+pags" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo5} alt="The Joe Pags Show" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://thespectator.com/topic/climate-racism-real-environment/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo6} alt="Scripps News" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.youtube.com/watch?v=r4xzFWW-FAA" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo7} alt="The Why Files" className="h-24 w-24 object-contain md:h-32 md:w-32" />
          </a>
          <div className="flex items-center justify-center">
            <ImageWithFallback src={logo8} alt="The Tab" className="h-24 w-auto object-contain md:h-32" />
          </div>
          <a 
            href="https://x.com/TheFirstonTV/status/1996047989748724103" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo9} alt="The First" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.youtube.com/watch?v=62oC_dfX5Uk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo10} alt="The Sean Spicer Show" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.youtube.com/watch?v=V8mm1znkx84" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo11} alt="Hollywood in Toto" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <div className="flex items-center justify-center">
            <ImageWithFallback src={logo12} alt="Mike & Dave's Multiverse" className="h-24 w-auto object-contain md:h-32" />
          </div>
          <a 
            href="https://therightview.com/lara-trump-chrissy-clark-kay-smythe/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback src={logo13} alt="The Right View with Lara Trump" className="h-24 w-auto object-contain md:h-32" />
          </a>
          <a 
            href="https://www.youtube.com/watch?v=vwEAKZYpNtA" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center transition-opacity hover:opacity-70"
          >
            <ImageWithFallback 
              src={logo14} 
              alt="Breaking Ancient News" 
              className="h-24 w-auto object-contain md:h-32" 
            />
          </a>
        </div>
      </div>

      {/* Support Kay's Work Headline */}
      <div className="mx-auto max-w-3xl px-6 pb-8 md:px-8">
        <a 
          href="https://www.patreon.com/c/KaySmytheHill" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block text-center font-bold transition-opacity hover:opacity-70"
        >
          SUPPORT KAY'S WORK
        </a>
      </div>

      {/* Social Media Section */}
      <div className="mx-auto max-w-5xl px-6 pb-16 md:px-8 md:pb-24">
        <div className="flex items-center justify-center gap-8">
          <a 
            href="https://x.com/KaySmytheHill" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70"
            aria-label="X (Twitter)"
          >
            <XLogo className="h-8 w-8 md:h-10 md:w-10" />
          </a>
          <a 
            href="https://www.youtube.com/@KaySmytheHill" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70"
            aria-label="YouTube"
          >
            <Youtube className="h-8 w-8 md:h-10 md:w-10" />
          </a>
          <a 
            href="https://www.instagram.com/kaysmythehill/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70"
            aria-label="Instagram"
          >
            <Instagram className="h-8 w-8 md:h-10 md:w-10" />
          </a>
          <a 
            href="https://www.facebook.com/KaySmytheHill/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70"
            aria-label="Facebook"
          >
            <Facebook className="h-8 w-8 md:h-10 md:w-10" />
          </a>
        </div>
      </div>

      {/* Contact Image Link */}
      <div className="mx-auto max-w-5xl px-6 pb-16 md:px-8 md:pb-24">
        <button 
          onClick={() => {
            setCurrentPage("contact");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="block w-full cursor-pointer transition-opacity hover:opacity-90"
        >
          <ImageWithFallback 
            src={contactImage} 
            alt="Contact Kay Smythe Hill" 
            className="h-auto w-full object-cover"
          />
        </button>
      </div>
    </div>
  );
}