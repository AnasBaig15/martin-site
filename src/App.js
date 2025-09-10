import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { ChevronDown, Star, Users, Award, Zap, Globe, Shield, ArrowRight, Menu, X, Play, CheckCircle } from "lucide-react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

  // Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EnhancedLandingPage() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const cursorRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const heroHeadingRef = useRef(null);
  const heroSubheadingRef = useRef(null);
  const heroButtonsRef = useRef(null);
  const sectionHeadingsRef = useRef([]);
  const serviceCardsRef = useRef([]);
  const processItemsRef = useRef([]);
  const portfolioItemsRef = useRef([]);
  const testimonialCardsRef = useRef([]);
  const faqItemsRef = useRef([]);

  // Particle.js initialization - fixed
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // Fixed particle configuration
  const particlesOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "repulse",
            parallax: {
              enable: false,
              force: 60,
              smooth: 10
            }
          },
          resize: true,
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: "#d8b4fe",
        },
        links: {
          color: "#d8b4fe",
          distance: 150,
          enable: true,
          opacity: 0.5,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 2,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 5 },
        },
      },
      detectRetina: true,
    }),
    [],
  );


  useEffect(() => {
    // Custom cursor
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Parallax effect for hero
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "We offer comprehensive digital services including web development, brand strategy, digital marketing, UI/UX design, e-commerce solutions, and strategic consulting.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on scope and complexity. A typical website takes 4-8 weeks, while comprehensive brand projects can take 8-12 weeks.",
    },
    {
      question: "Do you work with startups?",
      answer:
        "Absolutely! We love working with startups and have special packages designed to help early-stage companies establish their digital presence effectively.",
    },
    {
      question: "What is your design process?",
      answer:
        "Our process includes Discovery, Strategy, Design, and Launch phases. We maintain close collaboration throughout, ensuring your vision is realized perfectly.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
 // GSAP Animations
  useEffect(() => {
    // Hero section animations
    gsap.fromTo(heroHeadingRef.current.children, 
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.2,
        ease: "power3.out"
      }
    );

    gsap.fromTo(heroSubheadingRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        delay: 0.5,
        ease: "power3.out"
      }
    );

    gsap.fromTo(heroButtonsRef.current.children,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2,
        delay: 0.8,
        ease: "back.out(1.7)"
      }
    );

    // Section heading animations
    sectionHeadingsRef.current.forEach((el) => {
      if (el) {
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // Service cards animations
    serviceCardsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // Process items animations
    processItemsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { y: 50, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // Portfolio items animations
    portfolioItemsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { y: 100, opacity: 0, rotationY: 15 },
          {
            y: 0,
            opacity: 1,
            rotationY: 0,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // Testimonial cards animations
    testimonialCardsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // FAQ items animations
    faqItemsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none"
            }
          }
        );
      }
    });

    // Clean up ScrollTrigger when component unmounts
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);


  //  useEffect(() => {
  //   const tiltSection = document.querySelector(".tilt-section");
  //   const tiltInner = document.querySelector(".tilt-inner");

  //   if (!tiltSection || !tiltInner) return;

  //   const handleMouseMove = (e) => {
  //     const { offsetWidth: width, offsetHeight: height } = tiltSection;
  //     const { offsetX: x, offsetY: y } = e;

  //     const rotateX = (y / height - 0.5) * -20;
  //     const rotateY = (x / width - 0.5) * 20;

  //     tiltInner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  //   };

  //   const handleMouseLeave = () => {
  //     tiltInner.style.transform = "rotateX(0deg) rotateY(0deg)";
  //   };

  //   tiltSection.addEventListener("mousemove", handleMouseMove);
  //   tiltSection.addEventListener("mouseleave", handleMouseLeave);

  //   return () => {
  //     tiltSection.removeEventListener("mousemove", handleMouseMove);
  //     tiltSection.removeEventListener("mouseleave", handleMouseLeave);
  //   };
  // }, []);

  // const cards = [
  //   { title: "Trust Pilot Verified Company", color: "bg-green-500" },
  //   { title: "Clutch Verified Company", color: "bg-orange-500" },
  //   { title: "Good Firms Verified Company", color: "bg-blue-500" },
  //   { title: "Upwork Verified Company", color: "bg-green-600" },
  //   { title: "Bark Verified Company", color: "bg-indigo-500" },
  //   { title: "Freelancer Verified Company", color: "bg-cyan-500" },
  //   { title: "CMS Wordpress", color: "bg-slate-700" },
  //   { title: "CMS Shopify", color: "bg-green-700" },
  //   { title: "CMS Webflow", color: "bg-indigo-700" },
  //   { title: "Laravel Framework", color: "bg-red-600" },
  //   { title: "Bootstrap Framework", color: "bg-purple-600" },
  // ];
  return (
    <div className="relative overflow-hidden bg-black text-white">
      {/* Particle Background */}
    <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="fixed top-0 left-0 w-full h-full z-0"
      />

      {/* Custom Cursor */}
      <div 
        ref={cursorRef}
        className="fixed w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full pointer-events-none z-50 mix-blend-difference opacity-75 transition-all duration-150 ease-out"
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 opacity-60 z-2" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Marten<span className="text-white">Digitals</span>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Services', 'About', 'Work', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-white/80 hover:text-white transition-all duration-300 group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              {['Services', 'About', 'Work', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 z-10">
        <div className="max-w-7xl mx-auto text-center z-10">
          <h1 ref={heroHeadingRef}  className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              We Create
            </span>
            <span className="block text-white">
              Digital Magic
            </span>
          </h1>
          
          <p  ref={heroSubheadingRef} className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Transform your vision into stunning digital experiences that captivate audiences and drive results
          </p>
          
          <div ref={heroButtonsRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold text-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              <span className="relative z-10 flex items-center">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="flex items-center px-8 py-4 border-2 border-white/20 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300">
              <Play className="w-5 h-5 mr-2" />
              Watch Our Story
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

    {/* Stats Section */}
<section className="relative py-20 px-6 lg:px-8 bg-gradient-to-r from-purple-900/20 to-pink-900/20 z-10">
  <div className="max-w-7xl mx-auto">
    <div
      ref={(el) => (sectionHeadingsRef.current[0] = el)}
      className="flex flex-wrap justify-between items-center gap-8"
    >
      {[
        { number: "500+", label: "Projects Completed", icon: Award },
        { number: "50+", label: "Happy Clients", icon: Users },
        { number: "5+", label: "Years Experience", icon: Star },
        { number: "24/7", label: "Support Available", icon: Shield },
      ].map((stat, index) => (
        <div key={index} className="flex-1 text-center group min-w-[150px]">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
            <stat.icon className="w-8 h-8 text-white" />
          </div>
          <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            {stat.number}
          </div>
          <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Services Section */}
      <section id="services" className="relative py-24 px-6 lg:px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <div ref={el => sectionHeadingsRef.current[1] = el} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Services
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We offer comprehensive digital solutions to elevate your brand
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Web Development',
                description: 'Custom websites built with cutting-edge technology for maximum performance and user experience.',
                icon: Globe,
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Brand Strategy',
                description: 'Complete brand identity solutions that resonate with your target audience and drive engagement.',
                icon: Star,
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Digital Marketing',
                description: 'Data-driven marketing campaigns that boost your online presence and generate real results.',
                icon: Zap,
                gradient: 'from-orange-500 to-red-500'
              },
              {
                title: 'UI/UX Design',
                description: 'Intuitive and beautiful interfaces that enhance user satisfaction and conversion rates.',
                icon: Award,
                gradient: 'from-green-500 to-teal-500'
              },
              {
                title: 'E-commerce Solutions',
                description: 'Complete online store solutions with secure payment processing and inventory management.',
                icon: Shield,
                gradient: 'from-indigo-500 to-purple-500'
              },
              {
                title: 'Consulting',
                description: 'Strategic guidance to help you navigate the digital landscape and achieve your business goals.',
                icon: Users,
                gradient: 'from-pink-500 to-rose-500'
              }
            ].map((service, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl blur-xl from-purple-600/20 to-pink-600/20" />
                <div className="relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-500 group-hover:scale-105">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{service.description}</p>
                  <div className="mt-6 flex items-center text-purple-400 group-hover:text-pink-400 transition-colors duration-300">
                    <span className="text-sm font-semibold">Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-24 px-6 lg:px-8 bg-gradient-to-r from-purple-900/10 to-pink-900/10 z-10">
        <div className="max-w-7xl mx-auto">
          <div ref={el => sectionHeadingsRef.current[2] = el} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Process
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A streamlined approach to bring your digital vision to life
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your business goals and target audience' },
              { step: '02', title: 'Strategy', description: 'Crafting a comprehensive digital strategy' },
              { step: '03', title: 'Design', description: 'Creating stunning visual experiences' },
              { step: '04', title: 'Launch', description: 'Deploying and optimizing your solution' }
            ].map((process, index) => (
              <div  ref={el => processItemsRef.current[index] = el} key={index} className="relative group">
                <div className="text-center">
                  <div className="relative inline-block mb-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                      {process.step}
                    </div>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 opacity-30" />
                    )}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{process.title}</h3>
                  <p className="text-gray-300">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="relative py-24 px-6 lg:px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <div ref={el => sectionHeadingsRef.current[3] = el} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Featured Work
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Showcasing our most impactful projects and success stories
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'E-commerce Revolution', category: 'Web Development', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=400&fit=crop' },
              { title: 'Brand Transformation', category: 'Branding', image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&h=400&fit=crop' },
              { title: 'Mobile App Design', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=400&fit=crop' },
              { title: 'Digital Campaign', category: 'Marketing', image: 'https://cdn.prod.website-files.com/63abbe56c73ddf03b10b6caf/64c21e21fb7255f4c73957eb_best%20digital%20marketing%20campaign.webp' },
              { title: 'SaaS Platform', category: 'Web Development', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h-400&fit=crop' },
              { title: 'Startup Identity', category: 'Branding', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h-400&fit=crop' }
            ].map((project, index) => (
              <div  ref={el => portfolioItemsRef.current[index] = el} key={index} className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:scale-105 transition-all duration-500">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-sm text-purple-400 mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex items-center text-white/80">
                    <span className="text-sm">View Project</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative py-24 px-6 lg:px-8 bg-gradient-to-r from-purple-900/10 to-pink-900/10 z-10">
        <div className="max-w-7xl mx-auto">
          <div ref={el => sectionHeadingsRef.current[4] = el}  className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Client Stories
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What our clients say about working with us
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'CEO, TechStart',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
                content: 'Digital Nexus transformed our entire digital presence. The results exceeded our expectations, and our conversion rates increased by 300%.',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Founder, InnovateCo',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                content: 'Working with this team was incredible. They understood our vision perfectly and delivered a product that truly represents our brand.',
                rating: 5
              },
              {
                name: 'Emily Rodriguez',
                role: 'Marketing Director, GrowthLab',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
                content: 'The attention to detail and creative approach they brought to our project was outstanding. Highly recommend their services!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div  ref={el => testimonialCardsRef.current[index] = el} key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div className="relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-500">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 px-6 lg:px-8 z-10">
        <div className="max-w-4xl mx-auto">
          <div ref={el => sectionHeadingsRef.current[5] = el} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Frequently Asked
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Everything you need to know about working with us
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
              ref={el => faqItemsRef.current[index] = el}
                key={index}
                className="group border border-white/10 rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between group-hover:bg-gradient-to-r group-hover:from-purple-600/10 group-hover:to-pink-600/10 transition-all duration-300"
                >
                  <span className="text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple-400 transform transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`px-6 pb-6 transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-40 opacity-100"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative py-24 px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-pink-600 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Ready to Start Your
            <span className="block">Digital Journey?</span>
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's collaborate to create something extraordinary that will set your brand apart from the competition
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group px-10 py-5 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="px-10 py-5 border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300">
              Schedule Consultation
            </button>
          </div>

          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-white/60">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Free Consultation
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              No Long-term Contracts
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              24/7 Support
            </div>
          </div>
        </div>
      </section>
     

      {/* <section className="bg-gradient-to-br from-purple-900 via-black to-indigo-900 min-h-screen flex items-center justify-center p-8">
      <div className="tilt-section w-full flex flex-col items-center perspective-[1000px]">
        <div className="tilt-inner w-full max-w-7xl transition-transform duration-200 ease-out [transform-style:preserve-3d]">
          <div className="text-center mb-10">
            <h2 className="text-white text-4xl font-bold">
              Known <span className="text-yellow-400">Platforms</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`${card.color} text-white p-10 min-h-[220px] rounded-2xl shadow-lg`}
              >
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <p className="mt-4 text-lg">5 Star Ratings</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section> */}

      {/* Footer */}
      <footer className="relative py-12 px-6 lg:px-8 bg-black/50 border-t border-white/10 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8">
            Marten<span className="text-white">Digitals</span>
          </div>
          <p className="text-gray-400 mb-8">
            © 2025 Marten Digitals. All rights reserved. Crafted with passion for digital excellence.
          </p>
          <div className="flex justify-center space-x-8">
            {['Privacy Policy', 'Terms of Service', 'Contact Us'].map((link) => (
              <a key={link} href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>


      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}