interface DoctorCardProps {
    name: string;
    specialty: string;
    description: string;
    imageIndex: number;
    onViewCV: () => void;
    onSchedule: () => void;
}

export default function DoctorCard({
    name,
    specialty,
    description,
    imageIndex,
    onViewCV,
    onSchedule,
}: DoctorCardProps) {
    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-primary-100/50 border border-gray-100 hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1 transition-all duration-300">
            {/* Image Placeholder */}
            <div className="relative bg-gradient-to-br from-primary-100 to-teal-100 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto bg-white/80 rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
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
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                        </svg>
                    </div>
                    <p className="text-primary-600 font-medium text-sm">
                        Foto del Dr. {imageIndex}
                    </p>
                    <p className="text-xs text-gray-500">Placeholder</p>
                </div>

                {/* Specialty Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <span className="text-sm font-medium text-teal-600">{specialty}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
                <p className="text-sm text-teal-600 font-medium mb-3">{specialty}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {description}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={onViewCV}
                        className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl font-medium hover:border-primary-300 hover:text-primary-600 transition-colors text-sm"
                    >
                        Ver Currículum
                    </button>
                    <button
                        onClick={onSchedule}
                        className="flex-1 px-4 py-2.5 bg-gradient-to-r from-accent-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-accent-500/25 transition-all text-sm"
                    >
                        Agendar
                    </button>
                </div>
            </div>
        </div>
    );
}
