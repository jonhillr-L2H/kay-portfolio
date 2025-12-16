import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { PageType } from "../App";

interface HeaderProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigation = (page: PageType) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    { label: "Home", page: "home" as PageType },
    { label: "About", page: "about" as PageType },
    { label: "Kay's Work", page: "work" as PageType },
    { label: "Hire Kay", page: "hire" as PageType },
    { label: "Contact", page: "contact" as PageType },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Title */}
          <button
            onClick={() => handleNavigation("home")}
            className="transition-opacity hover:opacity-80"
          >
            <h1 className="tracking-wider">KAY SMYTHE HILL</h1>
          </button>

          {/* Desktop Navigation - Hidden */}
          <nav className="hidden">
            {/* Navigation handled via burger menu */}
          </nav>

          {/* Burger Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="ml-auto"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <nav className="border-t border-border py-4">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => handleNavigation(item.page)}
                    className={`block w-full text-left transition-colors hover:text-primary ${
                      currentPage === item.page ? "text-primary" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}