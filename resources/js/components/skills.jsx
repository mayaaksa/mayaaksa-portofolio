export default function Skills() {
    return (
        <section
            id="skills"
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

                <div className="text-center mb-20">

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Skills & Technologies
                    </h2>

                    <p className="text-slate-400 max-w-2xl mx-auto leading-8">
                        Technologies and tools I use to build modern,
                        scalable, and responsive digital experiences.
                    </p>

                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* FRONTEND */}
                    <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-pink-500/30 transition duration-300">

                        <h3 className="text-2xl font-bold mb-8 text-pink-400">
                            Frontend
                        </h3>

                        <div className="flex flex-wrap gap-3 justify-between">

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                                    className="w-5 h-5"
                                />

                                React.js

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                                    className="w-5 h-5 bg-white rounded-full"
                                />

                                Next.js

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                                    className="w-5 h-5"
                                />

                                JavaScript

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://vitejs.dev/logo.svg"
                                    className="w-5 h-5"
                                />

                                Vite

                            </span>

                                                        <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg"
                                    className="w-5 h-5"
                                />

                                Tailwind CSS

                            </span>

                        </div>

                    </div>

                    {/* BACKEND */}
                    <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-500/30 transition duration-300">

                        <h3 className="text-2xl font-bold mb-8 text-purple-400">
                            Backend
                        </h3>

                        <div className="flex flex-wrap gap-3 justify-between">

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://laravel.com/img/logomark.min.svg"
                                    className="w-5 h-5"
                                />

                                Laravel

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
                                    className="w-5 h-5"
                                />

                                PHP

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm">
                                REST API
                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                                    className="w-5 h-5"
                                />

                                MySQL

                            </span>

                        </div>

                    </div>

                    {/* TOOLS */}
                    <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-fuchsia-500/30 transition duration-300">

                        <h3 className="text-2xl font-bold mb-8 text-fuchsia-400">
                            Tools
                        </h3>

                        <div className="flex flex-wrap gap-3 justify-between">

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                                    className="w-5 h-5 invert"
                                />

                                GitHub

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
                                    className="w-5 h-5"
                                />

                                VS Code

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-sm flex items-center gap-3">

                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                                    className="w-5 h-5"
                                />

                                Figma

                            </span>

                            <span className="min-w-[140px] flex-1 px-4 py-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-sm">
                                Laragon
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}