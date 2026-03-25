export default function SearchHero() {

    return <>
        <header className="relative overflow-hidden pt-16 pb-24 px-6">
            <div className="max-w-7xl mx-auto text-center relative z-10">
                <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface tracking-tight mb-6">
                    AI Explorer
                </h1>
                <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12">
                    Discover a curated atmosphere of weightless digital tools. High-performance AI models, accessible for free.
                </p>
                <div className="max-w-3xl mx-auto relative group">
                    <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full scale-110"></div>
                    <div className="relative flex items-center bg-surface-container-lowest p-2 rounded-full shadow-xl shadow-primary/5">
                        <span className="material-symbols-outlined ml-4 text-on-surface-variant">search</span>
                        <input className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-on-surface font-body placeholder:text-outline-variant" placeholder="Search for text generators, art creators, or code assistants..." type="text" />
                        <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold text-sm tracking-wide">Search</button>
                    </div>
                </div>
            </div>
        </header>
    </>
}