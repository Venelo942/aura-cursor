const SkillTag = ({ label }: { label: string }) => (
  <span className="px-4 py-2 text-sm font-body border border-gold/20 rounded-full text-foreground/80 bg-secondary/50 hover:border-gold/40 transition-colors duration-300">
    {label}
  </span>
);

const SkillGroup = ({ title, items }: { title: string; items: string[] }) => (
  <div className="space-y-4">
    <h3 className="font-display text-lg text-gold/80 font-medium">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <SkillTag key={item} label={item} />
      ))}
    </div>
  </div>
);

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-3xl space-y-16 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gold gold-glow text-center">
          Skills & Languages
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical */}
          <SkillGroup
            title="Technical"
            items={["HTML", "CSS", "Basic AI Tools", "Basic Electrical Repair"]}
          />

          {/* Creative */}
          <SkillGroup
            title="Creative"
            items={["Branding Concepts", "UI Design", "Product Visualization"]}
          />
        </div>

        {/* Languages */}
        <div className="space-y-8">
          <h3 className="font-display text-xl text-gold/80 font-medium text-center">Languages</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-body">Speaking</p>
              <ul className="space-y-1.5 font-body text-foreground/80 text-sm">
                <li>Thai</li>
                <li>Burmese</li>
                <li>Tavoyan</li>
                <li>English (A2)</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-body">Listening</p>
              <ul className="space-y-1.5 font-body text-foreground/80 text-sm">
                <li>Burmese</li>
                <li>Tavoyan</li>
                <li>Thai</li>
                <li>Isan</li>
                <li>Lao</li>
                <li>Arakanese</li>
                <li>Some Lolo-Burman languages</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-body">Writing</p>
              <ul className="space-y-1.5 font-body text-foreground/80 text-sm">
                <li>Burmese</li>
                <li>Thai (basic)</li>
                <li>English</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
