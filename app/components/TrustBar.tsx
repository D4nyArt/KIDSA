export default function TrustBar() {
    const partners = [
        { name: "Aseguradora 1", placeholder: "Logo 1" },
        { name: "Aseguradora 2", placeholder: "Logo 2" },
        { name: "Aseguradora 3", placeholder: "Logo 3" },
        { name: "Certificación 1", placeholder: "Cert 1" },
        { name: "Certificación 2", placeholder: "Cert 2" },
    ];

    return (
        <section className="py-12 bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">
                    Aseguradoras y Certificaciones
                </p>

                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center w-32 h-16 bg-gray-50 rounded-lg border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-300"
                        >
                            <div className="text-center">
                                <div className="w-10 h-10 mx-auto bg-gray-200 rounded-lg flex items-center justify-center mb-1">
                                    <svg
                                        className="w-5 h-5 text-gray-400"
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
                                </div>
                                <span className="text-xs text-gray-400">{partner.placeholder}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
