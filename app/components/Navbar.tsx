"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/90 backdrop-blur-md shadow-sm"
                : "bg-transparent"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <Image
                            src="/LOGOTIPOS/KIDSA_LOGO-01.png"
                            alt="KIDSA Logo"
                            width={140}
                            height={50}
                            className="h-15 w-auto"
                            priority
                        />
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <a
                            href="#medicos"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Médicos
                        </a>
                        <a
                            href="#ubicacion"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Ubicación
                        </a>
                        <a
                            href="#contacto"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Contacto
                        </a>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <a
                            href="#agendar"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-teal-500 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:-translate-y-0.5"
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
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            Agendar Cita
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 py-4">
                        <div className="flex flex-col gap-4">
                            <a
                                href="#medicos"
                                className="text-gray-600 hover:text-primary-600 transition-colors font-medium px-4"
                            >
                                Médicos
                            </a>
                            <a
                                href="#ubicacion"
                                className="text-gray-600 hover:text-primary-600 transition-colors font-medium px-4"
                            >
                                Ubicación
                            </a>
                            <a
                                href="#contacto"
                                className="text-gray-600 hover:text-primary-600 transition-colors font-medium px-4"
                            >
                                Contacto
                            </a>
                            <div className="px-4 pt-2">
                                <a
                                    href="#agendar"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-500 to-teal-500 text-white px-6 py-3 rounded-full font-semibold w-full"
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
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                    Agendar Cita
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
