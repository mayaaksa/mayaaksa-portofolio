export default function Contact() {
    return (
        <section
            id="contact"
            className="relative py-32 px-6 overflow-hidden text-white"
        >

            {/* CONTINUOUS GLOW */}
            <div className="absolute top-[-120px] right-[-120px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-[-120px] left-[-120px] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl"></div>

            {/* GRID */}
            <div
                className="absolute inset-0 opacity-[0.05]
                bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
                bg-[size:40px_40px]"
            >
            </div>

            <div className="relative max-w-4xl mx-auto text-center">

                <h2 className="text-4xl md:text-5xl font-bold mb-6">

                    Let's

                    <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 text-transparent bg-clip-text">
                        {" "}Work Together
                    </span>

                </h2>

                <p className="text-slate-400 leading-8 mb-12 max-w-2xl mx-auto">
                    Interested in collaborating or building something amazing?
                    Feel free to reach out through email or connect with me
                    on social media platforms.
                </p>

                {/* BUTTON */}
                <a
                    href="mailto:maya@example.com"
                    className="inline-block px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition shadow-lg shadow-pink-500/20 mb-12"
                >
                    Contact Me
                </a>

                {/* SOCIALS */}
                <div className="flex justify-center gap-5 flex-wrap">

                    {/* GITHUB */}
                    <a
                        href="https://github.com/mayaaksa"
                        target="_blank"
                        className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:border-pink-500/40 hover:scale-110 transition"
                    >
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                            className="w-6 h-6 invert"
                        />
                    </a>

                    {/* LINKEDIN */}
                    <a
                        href="https://www.linkedin.com/in/maya-aksa-fibellanindy-ab3229329/"
                        target="_blank"
                        className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:border-pink-500/40 hover:scale-110 transition"
                    >
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                            className="w-6 h-6"
                        />
                    </a>

                    {/* INSTAGRAM */}
                    <a
                        href="https://instagram.com/mayaaksaa"
                        target="_blank"
                        className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:border-pink-500/40 hover:scale-110 transition"
                    >
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
                            className="w-6 h-6"
                        />
                    </a>

                </div>

            </div>

        </section>
    )
}