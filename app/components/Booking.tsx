"use client";

import { useState } from "react";

const doctors = [
    { id: 1, name: "Dra. María García", specialty: "Pediatría General" },
    { id: 2, name: "Dr. Carlos Rodríguez", specialty: "Neonatología" },
    { id: 3, name: "Dra. Ana Martínez", specialty: "Pediatría del Desarrollo" },
];

const steps = [
    { id: 1, title: "Elige tu médico", icon: "user" },
    { id: 2, title: "Selecciona fecha", icon: "calendar" },
    { id: 3, title: "Confirma tu cita", icon: "check" },
];

export default function Booking() {
    const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
    const [currentStep, setCurrentStep] = useState(1);

    const handleDoctorSelect = (doctorId: number) => {
        setSelectedDoctor(doctorId);
        setCurrentStep(2);
    };

    return (
        <section id="agendar" className="py-20 bg-gradient-to-b from-white to-primary-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-4">
                        Agenda Fácil y Rápido
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Reserva tu Consulta
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Selecciona a tu médico preferido y agenda tu cita en minutos
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                            <div
                                className={`flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 md:py-3 rounded-full transition-all ${currentStep >= step.id
                                        ? "bg-gradient-to-r from-accent-500 to-teal-500 text-white shadow-lg shadow-accent-500/25"
                                        : "bg-gray-100 text-gray-400"
                                    }`}
                            >
                                <span className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                                    {step.id}
                                </span>
                                <span className="hidden md:block font-medium">{step.title}</span>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`w-8 md:w-16 h-0.5 mx-2 ${currentStep > step.id ? "bg-accent-400" : "bg-gray-200"
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Booking Content */}
                <div className="bg-white rounded-2xl p-6 md:p-10 shadow-xl shadow-primary-100/50 border border-gray-100">
                    {/* Step 1: Doctor Selection */}
                    {currentStep === 1 && (
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                                ¿Con qué médico deseas agendar?
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                {doctors.map((doctor) => (
                                    <button
                                        key={doctor.id}
                                        onClick={() => handleDoctorSelect(doctor.id)}
                                        className={`group p-6 rounded-xl border-2 transition-all hover:-translate-y-1 ${selectedDoctor === doctor.id
                                                ? "border-accent-500 bg-accent-50"
                                                : "border-gray-200 hover:border-primary-300 hover:shadow-md"
                                            }`}
                                    >
                                        {/* Doctor Photo Placeholder */}
                                        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-teal-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                                            <svg
                                                className="w-10 h-10 text-primary-400"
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
                                        <h4 className="font-bold text-gray-900 mb-1">{doctor.name}</h4>
                                        <p className="text-sm text-teal-600">{doctor.specialty}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Calendar (Calendly Placeholder) */}
                    {currentStep === 2 && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <button
                                    onClick={() => setCurrentStep(1)}
                                    className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors"
                                >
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
                                            d="M15 19l-7-7 7-7"
                                        />
                                    </svg>
                                    Cambiar médico
                                </button>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Médico seleccionado:</p>
                                    <p className="font-semibold text-primary-600">
                                        {doctors.find((d) => d.id === selectedDoctor)?.name}
                                    </p>
                                </div>
                            </div>

                            {/* Calendly Widget Placeholder */}
                            <div className="bg-gradient-to-br from-primary-50 to-teal-50 rounded-xl min-h-[500px] flex items-center justify-center border border-primary-100">
                                <div className="text-center p-8">
                                    <div className="w-20 h-20 mx-auto bg-white/80 rounded-full flex items-center justify-center mb-4 shadow-lg">
                                        <svg
                                            className="w-10 h-10 text-primary-500"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.5}
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                                        Widget de Calendly
                                    </h4>
                                    <p className="text-gray-600 mb-4 max-w-md">
                                        Aquí se integrará el widget de Calendly específico para{" "}
                                        <span className="font-semibold text-primary-600">
                                            {doctors.find((d) => d.id === selectedDoctor)?.name}
                                        </span>
                                    </p>
                                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm text-gray-500 border border-gray-200">
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        Placeholder - Integración pendiente
                                    </div>

                                    {/* Demo Button */}
                                    <div className="mt-8">
                                        <button
                                            onClick={() => setCurrentStep(3)}
                                            className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all"
                                        >
                                            Simular selección de fecha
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
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirmation */}
                    {currentStep === 3 && (
                        <div className="text-center py-8">
                            <div className="w-24 h-24 mx-auto bg-accent-100 rounded-full flex items-center justify-center mb-6">
                                <svg
                                    className="w-12 h-12 text-accent-600"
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
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                ¡Cita Confirmada!
                            </h3>
                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                Tu cita con{" "}
                                <span className="font-semibold text-primary-600">
                                    {doctors.find((d) => d.id === selectedDoctor)?.name}
                                </span>{" "}
                                ha sido agendada exitosamente.
                            </p>

                            {/* Appointment Summary */}
                            <div className="bg-gray-50 rounded-xl p-6 max-w-md mx-auto mb-8">
                                <div className="space-y-3 text-left">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Médico:</span>
                                        <span className="font-medium text-gray-900">
                                            {doctors.find((d) => d.id === selectedDoctor)?.name}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Fecha:</span>
                                        <span className="font-medium text-gray-900">
                                            [Fecha placeholder]
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Hora:</span>
                                        <span className="font-medium text-gray-900">
                                            [Hora placeholder]
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-medium hover:border-primary-300 hover:text-primary-600 transition-colors">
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
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                    Añadir a mi calendario
                                </button>
                                <button className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 transition-colors">
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Contactar por WhatsApp
                                </button>
                            </div>

                            {/* Reset */}
                            <button
                                onClick={() => {
                                    setCurrentStep(1);
                                    setSelectedDoctor(null);
                                }}
                                className="mt-6 text-gray-500 hover:text-primary-600 transition-colors text-sm"
                            >
                                Agendar otra cita
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
