export default function ClinicInfo() {
    const schedules = [
        { day: "Lunes - Viernes", hours: "9:00 AM - 7:00 PM" },
        { day: "Sábados", hours: "9:00 AM - 2:00 PM" },
        { day: "Domingos", hours: "Cerrado" },
    ];

    return (
        <section id="ubicacion" className="py-20 bg-gradient-to-b from-white to-primary-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                        Encuéntranos
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Nuestro Consultorio
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Ubicados en un espacio diseñado para la comodidad de tu familia
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Info Cards */}
                    <div className="space-y-6">
                        {/* Location Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg shadow-primary-100/50 border border-gray-100">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                                    <svg
                                        className="w-6 h-6 text-primary-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                                        Hospital El Nevado
                                    </h3>
                                    <p className="text-gray-600">
                                        Cerro de La Estrella 100, Benito Juárez<br />
                                        50190 Toluca de Lerdo, Méx.
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        Consultorio 456, Piso 4
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Schedule Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg shadow-primary-100/50 border border-gray-100">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                                    <svg
                                        className="w-6 h-6 text-teal-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 text-lg mb-3">
                                        Horarios de Atención
                                    </h3>
                                    <div className="space-y-2">
                                        {schedules.map((schedule, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                                            >
                                                <span className="text-gray-600">{schedule.day}</span>
                                                <span className={`font-medium ${schedule.hours === "Cerrado" ? "text-red-500" : "text-gray-900"}`}>
                                                    {schedule.hours}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg shadow-primary-100/50 border border-gray-100">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center shrink-0">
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
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                                        Contacto
                                    </h3>
                                    <p className="text-gray-600">
                                        Teléfono: (555) 123-4567
                                    </p>
                                    <p className="text-gray-600">
                                        WhatsApp: (555) 987-6543
                                    </p>
                                    <p className="text-primary-600 mt-2">
                                        contacto@kidsa.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map & Photos */}
                    <div className="space-y-6">
                        {/* Interactive Map */}
                        <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.393938866172!2d-99.63605330000001!3d19.265227600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd8908f9301d13%3A0xa27409b67cb8e903!2sHospital%20El%20Nevado!5e0!3m2!1sen!2smx!4v1770400318993!5m2!1sen!2smx"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación de KIDSA - Hospital El Nevado"
                                className="w-full h-full"
                            />
                        </div>

                        {/* Facility Photos */}
                        <div className="grid grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map((index) => (
                                <div
                                    key={index}
                                    className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl aspect-square flex items-center justify-center overflow-hidden hover:shadow-md transition-shadow"
                                >
                                    <div className="text-center p-4">
                                        <svg
                                            className="w-8 h-8 mx-auto text-gray-300 mb-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                        <span className="text-xs text-gray-400">Foto {index}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
