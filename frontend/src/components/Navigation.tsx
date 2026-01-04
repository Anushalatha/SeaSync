import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import UserProfile from "./UserProfile";
import { 
  Waves, 
  Search, 
  LifeBuoy, 
  Thermometer, 
  Fish, 
  TreePine, 
  Database, 
  User,
  Menu,
  X
} from "lucide-react";
import Logo from "./Logo";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/home", icon: Waves },
    { name: "Rescue Network", path: "/rescue", icon: LifeBuoy },
    { name: "Oceanography", path: "/oceanography", icon: Thermometer },
    { name: "Fisheries", path: "/fisheries", icon: Fish },
    { name: "Biodiversity", path: "/biodiversity", icon: TreePine },
    { name: "Research API", path: "/research", icon: Database },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/home" className="flex items-center space-x-3">
            <div className="relative">
              <Logo className="h-8 w-8" />
              <div className="absolute -inset-1 bg-accent/20 rounded-full animate-ripple"></div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold bg-gradient-ocean bg-clip-text text-transparent">
                SeaSync
              </h1>
              <p className="text-xs text-muted-foreground">AI-Driven Marine Data</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-smooth ${
                    isActive(item.path)
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-sm mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search species, region, or dataset..."
                className="pl-10 bg-muted/50 border-muted-foreground/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <UserProfile />
            
            <Button size="sm" className="bg-gradient-coral hover:opacity-90 transition-smooth">
              <LifeBuoy className="h-4 w-4 mr-2" />
              Report Rescue
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t bg-card/95 backdrop-blur">
            <div className="px-2 py-4 space-y-2">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="pl-10 bg-muted/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-smooth ${
                      isActive(item.path)
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground/80 hover:text-foreground hover:bg-muted"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}

              <div className="pt-2 border-t border-border">
                <UserProfile />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;