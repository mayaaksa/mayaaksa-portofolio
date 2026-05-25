export default function Experience() {
    return (
        <section
            id="experience"
            className="relative py-32 px-6 overflow-hidden text-white"
        >

            {/* CONTINUOUS GLOW */}
            <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"></div>

            {/* GRID */}
            <div
                className="absolute inset-0 opacity-[0.05]
                bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
                bg-[size:40px_40px]"
            >
            </div>

            <div className="relative max-w-6xl mx-auto">

                {/* HEADER */}
                <div className="text-center mb-20">

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">

                        Work &

                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 text-transparent bg-clip-text">
                            {" "}Organization
                        </span>

                    </h2>

                    <p className="text-slate-400 max-w-2xl mx-auto leading-8">
                        My journey in developing digital products,
                        designing interfaces, and exploring modern
                        web technologies.
                    </p>

                </div>

                {/* TIMELINE */}
                <div className="relative border-l border-white/10 ml-4 space-y-12">

                <div className="relative pl-10">

                        <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-lg shadow-cyan-500/40"></div>

                        <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-500/30 transition duration-300">

                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

                                <h3 className="text-2xl font-bold">
                                    Informatics Undergraduate
                                </h3>

                                <span className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm">
                                    2024 - Present
                                </span>

                            </div>

                            <p className="text-purple-400 font-medium mb-4">
                                at UPN "Veteran" Jawa Timur
                            </p>

                            <p className="text-slate-400 leading-8">
                                An Informatics undergraduate dedicated to focus on bridging theoretical computer science concepts with modern web technologies, actively building real-world projects to strengthen my practical skills and deliver optimized digital solutions.
                            </p>

                        </div>

                    </div>

                    <div className="relative pl-10">

                        <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg shadow-pink-500/40"></div>

                        <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-pink-500/30 transition duration-300">

                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

                                <h3 className="text-2xl font-bold">
                                    Web Developer
                                </h3>

                                <span className="px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-300 text-sm">
                                    2025 - Present
                                </span>

                            </div>

                            <p className="text-pink-400 font-medium mb-4">
                                Personal & Academic Projects
                            </p>

                            <p className="text-slate-400 leading-8">
                                Developing responsive and interactive
                                web applications using React.js,
                                Laravel, Tailwind CSS, and modern UI
                                practices focused on performance and
                                user experience.
                            </p>

                        </div>

                    </div>

                    <div className="relative pl-10">

                        <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-lg shadow-cyan-500/40"></div>

                        <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-500/30 transition duration-300">

                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

                                <h3 className="text-2xl font-bold">
                                    Head of Creative Economy Himatifa
                                </h3>

                                <span className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm">
                                    2025 - Present
                                </span>

                            </div>

                            <p className="text-cyan-400 font-medium mb-4">
                                at UPN "Veteran" Jawa Timur
                            </p>

                            <p className="text-slate-400 leading-8">
An active student organization dedicated to fostering academic excellence and professional growth for Informatics students. Contributed to driving fundraising, managing community events, and bridging student aspirations and academic development.
                            </p>

                        </div>

                    </div>

                    <div className="relative pl-10">

                        <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/40"></div>

                        <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-500/30 transition duration-300">

                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

                                <h3 className="text-2xl font-bold">
                                    Hosted 4+ Community Events
                                </h3>

                                <span className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm">
                                    Present
                                </span>

                            </div>

                            <p className="text-purple-400 font-medium mb-4">
                                Himpunan Mahasiswa Informatika
                            </p>

                            <p className="text-slate-400 leading-8">
An experienced Master of Ceremonies with a proven track record of hosting 5+ academic seminars, tech workshops, and student-led events.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}