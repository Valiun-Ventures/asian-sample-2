import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Heart, Sparkles, ArrowRight, 
  Stethoscope, Microscope, Users, Phone, Calendar,
  ChevronRight, Quote, ChevronDown, CheckCircle2, Activity
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [expandedMobileSection, setExpandedMobileSection] = useState(null);

  // Complete Website Structure Data
  const menuData = {
    about: [
      { name: "About Us", href: "/about-us" },
      { name: "Infrastructure", href: "/infrastructure" },
      { name: "Centre of Excellence", href: "/centre-of-excellence" },
      { name: "IVF Lab", href: "/our-ivf-lab" },
      { name: "Our Team", href: "/our-team" },
      { name: "Testimonials", href: "/testimonials" },
      { name: "Awards & Recognitions", href: "/awards-and-recognitions" },
      { name: "FAQs", href: "/faqs" },
      { name: "IVF Cost", href: "/ivf-cost-in-indore" },
      { name: "Free IVF Camp", href: "/free-ivf-camp-in-madhya-pradesh" }
    ],
    doctors: [
      { name: "Dr Dinesh Jain", href: "/dr-dinesh-jain" },
      { name: "Dr Shefali Jain", href: "/dr-shefali-jain" },
      { name: "Dr Atishay Jain", href: "/dr-atishay-jain-laparoscopic-gynecologist" },
      { name: "Dr Bela Shah Jain", href: "/dr-bela-shah-jain-cosmetic-gynecologist-in-indore" },
      { name: "Dr Vedant Jain", href: "/dr-vedant-jain-gynecologist-ivf-consultant-in-indore" },
      { name: "Dr Michelle Shah", href: "/dr-michelle-shah-paediatric-lifestyle-medicine-specialist" }
    ],
    treatments: [
      { name: "IVF", href: "/ivf-in-vitro-fertilization" },
      { name: "ICSI", href: "/icsi-intra-cytoplasmic-sperm-injection" },
      { name: "IUI", href: "/iui-intra-uterine-insemination" },
      { name: "Donor Eggs", href: "/donor-eggs" },
      { name: "Donor Sperms", href: "/donor-sperms" },
      { name: "Embryo Donation", href: "/embryo-donation" },
      { name: "Ovulation Induction", href: "/induction-of-ovulation" },
      { name: "Fertility Preservation", href: "/fertility-preservation" },
      { name: "Egg Freezing", href: "/egg-freezing" },
      { name: "Sperm Freezing", href: "/sperm-freezing" },
      { name: "Blastocyst Transfer", href: "/blastocyst-transfer" },
      { name: "Laser Assisted Hatching", href: "/laser-assisted-hatching" },
      { name: "Surrogacy Treatment", href: "/surrogacy-treatment" }
    ],
    diagnostics: [
      { name: "Hormonal Evaluation", href: "/hormonal-evaluation", section: "Female Tests" },
      { name: "Ovarian Reserve Test", href: "/ovarian-reserve-test", section: "Female Tests" },
      { name: "2D/3D/4D Ultrasound", href: "/2d-3d-4d-ultrasound-scans", section: "Female Tests" },
      { name: "Advance Hysteroscopy", href: "/advance-hysteroscopy", section: "Female Tests" },
      { name: "Advance Laparoscopy", href: "/advance-laparoscopy", section: "Female Tests" },
      { name: "Follicular Tracking", href: "/follicular-tracking-or-follicular-studies", section: "Female Tests" },
      { name: "Semen Analysis", href: "/semen-analysis", section: "Male Tests" },
      { name: "Sperm Morphology", href: "/sperm-morphology", section: "Male Tests" },
      { name: "Surgical Sperm Retrievals", href: "/surgical-sperm-retrievals", section: "Male Tests" },
      { name: "DNA Fragmentation", href: "/dna-fragmentation-test", section: "Male Tests" },
      { name: "HOS Test", href: "/hos-test-for-vitality", section: "Male Tests" },
      { name: "Evaluation of Azoospermia", href: "/evaluation-of-azoospermia", section: "Male Tests" }
    ],
    advancedAndCare: [
      { name: "IMSI", href: "/imsi", section: "Advanced Tests" },
      { name: "ERA", href: "/era-endometrial-receptivity-array", section: "Advanced Tests" },
      { name: "PGT-A", href: "/pgt-a", section: "Advanced Tests" },
      { name: "PRP", href: "/prp-platelet-rich-plasma", section: "Advanced Tests" },
      { name: "Antenatal Checkups", href: "/antenatal-checkups-anc", section: "Pregnancy" },
      { name: "Blood Workup", href: "/blood-workup", section: "Pregnancy" },
      { name: "Obstetric Ultrasound", href: "/obstetric-ultrasound-sonography", section: "Pregnancy" },
      { name: "Patient Awareness", href: "/patient-awareness", section: "Resources" }
    ]
  };

  const toggleMobileSection = (section) => {
    setExpandedMobileSection(expandedMobileSection === section ? null : section);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = `flex items-center gap-1 text-sm font-medium transition-all duration-300 py-2 relative group-hover:after:scale-x-100 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:origin-left after:transition-transform ${isScrolled ? 'text-[#7A7174] hover:text-[#fe94ba] after:bg-[#fe94ba] after:scale-x-0' : 'text-white/90 hover:text-white after:bg-white after:scale-x-0'}`;

  return (
    <div className="font-sans text-[#4A4345] bg-[#FFFFFF] min-h-screen selection:bg-[#fe94ba] selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors duration-500 ${isScrolled ? 'bg-[#ffebf2] text-[#fe94ba]' : 'bg-white/20 backdrop-blur-md text-white'}`}>
              <Heart size={20} className="fill-current" />
            </div>
            <a href="/" className={`font-serif text-2xl tracking-wide transition-colors duration-500 ${isScrolled ? 'text-[#332D2F]' : 'text-white'}`}>Asian Infertility.</a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {/* About Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('about')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className={navLinkClass}>
                About & Trust <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'about' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px] bg-white/95 backdrop-blur-xl border border-[#ffebf2] shadow-2xl rounded-3xl p-8 grid grid-cols-2 gap-y-4 gap-x-8 opacity-100 animate-in fade-in slide-in-from-top-2">
                  {menuData.about.map((link, i) => (
                    <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                  ))}
                </div>
              )}
            </div>

            {/* Doctors Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('doctors')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className={navLinkClass}>
                Doctors <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'doctors' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'doctors' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[350px] bg-white/95 backdrop-blur-xl border border-[#ffebf2] shadow-2xl rounded-3xl p-6 flex flex-col gap-4 opacity-100 animate-in fade-in slide-in-from-top-2">
                  {menuData.doctors.map((link, i) => (
                    <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                  ))}
                </div>
              )}
            </div>

            {/* Treatments Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('treatments')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className={navLinkClass}>
                Treatments <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'treatments' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'treatments' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white/95 backdrop-blur-xl border border-[#ffebf2] shadow-2xl rounded-3xl p-8 grid grid-cols-2 gap-y-4 gap-x-8 opacity-100 animate-in fade-in slide-in-from-top-2">
                  {menuData.treatments.map((link, i) => (
                    <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                  ))}
                </div>
              )}
            </div>

            {/* Diagnostics Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('diagnostics')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className={navLinkClass}>
                Diagnostics <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'diagnostics' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'diagnostics' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[650px] bg-white/95 backdrop-blur-xl border border-[#ffebf2] shadow-2xl rounded-3xl p-8 flex gap-12 opacity-100 animate-in fade-in slide-in-from-top-2">
                  <div className="flex-1">
                    <h4 className="text-xs font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Female Tests</h4>
                    <div className="flex flex-col gap-3">
                      {menuData.diagnostics.filter(d => d.section === 'Female Tests').map((link, i) => (
                        <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Male Tests</h4>
                    <div className="flex flex-col gap-3">
                      {menuData.diagnostics.filter(d => d.section === 'Male Tests').map((link, i) => (
                        <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Advanced & Care Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('advanced')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className={navLinkClass}>
                Advanced & Care <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'advanced' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'advanced' && (
                <div className="absolute top-full right-0 mt-2 w-[700px] bg-white/95 backdrop-blur-xl border border-[#ffebf2] shadow-2xl rounded-3xl p-8 grid grid-cols-3 gap-8 opacity-100 animate-in fade-in slide-in-from-top-2">
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Advanced Tests</h4>
                    <div className="flex flex-col gap-3">
                      {menuData.advancedAndCare.filter(d => d.section === 'Advanced Tests').map((link, i) => (
                        <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Pregnancy</h4>
                    <div className="flex flex-col gap-3">
                      {menuData.advancedAndCare.filter(d => d.section === 'Pregnancy').map((link, i) => (
                        <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Resources</h4>
                    <div className="flex flex-col gap-3">
                      {menuData.advancedAndCare.filter(d => d.section === 'Resources').map((link, i) => (
                        <a key={i} href={link.href} className="text-sm text-[#7A7174] hover:text-[#fe94ba] transition-colors">{link.name}</a>
                      ))}
                      <a href="/contact-us" className="text-sm text-[#fe94ba] hover:text-[#332D2F] transition-colors mt-2 font-medium">Contact Us &rarr;</a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Auth & CTAs */}
            <div className="flex items-center gap-6 pl-6 border-l transition-colors duration-500" style={{ borderColor: isScrolled ? '#ffebf2' : 'rgba(255,255,255,0.2)' }}>
              <button className={`px-7 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md ${isScrolled ? 'bg-[#fe94ba] text-white hover:bg-[#e87a9f]' : 'bg-transparent text-white border border-white/60 hover:bg-white/10 backdrop-blur-sm'}`}>
                Start Here
              </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className={`lg:hidden transition-colors duration-500 ${isScrolled ? 'text-[#4A4345]' : 'text-white'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} className={isScrolled ? 'text-[#4A4345]' : 'text-white'} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Content */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 px-6 flex flex-col border-t border-[#ffebf2] max-h-[85vh] overflow-y-auto">
            {[
              { id: 'about', label: 'About & Trust', data: menuData.about },
              { id: 'doctors', label: 'Doctors', data: menuData.doctors },
              { id: 'treatments', label: 'Treatments', data: menuData.treatments },
              { id: 'diagnostics', label: 'Diagnostics', data: menuData.diagnostics },
              { id: 'advanced', label: 'Advanced & Care', data: menuData.advancedAndCare },
            ].map((section) => (
              <div key={section.id} className="border-b border-[#ffebf2] last:border-0">
                <button 
                  onClick={() => toggleMobileSection(section.id)} 
                  className="w-full py-4 flex justify-between items-center text-[#4A4345] text-lg font-serif"
                >
                  {section.label}
                  <ChevronDown size={18} className={`transition-transform duration-300 ${expandedMobileSection === section.id ? 'rotate-180 text-[#fe94ba]' : ''}`} />
                </button>
                {expandedMobileSection === section.id && (
                  <div className="flex flex-col gap-3 pb-4 pl-4 border-l-2 border-[#ffebf2] ml-2 animate-in fade-in slide-in-from-top-1">
                    {section.data.map((link, i) => (
                      <a key={i} href={link.href} className="text-[#7A7174] text-sm hover:text-[#fe94ba] py-1">{link.name}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="mt-8 mb-4 bg-[#fe94ba] text-white px-6 py-4 rounded-full text-base font-medium w-full hover:bg-[#e87a9f] transition-colors">
              Start Here
            </button>
          </div>
        )}
      </nav>

      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
        {/* Background Image: Sincere, emotional portrait of mother holding baby */}
        <div className="absolute inset-0 z-0 bg-[#110A0C]">
          <img 
            src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=2000&auto=format&fit=crop" 
            alt="Newborn baby's tiny hand holding a parent's finger" 
            className="w-full h-full object-cover object-[60%_40%] md:object-right saturate-[1.1] brightness-[0.85] opacity-90"
          />
          {/* Gradients to blend smoothly with the layout */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          {/* Highly Transparent, Frosted Glassmorphic Hero Card */}
          <div className="max-w-2xl bg-white/5 backdrop-blur-3xl border border-white/20 p-10 md:p-12 rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.25)] relative overflow-hidden">
            {/* Soft inner reflections for frosted glass */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/20 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#fe94ba]/20 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.15] mb-6 drop-shadow-md">
                Your gentle path <br/>to parenthood.
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed font-light drop-shadow">
                We combine world-class reproductive science with a deeply human, empathetic approach. Because your journey deserves both clinical expertise and endless support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#fe94ba] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[#e87a9f] transition-all flex items-center justify-center gap-3 group shadow-lg hover:shadow-xl hover:-translate-y-0.5 border border-[#fe94ba]/50">
                  Start Your Journey
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-full text-base font-medium text-white bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all flex items-center justify-center border border-white/40 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                  Meet Our Experts
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Glassmorphic Badge */}
        <div className="absolute bottom-12 right-6 md:right-12 hidden md:flex items-center gap-4 bg-white/10 backdrop-blur-xl border border-white/20 p-4 pr-8 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform duration-500 cursor-default z-10">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-[#fe94ba] shadow-sm">
            <Heart size={20} className="fill-current" />
          </div>
          <div>
            <p className="text-2xl font-serif text-white leading-none mb-1 drop-shadow-sm">10k+</p>
            <p className="text-xs font-medium text-white/90 uppercase tracking-wider">Families Grown</p>
          </div>
        </div>
      </section>

      {/* 2. Welcome / About Section */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            {/* Highly emotional, intimate portrait of mother and child */}
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#fe94ba]/20 bg-[#ffebf2]/50">
              <img 
                src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=1000&auto=format&fit=crop" 
                alt="A sincere, emotional moment of a mother tenderly embracing her newborn baby" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-[#fe94ba]/5 mix-blend-overlay"></div>
            </div>
            {/* Soft decorative shape */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#ffebf2] rounded-full -z-10"></div>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Welcome to Asian Infertility</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#332D2F] leading-tight mb-6">
              A space where medical excellence meets unconditional care.
            </h3>
            <p className="text-lg text-[#7A7174] font-light leading-relaxed mb-8">
              For over 15 years, we have dedicated ourselves to turning hope into reality. We know that the journey to parenthood is deeply personal, and sometimes overwhelming. That’s why we’ve built an environment completely centered around your physical and emotional well-being.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "State-of-the-art IVF and Embryology Labs",
                "Personalized protocols tailored to your unique biology",
                "Compassionate counseling and emotional support",
                "Transparent pricing with no hidden costs"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#4A4345] font-light">
                  <CheckCircle2 size={20} className="text-[#fe94ba] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="/about-us" className="inline-flex items-center gap-2 text-base font-medium text-[#fe94ba] hover:text-[#332D2F] transition-colors border-b border-[#fe94ba] pb-1">
              Read our full story <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Specialist Doctors Section */}
      <section id="doctors" className="py-24 md:py-32 bg-[#FAFAFA] border-y border-[#ffebf2]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-sm font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Our Experts</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#332D2F] leading-tight">
              Guided by pioneers in reproductive medicine.
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Doctor 1 */}
            <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-[#fe94ba]/5 border border-[#ffebf2] group hover:-translate-y-2 transition-transform duration-500">
              <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6 relative bg-[#ffebf2]/50">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Dinesh Jain" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="px-4 pb-4 text-center">
                <h4 className="text-xl lg:text-2xl font-serif text-[#332D2F] mb-1">Dr. Dinesh Jain</h4>
                <p className="text-[#fe94ba] font-medium text-xs lg:text-sm mb-3">Senior IVF Specialist</p>
                <p className="text-[#7A7174] text-xs lg:text-sm font-light line-clamp-2">Leading expert with over 20 years of experience in complex fertility treatments and advanced reproductive technologies.</p>
              </div>
            </div>

            {/* Doctor 2 */}
            <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-[#fe94ba]/5 border border-[#ffebf2] group hover:-translate-y-2 transition-transform duration-500">
              <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6 relative bg-[#ffebf2]/50">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Shefali Jain" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="px-4 pb-4 text-center">
                <h4 className="text-xl lg:text-2xl font-serif text-[#332D2F] mb-1">Dr. Shefali Jain</h4>
                <p className="text-[#fe94ba] font-medium text-xs lg:text-sm mb-3">Reproductive Endocrinologist</p>
                <p className="text-[#7A7174] text-xs lg:text-sm font-light line-clamp-2">Specializing in hormonal evaluations, PCOS, and creating highly personalized ovarian stimulation protocols.</p>
              </div>
            </div>

            {/* Doctor 3 */}
            <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-[#fe94ba]/5 border border-[#ffebf2] group hover:-translate-y-2 transition-transform duration-500">
              <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6 relative bg-[#ffebf2]/50">
                <img 
                  src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Atishay Jain" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="px-4 pb-4 text-center">
                <h4 className="text-xl lg:text-2xl font-serif text-[#332D2F] mb-1">Dr. Atishay Jain</h4>
                <p className="text-[#fe94ba] font-medium text-xs lg:text-sm mb-3">Laparoscopic Gynecologist</p>
                <p className="text-[#7A7174] text-xs lg:text-sm font-light line-clamp-2">Renowned for minimally invasive advanced laparoscopy and hysteroscopy to enhance fertility outcomes.</p>
              </div>
            </div>

            {/* Doctor 4 */}
            <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-[#fe94ba]/5 border border-[#ffebf2] group hover:-translate-y-2 transition-transform duration-500">
              <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6 relative bg-[#ffebf2]/50">
                <img 
                  src="https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Bela Shah Jain" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="px-4 pb-4 text-center">
                <h4 className="text-xl lg:text-2xl font-serif text-[#332D2F] mb-1">Dr. Bela Shah Jain</h4>
                <p className="text-[#fe94ba] font-medium text-xs lg:text-sm mb-3">Cosmetic Gynecologist</p>
                <p className="text-[#7A7174] text-xs lg:text-sm font-light line-clamp-2">Expert in aesthetic and functional gynecology, dedicated to improving women's intimate wellness and confidence.</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <a href="/our-team" className="inline-flex items-center gap-2 text-base font-medium text-[#4A4345] hover:text-[#fe94ba] transition-colors border border-[#4A4345] hover:border-[#fe94ba] rounded-full px-8 py-3">
              View All Doctors
            </a>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <h2 className="text-sm font-bold tracking-widest text-[#fe94ba] uppercase mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-[#332D2F] leading-tight mb-8">
                Clinical excellence tailored to you.
              </h3>
              <p className="text-lg text-[#7A7174] font-light mb-10">
                We offer a full spectrum of fertility treatments, combining the latest technological advancements with personalized protocols designed specifically for your body.
              </p>
              
              {/* Supportive Image: Highly professional clinical/lab image for credibility */}
              <div className="aspect-square rounded-[2rem] overflow-hidden shadow-xl shadow-[#fe94ba]/20">
                <img 
                  src="https://images.unsplash.com/photo-1579684453423-f84349ef60b0?q=80&w=800&auto=format&fit=crop" 
                  alt="Professional embryologist in a state-of-the-art laboratory" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Stethoscope size={28} strokeWidth={1.5} />,
                title: "In Vitro Fertilization",
                desc: "Highly effective assisted reproductive technology, guided by our expert embryologists in state-of-the-art labs.",
                link: "/ivf-in-vitro-fertilization"
              },
              {
                icon: <Microscope size={28} strokeWidth={1.5} />,
                title: "ICSI & IMSI",
                desc: "Advanced sperm selection techniques to overcome severe male factor infertility and enhance fertilization.",
                link: "/icsi-intra-cytoplasmic-sperm-injection"
              },
              {
                icon: <Sparkles size={28} strokeWidth={1.5} />,
                title: "Egg & Sperm Freezing",
                desc: "Preserve your fertility potential for the future with our advanced rapid vitrification technology.",
                link: "/egg-freezing"
              },
              {
                icon: <Heart size={28} strokeWidth={1.5} />,
                title: "IUI Treatments",
                desc: "A less invasive, synchronized treatment coordinating advanced sperm preparation with your natural cycle.",
                link: "/iui-intra-uterine-insemination"
              },
              {
                icon: <Users size={28} strokeWidth={1.5} />,
                title: "Donor Programs",
                desc: "Compassionate, highly-screened donor egg and sperm programs to help you build your family.",
                link: "/donor-eggs"
              },
              {
                icon: <Activity size={28} strokeWidth={1.5} />,
                title: "Advanced Diagnostics",
                desc: "Comprehensive male and female evaluations including ERA, PGT-A, and Advanced Laparoscopy.",
                link: "/hormonal-evaluation"
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-[#FAFAFA] p-8 rounded-[2rem] hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-[#ffebf2] group">
                <div className="w-14 h-14 rounded-2xl bg-[#ffebf2] text-[#fe94ba] flex items-center justify-center mb-6 group-hover:bg-[#fe94ba] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-serif text-[#332D2F] mb-3">{service.title}</h4>
                <p className="text-[#7A7174] text-sm font-light leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a href={service.link} className="inline-flex items-center gap-2 text-sm font-medium text-[#fe94ba] group-hover:text-[#332D2F] transition-colors">
                  Learn more <ChevronRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Journey Section */}
      <section id="journey" className="py-24 md:py-32 bg-[#ffebf2]/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#fe94ba] uppercase mb-4">The Process</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#332D2F] leading-tight mb-12">
              A transparent, step-by-step journey.
            </h3>
            <div className="max-w-xl">
              {[
                { num: "01", title: "Initial Consultation", desc: "Meet with your dedicated specialist to discuss your medical history, goals, and outline the necessary diagnostic testing." },
                { num: "02", title: "Diagnostic Testing", desc: "Comprehensive evaluations for both partners to deeply understand your unique reproductive profile." },
                { num: "03", title: "Personalized Roadmap", desc: "We design a customized treatment protocol tailored specifically to your biology and personal preferences." },
                { num: "04", title: "Treatment & Support", desc: "Undergo your tailored treatment with 24/7 access to our nursing team and dedicated emotional support counselors." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start pb-10 mb-10 border-b border-[#fe94ba]/20 last:border-0 last:pb-0 last:mb-0 group">
                  <span className="text-4xl md:text-5xl font-serif text-[#fe94ba]/70 group-hover:text-[#fe94ba] transition-colors mt-1">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="text-xl font-serif text-[#332D2F] mb-2">{step.title}</h4>
                    <p className="text-[#7A7174] font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full h-[400px] md:h-full min-h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#fe94ba]/10 bg-[#ffebf2]/80 mt-8 md:mt-0">
             {/* Deeply emotional photo of a mother with her child - Updated to a stable URL */}
             <img 
                src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1000&q=80" 
                alt="Mother warmly embracing her child" 
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
          </div>
        </div>
      </section>

      {/* 6. Testimonial Section */}
      <section className="relative py-32 bg-[#332D2F] overflow-hidden">
        {/* Background Image: Highly emotional close up of a mother holding her baby's hand */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1554230810-7e3f8b056cc2?q=80&w=2000&auto=format&fit=crop" 
            alt="Mother warmly and emotionally holding her child" 
            className="w-full h-full object-cover object-center grayscale mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-[#332D2F]/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
          <Quote size={48} className="text-[#fe94ba] mx-auto mb-10 opacity-80" />
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-relaxed mb-12">
            "From the moment we walked in, the anxiety began to fade. The team at Asian Infertility didn't just treat us as patients; they cared for us like family. After 3 years of struggling, we are finally holding our little miracle."
          </h3>
          <p className="text-[#fe94ba] font-medium tracking-wide uppercase text-sm mb-4">
            — Sarah & Michael T.
          </p>
          <div className="flex justify-center gap-1 text-[#fe94ba]">
            {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
          </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        {/* Fixed: Removed 'hidden lg:block' so it's always visible. Acts as a soft background on mobile and a solid side-image on desktop */}
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-0 bg-[#ffebf2]/20 lg:rounded-l-[5rem]">
          <img 
            src="https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Mother gazing lovingly at her child" 
            className="w-full h-full object-cover object-center opacity-15 lg:opacity-70 lg:rounded-l-[5rem]"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#332D2F] mb-8 leading-tight">
              Ready to take the <br className="hidden lg:block"/> first step?
            </h2>
            <p className="text-lg text-[#7A7174] font-light mb-12 max-w-xl mx-auto lg:mx-0">
              Schedule a consultation today. Our specialists are here to listen, evaluate, and guide you gently towards your dream of building a family.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5">
              <button className="bg-[#fe94ba] text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-[#e87a9f] transition-all shadow-md flex items-center justify-center gap-3">
                <Calendar size={20} />
                Book Appointment
              </button>
              <button className="bg-[#ffebf2] text-[#fe94ba] px-10 py-5 rounded-full text-lg font-medium hover:bg-[#fe94ba] hover:text-white transition-all flex items-center justify-center gap-3">
                <Phone size={20} />
                Call Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAFAFA] pt-20 pb-10 border-t border-[#ffebf2]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-5 gap-12 md:gap-8 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Heart size={20} className="text-[#fe94ba] fill-current" />
                <span className="font-serif text-2xl tracking-wide text-[#332D2F]">Asian Infertility.</span>
              </div>
              <p className="text-[#7A7174] font-light max-w-sm mb-8">
                Providing advanced, compassionate fertility care to help you navigate your path to parenthood with confidence and grace.
              </p>
            </div>
            
            <div>
              <h5 className="font-medium text-[#332D2F] mb-6">Quick Links</h5>
              <ul className="space-y-4">
                <li><a href="/about-us" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">About Us</a></li>
                <li><a href="/our-team" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">Our Team</a></li>
                <li><a href="/centre-of-excellence" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">Centre of Excellence</a></li>
                <li><a href="/testimonials" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">Testimonials</a></li>
                <li><a href="/faqs" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-medium text-[#332D2F] mb-6">Key Treatments</h5>
              <ul className="space-y-4">
                <li><a href="/ivf-in-vitro-fertilization" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">IVF Treatment</a></li>
                <li><a href="/icsi-intra-cytoplasmic-sperm-injection" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">ICSI Treatment</a></li>
                <li><a href="/iui-intra-uterine-insemination" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">IUI Treatment</a></li>
                <li><a href="/egg-freezing" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">Egg Freezing</a></li>
                <li><a href="/surrogacy-treatment" className="text-[#7A7174] hover:text-[#fe94ba] font-light text-sm transition-colors">Surrogacy</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-medium text-[#332D2F] mb-6">Connect</h5>
              <ul className="space-y-4">
                <li className="text-[#7A7174] font-light text-sm"><a href="/contact-us" className="hover:text-[#fe94ba] transition-colors">Contact Us</a></li>
                <li className="text-[#7A7174] font-light text-sm">hello@asianinfertility.com</li>
                <li className="text-[#7A7174] font-light text-sm">+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[#ffebf2] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#7A7174] text-sm font-light">
              © {new Date().getFullYear()} Asian Infertility Clinic. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="/privacy-policy" className="text-[#7A7174] hover:text-[#fe94ba] text-sm font-light transition-colors">Privacy Policy</a>
              <a href="/terms-conditions" className="text-[#7A7174] hover:text-[#fe94ba] text-sm font-light transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Star Icon for Testimonial
function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
    </svg>
  );
}
