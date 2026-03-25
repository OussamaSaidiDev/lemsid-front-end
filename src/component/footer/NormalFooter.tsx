export default function NormalFooter() {

    return <>
        <footer className="bg-surface-container-low dark:bg-slate-950 py-12 border-t border-outline-variant/15">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
                <div>
                    <div className="text-lg font-semibold text-[#2a2f32] dark:text-white mb-4">AIPortfolio</div>
                    <p className="font-['Plus_Jakarta_Sans'] text-xs text-on-surface-variant">© 2024 AI Portfolio. Built for the atmosphere.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="font-bold text-xs uppercase tracking-widest text-primary mb-2">Navigation</span>
                    <a className="font-['Plus_Jakarta_Sans'] text-xs text-on-surface-variant hover:underline decoration-[#00b3fe] transition-all" href="#">Terms</a>
                    <a className="font-['Plus_Jakarta_Sans'] text-xs text-on-surface-variant hover:underline decoration-[#00b3fe] transition-all" href="#">Privacy</a>
                </div>
                <div className="flex flex-col gap-2">
                    <span className="font-bold text-xs uppercase tracking-widest text-primary mb-2">Connect</span>
                    <a className="font-['Plus_Jakarta_Sans'] text-xs text-on-surface-variant hover:underline decoration-[#00b3fe] transition-all" href="#">Github</a>
                    <a className="font-['Plus_Jakarta_Sans'] text-xs text-on-surface-variant hover:underline decoration-[#00b3fe] transition-all" href="#">Discord</a>
                </div>
            </div>
        </footer>
    </>
}