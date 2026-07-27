function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#131313] px-[5vw] py-12">
      <div className="container-wide flex flex-col items-center justify-between gap-8 md:flex-row">
        <p className="font-display text-xl font-bold tracking-[-0.04em] text-[#e2e2e2]">
          ANAS ELIDRISSI
        </p>
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2]/40">
          © 2026 Anas Elidrissi. All rights reserved.
        </p>
        <div className="flex gap-8">
          {[
            ['LinkedIn', 'https://www.linkedin.com/in/anas-el-idrissi-71b739328/'],
            ['GitHub', 'https://github.com/Anasdev102'],
          ].map(([link, href]) => (
            <a
              key={link}
              href={href}
              className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#bac9cd] transition hover:text-[#e2e2e2]"
              target="_blank"
              rel="noreferrer"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
