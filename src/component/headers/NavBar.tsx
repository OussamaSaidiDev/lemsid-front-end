export default function MyHeader() {
  return (
    <>
      <nav className="w-full top-0 sticky z-50 bg-[#f3f7fb] dark:bg-slate-900 h-16 transition-all duration-300">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-16">
          <div className="text-xl font-bold text-[#00618c] dark:text-[#00b3fe] tracking-tighter">AIPortfolio</div>
          <div className="hidden md:flex items-center gap-8">
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-[#00618c] dark:text-[#00b3fe] border-b-2 border-[#00618c] pb-1" href="#">Models</a>
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-on-surface-variant dark:text-slate-400 hover:text-[#00618c] transition-colors duration-200" href="#">Datasets</a>
            <a className="font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-tight text-on-surface-variant dark:text-slate-400 hover:text-[#00618c] transition-colors duration-200" href="#">About</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">search</button>
            <button className="blue-ciel-gradient text-on-primary px-6 py-2 rounded-full text-sm font-semibold tracking-tight shadow-lg shadow-primary/10 active:opacity-80 transition-all">Get Started</button>
          </div>
        </div>
      </nav>
    </>
  );
}
