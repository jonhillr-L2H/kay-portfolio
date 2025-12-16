import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ExternalLink } from "lucide-react";

export function WorkPage() {
  // Wandering Wolf Livestream videos
  const wanderingWolfVideos = [
    { id: "rIkHdTD59xs", url: "https://www.youtube.com/watch?v=rIkHdTD59xs" },
    { id: "85ZPjhsuLic", url: "https://www.youtube.com/watch?v=85ZPjhsuLic" },
    { id: "gjBMZ3PHACY", url: "https://www.youtube.com/watch?v=gjBMZ3PHACY" },
    { id: "zuFH599moCc", url: "https://www.youtube.com/watch?v=zuFH599moCc&t=62s" },
    { id: "WKurInFVyVc", url: "https://www.youtube.com/watch?v=WKurInFVyVc&t=1s" },
    { id: "RhV94ZqeFfs", url: "https://www.youtube.com/watch?v=RhV94ZqeFfs&t=6001s" },
    { id: "UqytjgY2sE4", url: "https://www.youtube.com/watch?v=UqytjgY2sE4&t=2s" },
  ];

  // The Why Files videos
  const whyFilesVideos = [
    { id: "r4xzFWW-FAA", url: "https://www.youtube.com/watch?v=r4xzFWW-FAA" },
    { id: "juyvnVL6V7g", url: "https://www.youtube.com/watch?v=juyvnVL6V7g" },
    { id: "9kUromZCP9M", url: "https://www.youtube.com/watch?v=9kUromZCP9M" },
    { id: "XLhMi6YEhsQ", url: "https://www.youtube.com/watch?v=XLhMi6YEhsQ" },
    { id: "_nGePkIW3Ac", url: "https://www.youtube.com/watch?v=_nGePkIW3Ac" },
    { id: "GDL70lKAz0A", url: "https://www.youtube.com/watch?v=GDL70lKAz0A" },
    { id: "EieUJvKrjo4", url: "https://www.youtube.com/watch?v=EieUJvKrjo4" },
    { id: "-HxKHUEwnug", url: "https://www.youtube.com/watch?v=-HxKHUEwnug" },
  ];

  // The Joe Pags Show videos
  const joePagsVideos = [
    { id: "FBs2_HkBOJs", url: "https://www.youtube.com/watch?v=FBs2_HkBOJs" },
    { id: "D2Tc3qm56is", url: "https://www.youtube.com/watch?v=D2Tc3qm56is" },
    { id: "1Lpt6Omi5Yk", url: "https://www.youtube.com/watch?v=1Lpt6Omi5Yk&t=1s" },
    { id: "yr9zFCC4nj4", url: "https://www.youtube.com/watch?v=yr9zFCC4nj4&t=1s" },
    { id: "1MvFR_K1Y0c", url: "https://www.youtube.com/watch?v=1MvFR_K1Y0c" },
  ];

  // Newsmax X/Twitter videos
  const newsmaxVideos = [
    { url: "https://x.com/KaySmytheHill/status/1998729157786628525", thumbnail: "https://lh3.googleusercontent.com/d/14TKv1Pc-S1RcUjLDeGi7i4tb4ID-dKa8" },
    { url: "https://x.com/KaySmytheHill/status/1902753499739545870/video/1", thumbnail: "https://lh3.googleusercontent.com/d/1IOgMJU2oJjnlPCuFaN03W2a9aR5PXaLI" },
    { url: "https://x.com/KaySmytheHill/status/1952726238889472345/video/1", thumbnail: "https://lh3.googleusercontent.com/d/1hpCWfp4CKZRb4f_lGgamrYw2wmVrXDuH" },
    { url: "https://x.com/KaySmytheHill/status/1980711881783538061/video/1", thumbnail: "https://lh3.googleusercontent.com/d/1hpCWfp4CKZRb4f_lGgamrYw2wmVrXDuH" },
    { url: "https://x.com/KaySmytheHill/status/1981819593359577394/video/1", thumbnail: "https://lh3.googleusercontent.com/d/1omWLijTSvwcbceqf81dL9jWKKIrOeElP" },
  ];

  // More videos
  const moreVideos = [
    { id: "lMExi1EcIeg", url: "https://www.youtube.com/watch?v=lMExi1EcIeg&t=3s" },
    { id: "bHwD8tdQRjA", url: "https://www.youtube.com/watch?v=bHwD8tdQRjA" },
    { id: "R5bpJEfQdKE", url: "https://www.youtube.com/watch?v=R5bpJEfQdKE" },
    { id: "0bnPlcFyd4Q", url: "https://www.youtube.com/watch?v=0bnPlcFyd4Q" },
    { id: "sEpNV7ftKok", url: "https://www.youtube.com/watch?v=sEpNV7ftKok" },
    { id: "kUhQkmqgsMI", url: "https://www.youtube.com/watch?v=kUhQkmqgsMI" },
    { id: "62oC_dfX5Uk", url: "https://www.youtube.com/watch?v=62oC_dfX5Uk" },
    { id: "vXGnKfoV0tg", url: "https://www.youtube.com/watch?v=vXGnKfoV0tg" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <div className="space-y-16 md:space-y-24">
        {/* Section 1: Wandering Wolf Livestream */}
        <section>
          <a 
            href="https://www.youtube.com/@WanderingWolf"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 block transition-opacity hover:opacity-70"
          >
            <h2 className="font-bold">Wandering Wolf Livestream</h2>
          </a>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wanderingWolfVideos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden transition-opacity hover:opacity-90"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#282a29]">
                  <ImageWithFallback
                    src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    alt="Wandering Wolf video"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Section 2: The Why Files */}
        <section>
          <h2 className="mb-8 font-bold">The Why Files</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyFilesVideos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden transition-opacity hover:opacity-90"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#282a29]">
                  <ImageWithFallback
                    src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    alt="The Why Files video"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Section 3: The Joe Pags Show / Unshaken & Unafraid With Joe Pags */}
        <section>
          <h2 className="mb-8 font-bold">The Joe Pags Show / Unshaken & Unafraid With Joe Pags</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {joePagsVideos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden transition-opacity hover:opacity-90"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#282a29]">
                  <ImageWithFallback
                    src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    alt="Joe Pags Show video"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Section 4: NEWSMAX */}
        <section>
          <h2 className="mb-8 font-bold">NEWSMAX</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsmaxVideos.map((video, index) => (
              <a
                key={index}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden transition-opacity hover:opacity-90"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#282a29]">
                  <ImageWithFallback
                    src={video.thumbnail}
                    alt="NEWSMAX video"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Section 5: MORE! */}
        <section>
          <h2 className="mb-8 font-bold">MORE!</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreVideos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden transition-opacity hover:opacity-90"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#282a29]">
                  <ImageWithFallback
                    src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    alt="Video"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}