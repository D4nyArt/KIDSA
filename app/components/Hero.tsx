export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-teal-50 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-20 right-0 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="text-center lg:text-left relative z-10">
                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-primary-100 mb-6">
                            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                            <span className="text-sm font-medium text-primary-700">
                                Consultorio Pediátrico Especializado
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Cuidando lo que{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-primary-600">
                                más quieres
                            </span>{" "}
                            en KIDSA
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                            Un equipo de pediatras comprometidos con la salud y bienestar de tus hijos.
                            Atención médica de calidad con calidez humana.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <a
                                href="#agendar"
                                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-accent-500/25 transition-all duration-300 hover:-translate-y-1"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                </svg>
                                Agendar Consulta
                            </a>

                            <a
                                href="#medicos"
                                className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-full font-semibold text-lg border border-gray-200 hover:border-primary-300 hover:text-primary-600 transition-all duration-300"
                            >
                                Conoce al Equipo
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </a>
                        </div>

                        {/* Quick Stats */}
                        <div className="flex flex-wrap gap-8 mt-12 justify-center lg:justify-start">
                            <div>
                                <div className="text-3xl font-bold text-primary-600">15+</div>
                                <div className="text-sm text-gray-500">Años de experiencia</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-teal-600">5000+</div>
                                <div className="text-sm text-gray-500">Pacientes felices</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-accent-600">3</div>
                                <div className="text-sm text-gray-500">Médicos especialistas</div>
                            </div>
                        </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="relative lg:order-last order-first">
                        <div className="relative z-10">
                            {/* Main Image Placeholder */}
                            <div className="bg-gradient-to-br from-primary-100 to-teal-100 rounded-3xl aspect-[4/3] flex items-center justify-center overflow-hidden shadow-2xl shadow-primary-200/50">
                                <div className="text-center p-8">
                                    <div className="w-24 h-24 mx-auto bg-white/80 rounded-full flex items-center justify-center mb-4">
                                        <svg
                                            className="w-12 h-12 text-primary-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.5}
                                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-primary-600 font-medium">
                                        Foto del Equipo Médico
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Placeholder - 800x600px
                                    </p>
                                </div>
                            </div>

                            {/* Floating Card */}
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-accent-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-900">Certificados</div>
                                    <div className="text-sm text-gray-500">Médicos titulados</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
