export default function Projects() {
    return (
        <section
            id="projects"
            className="relative py-32 px-6 overflow-hidden text-white"
        >

            {/* CONTINUOUS GLOW */}
            <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl"></div>

            {/* GRID */}
            <div
                className="absolute inset-0 opacity-[0.05]
                bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
                bg-[size:40px_40px]"
            >
            </div>

            <div className="relative max-w-7xl mx-auto">

                {/* HEADER */}
                <div className="text-center mb-20">

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">

                        Featured

                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 text-transparent bg-clip-text">
                            {" "}Projects
                        </span>

                    </h2>

                    <p className="text-slate-400 max-w-2xl mx-auto leading-8">
                        Selected projects showcasing my passion for modern UI,
                        responsive web development, and scalable applications.
                    </p>

                </div>

                {/* PROJECTS GRID */}
                <div className="grid md:grid-cols-2 gap-8">

                    {/* PROJECT 1 */}
                    <div className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:border-pink-500/30 transition duration-500">

                        {/* IMAGE */}
                        <div className="relative overflow-hidden h-[260px]">

                            <img
                                src="/images/Screenshot 2026-05-25 225616.png"
                                alt="Project 1"
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                        </div>

                        {/* CONTENT */}
                        <div className="p-8">

                            <div className="flex items-center gap-3 mb-4 flex-wrap">

                                <span className="px-3 py-1 rounded-lg text-xs bg-pink-500/10 border border-pink-500/20 text-pink-300">
                                    HTML
                                </span>

                                <span className="px-3 py-1 rounded-lg text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                                    JavaScript
                                </span>

                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Batik Pring Sedapur E-commerce
                            </h3>

                            <p className="text-slate-400 leading-7 mb-6">
                                A minimalist and interactive e-commerce platform showcasing traditional Batik Pring Sedapur. Engineered with raw HTML and JavaScript, focusing on a clean, responsive UI/UX and smooth client-side interactions without the overhead of heavy frameworks.
                            </p>

                            <div className="flex gap-4">

                                <a
                                    href="https://github.com/mayaaksa/batik-pring-pemweb"
                                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 font-semibold hover:scale-105 transition"
                                >
                                    GitHub
                                </a>

                            </div>

                        </div>

                    </div>

                    {/* PROJECT 2 */}
                    <div className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-500/30 transition duration-500">

                        {/* IMAGE */}
                        <div className="relative overflow-hidden h-[260px]">

                            <img
                                src="\images\Screenshot 2026-05-25 230945.png"
                                alt="Project 2"
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                        </div>

                        {/* CONTENT */}
                        <div className="p-8">

                            <div className="flex items-center gap-3 mb-4 flex-wrap">

                                <span className="px-3 py-1 rounded-lg text-xs bg-pink-500/10 border border-pink-500/20 text-pink-300">
                                    Laravel
                                </span>

                                <span className="px-3 py-1 rounded-lg text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                                    React.js
                                </span>

                                <span className="px-3 py-1 rounded-lg text-xs bg-purple-500/10 border border-purple-500/20 text-purple-300">
                                    Vite
                                </span>

                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Portfolio Website
                            </h3>

                            <p className="text-slate-400 leading-7 mb-6">
                                Personal portfolio website featuring modern
                                UI/UX, smooth animations, responsive layouts,
                                and interactive user experiences.
                            </p>

                            <div className="flex gap-4">

                                <a
                                    href="#"
                                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 font-semibold hover:scale-105 transition"
                                >
                                    GitHub
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}