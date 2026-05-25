export default function About() {
    return (
        <section
            id="about"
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

            <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                <div>

                    <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">

                        Building

                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 text-transparent bg-clip-text">
                            {" "}digital experiences{" "}
                        </span>

                        with clean design.

                    </h2>

                    <div className="w-20 h-[3px] bg-gradient-to-r from-pink-500 to-cyan-400 rounded-full"></div>

                </div>

                <div className="relative">

                    <div className="p-8 rounded-2xl border border-slate-800/60 bg-slate-900/30 backdrop-blur-xl shadow-2xl hover:shadow-pink-500/5 hover:border-slate-700/80 transition duration-300">

                        <p className="text-slate-300 leading-8 text-base md:text-lg">

                            I am an Informatics undergraduate dedicated to building high-performing, scalable, and secure web applications. I majorly focus on optimizing system efficiency while keeping human-centered design at the forefront.

                            <br /><br />

                            Leveraging modern tools to turn complex workflows into intuitive web platforms, my core ecosystem relies heavily on{" "}

                            <span className="text-pink-400 font-semibold shadow-sm">
                                React.js
                            </span>

                            {" "}for client-side interactivity and{" "}

                            <span className="text-purple-400 font-semibold">
                                Laravel
                            </span>

                            {" "}for solid enterprise architectures.

                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">

                            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-pink-500/30 transition duration-300 group">

                                <p className="text-pink-400 text-lg font-bold mb-1 flex items-center gap-2">

                                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400"></span>

                                    Frontend

                                </p>

                                <p className="text-slate-400 text-xs leading-relaxed">
                                    React.js, Tailwind CSS, Next.js
                                </p>

                            </div>

                            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-purple-500/30 transition duration-300 group">

                                <p className="text-purple-400 text-lg font-bold mb-1 flex items-center gap-2">

                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>

                                    Backend

                                </p>

                                <p className="text-slate-400 text-xs leading-relaxed">
                                    Laravel, RESTful APIs, MySQL
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}