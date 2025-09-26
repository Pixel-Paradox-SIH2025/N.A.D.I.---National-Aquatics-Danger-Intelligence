import { Shield, Waves, AlertTriangle, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b glass-card shadow-ocean">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative p-1">
              <img src="/nadi-logo.png" alt="N.A.D.I. Logo" className="h-10 w-10 rounded-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient-ocean">N.A.D.I.</h1>
              <p className="text-xs text-muted-foreground">National Aquatics Danger Intelligence</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#dashboard" className="text-sm font-medium text-foreground hover:text-accent transition-smooth">
              Dashboard
            </a>
            <a href="#report" className="text-sm font-medium text-foreground hover:text-accent transition-smooth">
              Report Hazard
            </a>
            <a href="#alerts" className="text-sm font-medium text-foreground hover:text-accent transition-smooth">
              Live Alerts
            </a>
            
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="outline" size="sm" className="interactive-scale bg-sky-100">
              Sign In
            </Button>
            <Button variant="emergency" size="sm" className="relative hover-lift">
              <AlertTriangle className="h-4 w-4" />
              Emergency Report
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background/95 backdrop-blur-sm py-4">
            <nav className="flex flex-col space-y-3">
              <a href="#dashboard" className="text-sm font-medium text-foreground hover:text-accent px-4 py-2">
                Dashboard
              </a>
              <a href="#report" className="text-sm font-medium text-foreground hover:text-accent px-4 py-2">
                Report Hazard
              </a>
              <a href="#alerts" className="text-sm font-medium text-foreground hover:text-accent px-4 py-2">
                Live Alerts
              </a>
              <a href="#about" className="text-sm font-medium text-foreground hover:text-accent px-4 py-2">
                About
              </a>
              <div className="flex flex-col space-y-2 px-4 pt-2">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
                <Button variant="emergency" size="sm">
                  <AlertTriangle className="h-4 w-4" />
                  Emergency Report
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;