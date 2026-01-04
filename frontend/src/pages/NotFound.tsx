import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Waves, Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-surface p-4">
      <div className="text-center max-w-md mx-auto">
        <div className="mb-6">
          <div className="relative mx-auto w-24 h-24 mb-4">
            <Waves className="w-full h-full text-accent animate-wave opacity-30" />
            <AlertTriangle className="absolute inset-0 m-auto w-12 h-12 text-warning" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Ocean Page Not Found</h2>
        <p className="text-lg text-muted-foreground mb-8">
          The page you're looking for seems to have drifted away with the current.
        </p>
        
        <div className="space-y-4">
          <Button 
            asChild 
            className="bg-gradient-coral hover:opacity-90 shadow-wave transition-wave"
          >
            <a href="/">
              <Home className="h-4 w-4 mr-2" />
              Return to Harbor
            </a>
          </Button>
          
          <div className="text-sm text-muted-foreground">
            <p>Lost at sea? Try navigating back to our main platform.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
