import Logo from "@/components/Logo";
export const Brand = ({ subtitle }: { subtitle: string }) => (
  <div className="text-center mb-8">
    <div className="flex justify-center mb-4">
      <div className="relative">
        <Logo className="h-12 w-12" />
        <div className="absolute -inset-1 bg-primary-foreground/15 rounded-full animate-ripple"></div>
      </div>
    </div>
    <h1 className="text-2xl font-bold text-primary-foreground">SeaSync</h1>
    <p className="text-primary-foreground/80">{subtitle}</p>
  </div>
);


