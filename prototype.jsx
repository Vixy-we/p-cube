import React, { useState, useEffect } from 'react';
import {
    Activity,
    MapPin,
    ShieldCheck,
    Clock,
    Heart,
    Menu,
    X,
    ChevronRight,
    Zap,
    Lock,
    Shirt,
    UserCheck,
    AlertCircle
} from 'lucide-react';

export default function App() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle sticky navbar background on scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <div className="min-h-screen font-sans text-gray-800 bg-white selection:bg-[#E63946] selection:text-white">
            {/* Embedded Custom Styles for Animations */}
            <style>{`
        html { scroll-behavior: smooth; }
        @keyframes heartbeat {
          0% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.15); }
          70% { transform: scale(1); }
        }
        .animate-heartbeat {
          animation: heartbeat 2s infinite;
        }
        @keyframes drawEcg {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-ecg-draw {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawEcg 3s linear infinite;
        }
      `}</style>

            {/* 1. Navigation Bar */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 py-5'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex flex-col">
                            <a href="#" className="flex items-center gap-2 group" onClick={closeMenu}>
                                <span className="text-3xl font-bold text-[#0A1F44] tracking-tight">P³</span>
                                <Activity className="w-6 h-6 text-[#E63946] animate-heartbeat" />
                            </a>
                            <span className="text-[0.65rem] font-medium text-[#0A1F44] tracking-widest uppercase mt-0.5">
                                Cardiac Safety, Reimagined
                            </span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">How It Works</a>
                            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">Features</a>
                            <a href="#who-its-for" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">Who It's For</a>
                            <a href="#impact" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">Impact</a>
                            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">About Us</a>
                            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-[#0A1F44] transition-colors">Contact</a>
                            <a href="#early-access" className="px-5 py-2.5 bg-[#E63946] text-white text-sm font-bold rounded-full hover:bg-[#d62839] transition-colors shadow-lg shadow-red-500/30">
                                Get Early Access
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#0A1F44]">
                                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col py-4 px-6 gap-4">
                        <a href="#how-it-works" onClick={closeMenu} className="text-base font-medium text-gray-800">How It Works</a>
                        <a href="#features" onClick={closeMenu} className="text-base font-medium text-gray-800">Features</a>
                        <a href="#who-its-for" onClick={closeMenu} className="text-base font-medium text-gray-800">Who It's For</a>
                        <a href="#impact" onClick={closeMenu} className="text-base font-medium text-gray-800">Impact</a>
                        <a href="#about" onClick={closeMenu} className="text-base font-medium text-gray-800">About Us</a>
                        <a href="#early-access" onClick={closeMenu} className="px-5 py-3 mt-2 bg-[#E63946] text-white text-center font-bold rounded-xl shadow-lg shadow-red-500/30">
                            Get Early Access
                        </a>
                    </div>
                )}
            </nav>

            {/* 2. Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#F4F6FB]">
                {/* Background Image with Gradient Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=2071&auto=format&fit=crop"
                        alt="Elderly man looking peacefully out window"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/95 via-[#0A1F44]/80 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl text-white">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                            Your Heart Never Takes a Break. <span className="text-[#E63946]">Neither Do We.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
                            P³ is a smart cardiac monitoring shirt that watches over your heart 24/7 — detecting abnormalities instantly, alerting caregivers, and sharing your location — <strong className="font-semibold text-white">all without needing a smartphone.</strong>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <a href="#how-it-works" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#E63946] text-white rounded-full font-bold text-lg hover:bg-[#d62839] transition-all shadow-lg shadow-red-500/40 transform hover:-translate-y-1">
                                See How It Works <ChevronRight className="w-5 h-5" />
                            </a>
                            <a href="#contact" className="flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                                Request a Demo
                            </a>
                        </div>

                        {/* Trust Stats */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg"><Activity className="w-6 h-6 text-[#2EC4B6]" /></div>
                                <span className="text-sm font-medium">24/7 Real-Time<br />Monitoring</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg"><MapPin className="w-6 h-6 text-[#2EC4B6]" /></div>
                                <span className="text-sm font-medium">Instant Location<br />Sharing</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg"><SmartphoneOff className="w-6 h-6 text-[#2EC4B6]" /></div>
                                <span className="text-sm font-medium">No Smartphone<br />Required</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Animated ECG Divider Bottom */}
                <div className="absolute bottom-0 left-0 w-full h-16 overflow-hidden z-10 opacity-40">
                    <svg viewBox="0 0 1000 100" className="w-full h-full" preserveAspectRatio="none">
                        <path
                            d="M0,50 L200,50 L230,20 L260,80 L290,50 L1000,50"
                            fill="none"
                            stroke="#E63946"
                            strokeWidth="3"
                            className="animate-ecg-draw"
                        />
                    </svg>
                </div>
            </section>

            {/* 3. Problem Statement */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* Stats Left */}
                        <div className="order-2 md:order-1 flex flex-col gap-8">
                            <div className="bg-[#F4F6FB] p-8 rounded-3xl border-l-4 border-[#0A1F44]">
                                <h3 className="text-5xl font-black text-[#0A1F44] mb-2">17.9M</h3>
                                <p className="text-gray-600 font-medium text-lg">People die from cardiovascular disease each year globally (WHO).</p>
                            </div>
                            <div className="bg-[#F4F6FB] p-8 rounded-3xl border-l-4 border-[#E63946]">
                                <h3 className="text-5xl font-black text-[#E63946] mb-2">80%</h3>
                                <p className="text-gray-600 font-medium text-lg">Of premature cardiac deaths are potentially preventable with early detection.</p>
                            </div>
                            <div className="bg-[#F4F6FB] p-8 rounded-3xl border-l-4 border-[#2EC4B6]">
                                <h3 className="text-5xl font-black text-[#2EC4B6] mb-2">60%</h3>
                                <p className="text-gray-600 font-medium text-lg">Of cardiac events occur outside of clinical settings.</p>
                            </div>
                        </div>

                        {/* Text Right */}
                        <div className="order-1 md:order-2">
                            <h2 className="text-[#0A1F44] font-bold tracking-wider uppercase text-sm mb-3">The Gap in Cardiac Care</h2>
                            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                                Emergencies don't wait for your next appointment.
                            </h3>
                            <div className="text-lg text-gray-600 space-y-6 leading-relaxed">
                                <p>
                                    Most heart patients are only monitored a few times a year — during hospital visits. But cardiac emergencies happen at home, at night, when a person is alone.
                                </p>
                                <p>
                                    <strong className="text-[#0A1F44]">Every minute without monitoring is a minute of risk.</strong> Every delayed alert is a missed chance to save a life. Current solutions are bulky, require complex smartphone apps, or simply alert the patient—not the people who can actually help.
                                </p>
                                <p className="font-semibold text-[#E63946] italic">
                                    It's time for a change.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Solution / Product Intro */}
            <section id="features" className="py-20 lg:py-28 bg-[#F4F6FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-[#E63946] font-bold tracking-wider uppercase text-sm mb-3">Introducing</h2>
                    <h3 className="text-3xl md:text-5xl font-extrabold text-[#0A1F44] mb-4">The P³ Smart Cardiac Shirt</h3>
                    <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">Wearable. Intelligent. Always On.</p>

                    {/* Product Showcase */}
                    <div className="relative max-w-4xl mx-auto mb-20 bg-white rounded-3xl shadow-xl overflow-hidden p-8 border border-gray-100">
                        <div className="relative aspect-[4/3] md:aspect-[16/9] bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center">
                            {/* Product Placeholder Image */}
                            <img
                                src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1600&auto=format&fit=crop"
                                alt="P³ Smart Shirt Mockup"
                                className="w-full h-full object-cover opacity-90"
                            />
                            <div className="absolute inset-0 bg-[#0A1F44]/10 mix-blend-multiply"></div>

                            {/* Annotations */}
                            <div className="absolute top-1/3 left-1/4 group cursor-pointer">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute w-6 h-6 bg-[#E63946] rounded-full animate-ping opacity-75"></div>
                                    <div className="relative w-4 h-4 bg-[#E63946] border-2 border-white rounded-full"></div>
                                </div>
                                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-[#0A1F44] text-xs font-bold py-2 px-4 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    Invisible ECG Sensors
                                </div>
                            </div>

                            <div className="absolute top-1/2 right-1/3 group cursor-pointer">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute w-6 h-6 bg-[#2EC4B6] rounded-full animate-ping opacity-75"></div>
                                    <div className="relative w-4 h-4 bg-[#2EC4B6] border-2 border-white rounded-full"></div>
                                </div>
                                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-[#0A1F44] text-xs font-bold py-2 px-4 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    Microcontroller & GPS Core
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Highlight Cards */}
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-left border border-gray-100">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                <Activity className="w-6 h-6 text-[#0A1F44]" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Medical-Grade Sensing</h4>
                            <p className="text-gray-600">Built-in ECG sensors detect your heart's electrical signals continuously, mimicking hospital equipment precision.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-left border border-gray-100">
                            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6">
                                <AlertCircle className="w-6 h-6 text-[#E63946]" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Instant Alerts</h4>
                            <p className="text-gray-600">Abnormalities trigger immediate, automated notifications via built-in cellular to caregivers and doctors.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-left border border-gray-100">
                            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
                                <UserCheck className="w-6 h-6 text-[#2EC4B6]" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Elderly-Friendly</h4>
                            <p className="text-gray-600">Designed to be worn exactly like a regular shirt — absolutely no apps, pairing, or tech skills needed.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. How It Works */}
            <section id="how-it-works" className="py-20 lg:py-28 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-[#0A1F44] font-bold tracking-wider uppercase text-sm mb-3">The Process</h2>
                        <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900">Simple to Wear. Powerful Inside.</h3>
                    </div>

                    <div className="relative">
                        {/* Desktop Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0">
                            <div className="h-full bg-gradient-to-r from-[#0A1F44] via-[#2EC4B6] to-[#E63946] w-full origin-left"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
                            {/* Step 1 */}
                            <div className="flex flex-col items-center text-center bg-white p-6 rounded-2xl">
                                <div className="w-16 h-16 bg-[#0A1F44] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-white">1</div>
                                <Shirt className="w-10 h-10 text-[#0A1F44] mb-4" />
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Wear It</h4>
                                <p className="text-gray-600 text-sm">The patient puts on the P³ shirt just like regular clothing. No setup, no buttons to press.</p>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-col items-center text-center bg-white p-6 rounded-2xl">
                                <div className="w-16 h-16 bg-[#0A1F44] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-white">2</div>
                                <Clock className="w-10 h-10 text-[#0A1F44] mb-4" />
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Monitor 24/7</h4>
                                <p className="text-gray-600 text-sm">Built-in ECG sensors track heart activity continuously. Data is processed in real time onboard.</p>
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-col items-center text-center bg-white p-6 rounded-2xl">
                                <div className="w-16 h-16 bg-[#2EC4B6] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-white">3</div>
                                <Zap className="w-10 h-10 text-[#2EC4B6] mb-4" />
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Detect Risks</h4>
                                <p className="text-gray-600 text-sm">The algorithm analyzes ECG data instantly. If an irregular pattern is detected, the system reacts.</p>
                            </div>

                            {/* Step 4 */}
                            <div className="flex flex-col items-center text-center bg-white p-6 rounded-2xl">
                                <div className="w-16 h-16 bg-[#E63946] text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-white animate-pulse">4</div>
                                <MapPin className="w-10 h-10 text-[#E63946] mb-4" />
                                <h4 className="text-xl font-bold text-gray-900 mb-3">Alert & Locate</h4>
                                <p className="text-gray-600 text-sm">Alerts and exact GPS coordinates are sent to caregivers instantly so help arrives fast.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Key Features Grid */}
            <section className="py-20 lg:py-28 bg-[#F4F6FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-[#0A1F44] font-bold tracking-wider uppercase text-sm mb-3">Deep Dive</h2>
                        <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900">What Makes P³ Different</h3>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {[
                            { icon: Activity, color: 'text-[#E63946]', bg: 'bg-red-50', title: 'Continuous ECG', desc: 'Unlike periodic checkups, P³ monitors heart activity every single moment of the day and night.' },
                            { icon: MapPin, color: 'text-[#2EC4B6]', bg: 'bg-teal-50', title: 'Real-Time GPS', desc: 'When an alert is triggered, caregivers receive exact location data instantly — no guessing.' },
                            { icon: SmartphoneOff, color: 'text-[#0A1F44]', bg: 'bg-blue-50', title: 'No Phone Required', desc: 'Operates fully independently. Elderly users don\'t need to own, carry, or operate a smartphone.' },
                            { icon: Shirt, color: 'text-[#0A1F44]', bg: 'bg-blue-50', title: 'Comfortable Wearable', desc: 'Designed like everyday clothing — lightweight and breathable. Patients forget it\'s there.' },
                            { icon: Zap, color: 'text-[#E63946]', bg: 'bg-red-50', title: 'Instant Notifications', desc: 'Alerts are delivered in seconds to pre-configured contacts (doctors, family, emergency).' },
                            { icon: Lock, color: 'text-[#2EC4B6]', bg: 'bg-teal-50', title: 'Secure Data', desc: 'All cardiac data is encrypted and transmitted securely, protecting patient privacy at every step.' },
                        ].map((feature, idx) => (
                            <div key={idx} className="flex gap-5 items-start">
                                <div className={`p-4 rounded-2xl ${feature.bg} shrink-0`}>
                                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                                    <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Who It's For */}
            <section id="who-its-for" className="py-20 lg:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-[#E63946] font-bold tracking-wider uppercase text-sm mb-3">Our Users</h2>
                        <h3 className="text-3xl md:text-5xl font-extrabold text-[#0A1F44]">Built for Those Who Need It Most</h3>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        {/* Card 1 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                            <div className="h-48 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Elderly Woman" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h4 className="text-[#0A1F44] font-bold text-xl mb-2">Elderly Individuals</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">For seniors living independently, P³ is a silent guardian — always watching, never intrusive.</p>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                            <div className="h-48 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80" alt="Heart Patient" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h4 className="text-[#0A1F44] font-bold text-xl mb-2">Heart Patients</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">For those managing chronic conditions, continuous monitoring provides early warning and peace of mind.</p>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                            <div className="h-48 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80" alt="Post Surgery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h4 className="text-[#0A1F44] font-bold text-xl mb-2">Post-Surgery</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">For patients recovering at home after procedures, P³ ensures the critical recovery period is supervised.</p>
                            </div>
                        </div>
                        {/* Card 4 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                            <div className="h-48 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80" alt="High Risk" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h4 className="text-[#0A1F44] font-bold text-xl mb-2">High-Risk Users</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">For those with family history or risk factors, P³ delivers proactive monitoring before a crisis develops.</p>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto text-center px-4">
                        <Heart className="w-12 h-12 text-[#E63946] mx-auto mb-6 opacity-80" />
                        <h4 className="text-2xl md:text-3xl font-medium italic text-gray-800 leading-relaxed">
                            "For their family too — because nothing is more reassuring than knowing someone is watching over the ones you love."
                        </h4>
                    </div>
                </div>
            </section>

            {/* 8. Impact Section */}
            <section id="impact" className="py-20 lg:py-28 bg-[#0A1F44] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-[#2EC4B6] font-bold tracking-wider uppercase text-sm mb-3">Why It Matters</h2>
                        <h3 className="text-3xl md:text-5xl font-extrabold mb-16">Changing the Outcome</h3>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                                <Clock className="w-10 h-10 text-[#2EC4B6]" />
                            </div>
                            <h4 className="text-xl font-bold mb-3">Earlier Detection</h4>
                            <p className="text-gray-300 text-sm">Abnormalities caught hours or days before they escalate into full emergencies.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                                <MapPin className="w-10 h-10 text-[#2EC4B6]" />
                            </div>
                            <h4 className="text-xl font-bold mb-3">Faster Response</h4>
                            <p className="text-gray-300 text-sm">Emergency services reach patients sooner because they know exactly where they are.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                                <Activity className="w-10 h-10 text-[#2EC4B6]" />
                            </div>
                            <h4 className="text-xl font-bold mb-3">Reduced Risk</h4>
                            <p className="text-gray-300 text-sm">Continuous monitoring means no vulnerable moment is left unchecked.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                                <ShieldCheck className="w-10 h-10 text-[#2EC4B6]" />
                            </div>
                            <h4 className="text-xl font-bold mb-3">Peace of Mind</h4>
                            <p className="text-gray-300 text-sm">Patients live more freely. Families worry less. Caregivers are empowered.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Vision & Mission */}
            <section id="about" className="py-24 bg-[#F4F6FB]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-[#E63946] font-bold tracking-wider uppercase text-sm mb-6">Our Mission</h2>
                    <p className="text-3xl md:text-4xl font-extrabold text-[#0A1F44] leading-tight mb-10">
                        "We believe healthcare should be proactive, not reactive. P³ exists to close the gap between cardiac emergencies and the help that can prevent them — making every heartbeat count."
                    </p>
                    <div className="w-24 h-1 bg-[#2EC4B6] mx-auto mb-10"></div>
                    <p className="text-xl text-gray-600 leading-relaxed mb-8">
                        Our vision is a world where no one suffers a preventable cardiac event because monitoring was unavailable. We're building the future of continuous cardiac care — one shirt at a time.
                    </p>
                </div>
            </section>

            {/* 10. Social Proof */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-extrabold text-[#0A1F44]">Trusted By Caregivers & Professionals</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Testimonial 1 */}
                        <div className="bg-[#F4F6FB] p-8 rounded-3xl relative">
                            <span className="text-6xl text-[#2EC4B6] absolute top-4 left-6 opacity-20 font-serif">"</span>
                            <p className="text-gray-700 italic text-lg mb-6 relative z-10 pt-4">
                                As a cardiologist, I see how many emergencies could be prevented with continuous monitoring. Current holter monitors are clunky. P³ is exactly the wearable, accessible solution we've been waiting for.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80" alt="Doctor" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0A1F44]">Dr. Sarah Jenkins</h5>
                                    <span className="text-sm text-gray-500">Cardiologist</span>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="bg-[#F4F6FB] p-8 rounded-3xl relative">
                            <span className="text-6xl text-[#2EC4B6] absolute top-4 left-6 opacity-20 font-serif">"</span>
                            <p className="text-gray-700 italic text-lg mb-6 relative z-10 pt-4">
                                My father lives alone two states away. Knowing P³ is monitoring his heart and will alert me instantly with his location gives me a peace of mind I haven't had in years.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Family Member" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0A1F44]">Michael T.</h5>
                                    <span className="text-sm text-gray-500">Family Caregiver</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 11 & 12. CTA / Early Access & Contact */}
            <section id="early-access" className="py-24 bg-gradient-to-br from-[#0A1F44] to-[#123671] relative overflow-hidden">
                {/* Decorative background shapes */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#2EC4B6]/10 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#E63946]/10 blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* CTA Text */}
                        <div className="text-white">
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                                Be Part of the Future of Cardiac Care
                            </h2>
                            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
                                Whether you're a patient, caregiver, hospital, or investor — we'd love to connect. Join our early access list to be the first to know when we launch.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"><Activity className="text-[#2EC4B6]" /></div>
                                    <span className="font-medium">Beta Testing SOON</span>
                                </div>
                                <div className="flex items-center gap-3 sm:ml-8">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"><Users className="text-[#2EC4B6]" /></div>
                                    <span className="font-medium">Limited Spots Available</span>
                                </div>
                            </div>
                        </div>

                        {/* Waitlist Form */}
                        <div id="contact" className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">Join the Waitlist</h3>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#0A1F44] focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#0A1F44] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">I am a...</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#0A1F44] focus:border-transparent outline-none transition-all bg-white">
                                        <option>Patient</option>
                                        <option>Family Member / Caregiver</option>
                                        <option>Doctor / Healthcare Professional</option>
                                        <option>Hospital Representative</option>
                                        <option>Investor</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <button type="submit" className="w-full py-4 mt-4 bg-[#E63946] text-white font-bold rounded-xl hover:bg-[#d62839] transition-colors shadow-lg shadow-red-500/20">
                                    Request Early Access
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            {/* 13. Footer */}
            <footer className="bg-[#040E22] text-white pt-20 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                        {/* Brand */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 group mb-4">
                                <span className="text-3xl font-bold text-white tracking-tight">P³</span>
                                <Activity className="w-6 h-6 text-[#E63946]" />
                            </div>
                            <p className="text-blue-200 font-medium tracking-wide text-sm mb-4">CARDIAC SAFETY, REIMAGINED.</p>
                            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                                P³ (P Cube) is building the next generation of wearable health technology, ensuring no cardiac event goes unnoticed.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                            <ul className="space-y-3">
                                <li><a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm">How It Works</a></li>
                                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</a></li>
                                <li><a href="#who-its-for" className="text-gray-400 hover:text-white transition-colors text-sm">Who It's For</a></li>
                                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</a></li>
                            </ul>
                        </div>

                        {/* Connect */}
                        <div>
                            <h4 className="text-lg font-bold mb-6">Connect</h4>
                            <ul className="space-y-3">
                                <li><a href="mailto:hello@pcubehealth.com" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">hello@pcubehealth.com</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">LinkedIn</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Twitter / X</a></li>
                            </ul>
                        </div>

                    </div>

                    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">© 2025 P³ (P Cube). All rights reserved.</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <span>|</span>
                            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                            <span>|</span>
                            <span className="flex items-center gap-1 text-green-400"><ShieldCheck className="w-4 h-4" /> Secure & Private</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// Helper icon wrapper for Users since it wasn't directly imported from lucide-react above
function Users(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    )
}

// Helper icon wrapper for SmartphoneOff to ensure compatibility
function SmartphoneOff(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
            <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
    )
}