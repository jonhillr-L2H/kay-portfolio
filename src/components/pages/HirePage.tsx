import { PageType } from "../../App";

interface HirePageProps {
  setCurrentPage?: (page: PageType) => void;
}

export function HirePage({ setCurrentPage }: HirePageProps) {
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8">Hire Kay</h2>
        
        <div className="space-y-6">
          <p>
            Are you looking for research on a specific topic, writing for a personal, 
            professional, or academic project, or something else?
          </p>

          <p>
            You may have seen Kay's work across a multitude of platforms, and that's 
            because she loves writing and researching on just about anything and everything. 
            There is no project too big or too small for her to dig into, so why not get 
            in touch today to see if you can work together on something incredible?
          </p>

          <p>
            Please submit all media requests through the{" "}
            <a
              href="#contact"
              onClick={handleContactClick}
              className="underline underline-offset-4 transition-colors hover:text-primary"
            >
              CONTACT FORM
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
