export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/5">

            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                <h1 className="text-3xl font-bold logo">
                    <span className="text-pink-400">aksa</span>
                    <span className="text-cyan-300">space</span>
                </h1>

                <div className="hidden md:flex items-center gap-3 text-sm font-medium">

                    <a
                        href="#about"
                        className="px-4 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition duration-300"
                    >
                        About
                    </a>

                    <a
                        href="#projects"
                        className="px-4 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition duration-300"
                    >
                        Projects
                    </a>

                    <a
                        href="#skills"
                        className="px-4 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition duration-300"
                    >
                        Skills
                    </a>

                    <a
                        href="#experience"
                        className="px-4 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition duration-300"
                    >
                        Experience
                    </a>

                    <a
                        href="#contact"
                        className="px-4 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition duration-300"
                    >
                        Contact
                    </a>

                </div>

            </div>

        </nav>
    )
}