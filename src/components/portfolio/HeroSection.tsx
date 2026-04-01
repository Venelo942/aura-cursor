import founderPhoto from "@/assets/founder-photo.png";
import logo from "@/assets/logo.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(43_72%_55%_/_0.04)_0%,_transparent_70%)]" />

      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col items-center gap-12">
          {/* Logo */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <img
              src={logo}
              alt="TOBAMINE Empire"
               className="w-16 h-16 rounded-full object-cover border border-gold/20 transition-all duration-700 hover:scale-110 hover:border-gold/50 hover:shadow-[0_0_20px_hsl(var(--gold)/0.15)]"
            />
          </div>

          {/* Photo */}
          <div
            className="opacity-0 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-gold/30 gold-border-glow group cursor-pointer transition-all duration-700 hover:border-gold/60 hover:shadow-[0_0_30px_hsl(var(--gold)/0.15)]">
              <img
                src={founderPhoto}
                alt="Tobamine Founder"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          {/* Real Name */}
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.55s" }}>
            <p className="font-display text-lg md:text-xl text-gold/90 gold-glow tracking-wide">
              Thet Htet Myat Htun
            </p>
          </div>

          {/* Name & Title */}
          <div className="text-center space-y-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-gold gold-glow tracking-wide">
              Tobamine Founder
            </h1>
            <p className="font-body text-sm md:text-base tracking-[0.25em] uppercase text-muted-foreground">
              Web Designer • Creative Builder • Multilingual Communicator
            </p>
          </div>
        </div>
      </div>

      {/* Bottom fade line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
};

export default HeroSection;
