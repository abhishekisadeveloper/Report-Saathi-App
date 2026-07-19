export function NavBar({ brand, links, signInLabel }) {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
      <nav className="max-w-[800px] mx-auto flex justify-between items-center px-gutter h-16">
        <div className="font-headline-md text-headline-md font-bold text-primary">{brand}</div>
        <div className="hidden md:flex items-center gap-xl">
          {links.map((link, idx) => (
            <a
              key={link.label}
              className={`font-body-md text-body-md transition-colors ${
                idx === 0
                  ? "text-primary font-medium border-b border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
              href={link.url}
            >
              {link.label}
            </a>
          ))}
        </div>
        <button className="font-label-md text-label-md px-md py-sm border border-outline-variant rounded-lg text-primary hover:bg-surface-container-high transition-all">
          {signInLabel}
        </button>
      </nav>
    </header>
  );
}
