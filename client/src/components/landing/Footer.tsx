const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-lg font-bold">
          HASAR<span className="text-primary">.</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>GDPR Compliant</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 Hasar Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
