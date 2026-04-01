const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-2xl text-center space-y-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gold gold-glow">
          About
        </h2>
        <p className="font-body text-foreground/80 leading-relaxed text-base md:text-lg">
          I build digital experiences and creative brand concepts. My focus is on web design,
          visual identity, and bringing ideas to life through simple but powerful execution.
          I am continuously improving my technical and communication skills while exploring
          new creative directions.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
