export default function Subscribe() {

    return <>
        <section className="max-w-7xl mx-auto px-6 mb-32">
            <div className="blue-ciel-gradient rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-surface-container-lowest/10 opacity-30 pointer-events-none"></div>
                <div className="relative z-10">
                    <h2 className="text-on-primary text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Join the Atmosphere</h2>
                    <p className="text-on-primary/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Get weekly updates on the latest free AI tools and experimental features added to our directory.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <input className="bg-surface-container-lowest/20 border-none placeholder:text-on-primary/60 text-on-primary rounded-full px-8 py-4 w-full md:w-96 atmospheric-blur ring-1 ring-white/20 focus:ring-white/40" placeholder="Enter your email" type="email" />
                        <button className="bg-white text-primary font-bold px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all">Subscribe</button>
                    </div>
                </div>
            </div>
        </section>

    </>
}