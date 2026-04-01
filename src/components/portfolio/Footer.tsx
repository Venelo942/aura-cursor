import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer id="contact" className="py-12 px-6 border-t border-gold/10">
      <div className="container mx-auto flex flex-col items-center gap-4">
        <img src={logo} alt="TOBAMINE Empire" className="w-10 h-10 rounded-full object-cover opacity-60 transition-all duration-700 hover:opacity-100 hover:scale-110 hover:shadow-[0_0_20px_hsl(var(--gold)/0.15)]" />
        <p className="text-xs text-muted-foreground font-body tracking-widest uppercase">
          TOBAMINE Empire © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
