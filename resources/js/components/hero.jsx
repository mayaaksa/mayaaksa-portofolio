export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center px-6 overflow-hidden">

            {/* GRADIENT GLOW */}
            <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

            <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

            {/* GRID BACKGROUND */}
            <div
                className="absolute inset-0 opacity-[0.05]
                bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
                bg-[size:40px_40px]"
            >
            </div>

            <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT CONTENT */}
                <div>

                    <h2 className="text-2xl font-semibold text-pink-400 mb-3">
                        Hello, I'm
                    </h2>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">

                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 text-transparent bg-clip-text">
                            Maya Aksa Fibellanindy
                        </span>

                    </h1>

                    <p className="text-slate-400 leading-7 mb-8 max-w-xl">

                        Crafting the future of the web, one clean pixel <br/>
                        and optimized line of code at a time. Specializing in<br/> 
                        Laravel, React.js, and user-centric UI/UX design.

                    </p>

                    <div className="flex gap-4 flex-wrap">

                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition shadow-lg shadow-pink-500/20"
                        >
                            View Projects
                        </a>

                        <a
                            href="#contact"
                            className="px-8 py-4 rounded-xl font-semibold border border-slate-700 hover:border-pink-400 hover:shadow-lg hover:shadow-pink-500/10 transition"
                        >
                            Contact
                        </a>

                    </div>

                </div>

                {/* RIGHT IMAGE */}
                <div className="flex justify-center">

                    <div className="relative group">

                        <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition"></div>

                        <div className="relative w-[360px] h-[560px] rounded-3xl overflow-hidden border border-slate-800/60 backdrop-blur-xl shadow-2xl">

                            <img
                                src="/images/MOI_2085.JPG"
                                alt="Maya Aksa"
                                className="w-full h-full object-cover hover:scale-105 transition duration-500"
                            />

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}