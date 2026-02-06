"use client";

import { useState } from "react";
import DoctorCard from "./DoctorCard";

interface Doctor {
    id: number;
    name: string;
    specialty: string;
    description: string;
    education: string[];
    certifications: string[];
    experience: string[];
}

const doctors: Doctor[] = [
    {
        id: 1,
        name: "Dra. María García",
        specialty: "Pediatría General",
        description:
            "Especialista en el cuidado integral de niños desde el nacimiento hasta la adolescencia. Enfoque centrado en la prevención y el bienestar familiar.",
        education: [
            "Universidad Nacional Autónoma - Medicina General",
            "Hospital Infantil - Especialidad en Pediatría",
        ],
        certifications: [
            "Consejo Mexicano de Pediatría",
            "American Academy of Pediatrics",
        ],
        experience: [
            "15 años de experiencia en consulta pediátrica",
            "Ex-jefa de servicio en Hospital Pediátrico",
        ],
    },
    {
        id: 2,
        name: "Dr. Carlos Rodríguez",
        specialty: "Neonatología",
        description:
            "Experto en el cuidado de recién nacidos y bebés prematuros. Atención especializada en los primeros meses de vida.",
        education: [
            "Universidad de Medicina - Medicina General",
            "Centro Médico Nacional - Neonatología",
        ],
        certifications: [
            "Consejo Mexicano de Neonatología",
            "Certificación en Reanimación Neonatal",
        ],
        experience: [
            "12 años de experiencia en UCIN",
            "Especialista en seguimiento de prematuros",
        ],
    },
    {
        id: 3,
        name: "Dra. Ana Martínez",
        specialty: "Pediatría del Desarrollo",
        description:
            "Especializada en el desarrollo infantil y detección temprana de alteraciones. Apoyo integral para niños con necesidades especiales.",
        education: [
            "Facultad de Medicina - Medicina General",
            "Instituto de Desarrollo - Pediatría del Desarrollo",
        ],
        certifications: [
            "Certificación en Neurodesarrollo",
            "Diplomado en Estimulación Temprana",
        ],
        experience: [
            "10 años de experiencia en desarrollo infantil",
            "Consultora en programas de estimulación temprana",
        ],
    },
];

const testimonials = [
    {
        id: 1,
        text: "Excelente atención para mi bebé. La Dra. García siempre nos explica todo con paciencia.",
        author: "María L.",
        rating: 5,
    },
    {
        id: 2,
        text: "El Dr. Rodríguez salvó a mi bebé prematuro. Estaremos eternamente agradecidos.",
        author: "Carlos P.",
        rating: 5,
    },
    {
        id: 3,
        text: "La Dra. Martínez detectó a tiempo el problema de desarrollo de mi hijo. Ahora está progresando muchísimo.",
        author: "Ana S.",
        rating: 5,
    },
];

export default function MedicalTeam() {
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const handleViewCV = (doctor: Doctor) => {
        setSelectedDoctor(doctor);
    };

    const handleSchedule = (doctorId: number) => {
        // Placeholder for Calendly integration
        const bookingSection = document.getElementById("agendar");
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section id="medicos" className="py-20 bg-gradient-to-b from-primary-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                        Profesionales de Confianza
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Nuestro Equipo Médico
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Pediatras certificados y comprometidos con la salud de tus hijos
                    </p>
                </div>

                {/* Doctor Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {doctors.map((doctor, index) => (
                        <DoctorCard
                            key={doctor.id}
                            name={doctor.name}
                            specialty={doctor.specialty}
                            description={doctor.description}
                            imageIndex={index + 1}
                            onViewCV={() => handleViewCV(doctor)}
                            onSchedule={() => handleSchedule(doctor.id)}
                        />
                    ))}
                </div>

                {/* Testimonials Carousel */}
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg shadow-primary-100/50 border border-gray-100">
                    <div className="text-center mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                            Lo que dicen nuestros pacientes
                        </h3>
                        <p className="text-gray-500">Testimonios reales de familias</p>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <div className="relative">
                            <svg
                                className="absolute -top-4 -left-4 w-10 h-10 text-primary-200"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>

                            <p className="text-xl text-gray-700 text-center leading-relaxed italic mb-6">
                                &ldquo;{testimonials[currentTestimonial].text}&rdquo;
                            </p>

                            <div className="flex items-center justify-center gap-2 mb-6">
                                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 text-yellow-400"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            <p className="text-center text-gray-500 font-medium">
                                — {testimonials[currentTestimonial].author}
                            </p>
                        </div>

                        {/* Carousel Dots */}
                        <div className="flex justify-center gap-2 mt-8">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-2.5 h-2.5 rounded-full transition-all ${currentTestimonial === index
                                            ? "bg-primary-500 w-8"
                                            : "bg-gray-300 hover:bg-gray-400"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CV Modal */}
            {selectedDoctor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    {selectedDoctor.name}
                                </h3>
                                <p className="text-teal-600 font-medium">
                                    {selectedDoctor.specialty}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedDoctor(null)}
                                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                            >
                                <svg
                                    className="w-5 h-5 text-gray-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Education */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                                        <svg
                                            className="w-4 h-4 text-primary-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 14l9-5-9-5-9 5 9 5z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                            />
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-900">Formación Académica</h4>
                                </div>
                                <ul className="space-y-2 ml-10">
                                    {selectedDoctor.education.map((item, index) => (
                                        <li key={index} className="text-gray-600 flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Certifications */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                                        <svg
                                            className="w-4 h-4 text-teal-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                                            />
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-900">Certificaciones</h4>
                                </div>
                                <ul className="space-y-2 ml-10">
                                    {selectedDoctor.certifications.map((item, index) => (
                                        <li key={index} className="text-gray-600 flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Experience */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 bg-accent-100 rounded-lg flex items-center justify-center">
                                        <svg
                                            className="w-4 h-4 text-accent-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-900">Experiencia Profesional</h4>
                                </div>
                                <ul className="space-y-2 ml-10">
                                    {selectedDoctor.experience.map((item, index) => (
                                        <li key={index} className="text-gray-600 flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 bg-accent-400 rounded-full mt-2 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="pt-4 border-t border-gray-100">
                                <button
                                    onClick={() => {
                                        setSelectedDoctor(null);
                                        handleSchedule(selectedDoctor.id);
                                    }}
                                    className="w-full py-3 bg-gradient-to-r from-accent-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all"
                                >
                                    Agendar Cita con {selectedDoctor.name.split(" ")[0]} {selectedDoctor.name.split(" ")[1]}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
