"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import toast from "react-hot-toast";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "features",
      "resources",
      "team",
      "contact",
    ];

    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const top = element.offsetTop - 120;

          if (window.scrollY >= top) {
            current = section;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLink = (id: string, label: string) => (
    <li>
      <a
        href={`#${id}`}
        onClick={() => setIsOpen(false)}
        className={`transition duration-300 ${
          activeSection === id
            ? "text-pink-600 font-semibold"
            : "text-gray-700 hover:text-pink-600"
        }`}
      >
        {label}
      </a>
    </li>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3">

          <Image
            src="/images/logo.png"
            alt="TraceHer Logo"
            width={52}
            height={52}
            className="rounded-xl"
            priority
          />

          <div>
            <h1 className="text-2xl font-bold">
              <span className="text-pink-600">Trace</span>
              <span className="text-purple-900">Her</span>
            </h1>

            <p className="text-xs text-gray-500">
              Where Safety Meets Intelligence
            </p>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-[15px] font-medium">
          {navLink("home", "Home")}
          {navLink("about", "About")}
          {navLink("features", "Features")}
          {navLink("resources", "Resources")}
          {navLink("team", "Team")}
          {navLink("contact", "Contact")}
        </ul>

        {/* Desktop Download Button */}
        <div className="hidden lg:block">
          <button
            onClick={() =>
              toast.success("📱 TraceHer App Coming Soon!")
            }
            className="rounded-full bg-gradient-to-r from-pink-600 to-purple-700 px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Download App
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
        >
          {isOpen ? (
            <X size={30} className="text-pink-600" />
          ) : (
            <Menu size={30} className="text-pink-600" />
          )}
        </button>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white shadow-xl lg:hidden">

          <ul className="flex flex-col gap-6 px-6 py-6 text-lg font-medium">

            {navLink("home", "Home")}
            {navLink("about", "About")}
            {navLink("features", "Features")}
            {navLink("resources", "Resources")}
            {navLink("team", "Team")}
            {navLink("contact", "Contact")}

            <button
              onClick={() => {
                toast.success("📱 TraceHer App Coming Soon!");
                setIsOpen(false);
              }}
              className="mt-2 rounded-full bg-gradient-to-r from-pink-600 to-purple-700 px-6 py-3 font-semibold text-white"
            >
              Download App
            </button>

          </ul>

        </div>
      )}

    </nav>
  );
}