import { useEffect, useRef, useState } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import AOS from "aos";
import Swiper from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

/* ================================================================
   DATA
================================================================ */
const courses = [
  {
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
    badge: "Degree",
    name: "B.Sc. Interior Design",
    desc: "A comprehensive 3-year program covering design principles, spatial planning, material science, and professional studio practice.",
    duration: "3 Years",
    eligibility: "10+2 / Equivalent",
  },
  {
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    badge: "Diploma",
    name: "Diploma in Interior Design",
    desc: "An intensive 1-year course providing hands-on experience with industry tools and live project work.",
    duration: "1 Year",
    eligibility: "10th Pass",
  },
  {
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
    badge: "Advanced",
    name: "Advanced Design Studio",
    desc: "An advanced 6-month workshop for working professionals to master contemporary design methodologies and AI tools.",
    duration: "6 Months",
    eligibility: "Any Graduate",
  },
  {
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&q=80",
    badge: "Certificate",
    name: "Certificate in Space Design",
    desc: "A focused short-term program covering residential and commercial space design fundamentals.",
    duration: "3 Months",
    eligibility: "10th Pass",
  },
];

const features = [
  { icon: "fa-chalkboard-teacher", title: "Industry Expert Faculty", desc: "Learn from practicing designers with 15+ years of real-world project experience." },
  { icon: "fa-drafting-compass", title: "Live Design Projects", desc: "Work on actual client briefs and portfolio-grade projects from semester one." },
  { icon: "fa-building", title: "Modern Design Studios", desc: "State-of-the-art studios equipped with the latest design software and materials." },
  { icon: "fa-briefcase", title: "Placement Assistance", desc: "Dedicated placement cell with 1000+ partner recruiters across India and abroad." },
  { icon: "fa-globe", title: "International Exposure", desc: "Annual study tours and collaboration programs with global design institutions." },
  { icon: "fa-user-tie", title: "Internship Opportunities", desc: "Paid internships arranged with leading design studios from semester two." },
  { icon: "fa-robot", title: "AI-Based Learning", desc: "Integrate AI and parametric design tools into your creative workflow." },
  { icon: "fa-tools", title: "Practical Workshops", desc: "Weekly hands-on sessions in carpentry, fabrics, lighting, and material labs." },
];

const alumni = [
  { image: "https://i.pravatar.cc/150?img=47", name: "Priya Sharma", title: "Senior Designer", company: "Godrej Interiors" },
  { image: "https://i.pravatar.cc/150?img=48", name: "Rohan Mehta", title: "Design Lead", company: "HOK International" },
  { image: "https://i.pravatar.cc/150?img=49", name: "Neha Patel", title: "Project Head", company: "Sobha Developers" },
  { image: "https://i.pravatar.cc/150?img=50", name: "Arjun Singh", title: "Studio Director", company: "Studio Lotus" },
  { image: "https://i.pravatar.cc/150?img=51", name: "Divya Nair", title: "Visual Director", company: "Lodha Group" },
  { image: "https://i.pravatar.cc/150?img=52", name: "Karan Gupta", title: "Creative Lead", company: "Livspace" },
];

const testimonials = [
  {
    image: "https://i.pravatar.cc/150?img=31",
    name: "Ananya Verma",
    course: "B.Sc. Interior Design, 2022",
    review: "The curriculum is unmatched. I got placed at a top design firm even before graduation. The faculty's industry connections made all the difference.",
  },
  {
    image: "https://i.pravatar.cc/150?img=32",
    name: "Siddharth Rao",
    course: "Advanced Design Studio, 2023",
    review: "The live project approach is what sets this institute apart. I built a real portfolio with real clients, and my confidence as a designer skyrocketed.",
  },
  {
    image: "https://i.pravatar.cc/150?img=33",
    name: "Meera Iyer",
    course: "Diploma in Interior Design, 2023",
    review: "From day one, it felt like a professional studio, not a classroom. The mentoring and internship placements are exceptional.",
  },
  {
    image: "https://i.pravatar.cc/150?img=34",
    name: "Rahul Kapoor",
    course: "B.Sc. Interior Design, 2021",
    review: "I went from zero design knowledge to leading projects at a top firm within two years. The institute's alumni network is incredibly powerful.",
  },
  {
    image: "https://i.pravatar.cc/150?img=35",
    name: "Sneha Kulkarni",
    course: "Certificate in Space Design, 2024",
    review: "Even the short certificate program gave me skills I use every day. The AI design workshops were particularly transformative.",
  },
];

const faqs = [
  { q: "What is the eligibility for the B.Sc. Interior Design program?", a: "Candidates must have passed 10+2 (or equivalent) from a recognized board in any stream. A design aptitude test and personal interview may be required." },
  { q: "Are there any scholarships or financial aid available?", a: "Yes, we offer merit-based scholarships covering up to 50% of tuition fees, along with EMI-based payment plans and education loan assistance through partner banks." },
  { q: "What is the placement track record of the institute?", a: "We maintain 100% placement assistance with dedicated career counseling. 92% of our graduates are placed within 3 months of program completion at leading firms globally." },
  { q: "Do you offer online or part-time courses?", a: "We offer weekend and part-time programs for working professionals in select courses. Online hybrid formats are available for theory modules." },
  { q: "What software tools are covered in the curriculum?", a: "AutoCAD, SketchUp, 3ds Max, V-Ray, Revit, Adobe Creative Suite, Rhino, and AI-powered tools like Midjourney and Stable Diffusion for design visualization." },
  { q: "Is there hostel accommodation available for outstation students?", a: "Yes, we have tie-ups with verified PG accommodations near the campus. Our student services team assists with housing, transport, and settling in." },
  { q: "How practical-oriented is the curriculum?", a: "60% of each program is studio-based practice. Students work on live client briefs from semester two, ensuring a portfolio-ready outcome upon graduation." },
  { q: "Can I transfer credits from another design institute?", a: "Credit transfers are evaluated on a case-by-case basis by our academic committee. Please contact the admissions team with your transcript for assessment." },
  { q: "Are there international study tour opportunities?", a: "Yes, annual international study tours to design capitals such as Milan, Dubai, Singapore, and New York are organized, with subsidized packages for enrolled students." },
  { q: "How do I apply for admission?", a: "You can apply by filling the enquiry form on our website, and our admissions counselor will guide you through the form submission, aptitude test, and interview process." },
];

const counters = [
  { icon: "fa-award", number: 35, suffix: "+", label: "Years of Excellence" },
  { icon: "fa-user-graduate", number: 50000, suffix: "+", label: "Alumni Worldwide" },
  { icon: "fa-building-user", number: 1000, suffix: "+", label: "Recruiter Partners" },
  { icon: "fa-chart-line", number: 100, suffix: "%", label: "Placement Assistance" },
  { icon: "fa-handshake", number: 500, suffix: "+", label: "Industry Partners" },
];

/* ================================================================
   COUNTER HOOK
================================================================ */
function useCounter(target: number, duration = 2000, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

function CounterItem({ icon, number, suffix, label, started }: { icon: string; number: number; suffix: string; label: string; started: boolean }) {
  const val = useCounter(number, 2200, started);
  return (
    <div className="col-6 col-md-4 col-lg" data-aos="fade-up">
      <div className="counter-card">
        <div className="counter-icon"><i className={`fa-solid ${icon}`}></i></div>
        <div className="counter-number">{val.toLocaleString()}{suffix}</div>
        <div className="counter-label">{label}</div>
      </div>
    </div>
  );
}

/* ================================================================
   NAVBAR
================================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav className={`navbar navbar-expand-lg navbar-custom ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <a className="navbar-brand navbar-brand-text" href="#">IDI<span>.</span></a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {["About", "Courses", "Alumni", "FAQ"].map(n => (
              <li key={n} className="nav-item">
                <a className="nav-link nav-link-custom" href={`#${n.toLowerCase()}`}>{n}</a>
              </li>
            ))}
            <li className="nav-item ms-lg-2">
              <a className="nav-link btn-nav-cta" href="#enquiry">Apply Now</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

/* ================================================================
   ENQUIRY FORM
================================================================ */
function EnquiryForm() {
  const [form, setForm] = useState({ fullName: "", mobile: "", email: "", city: "", course: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMsg(data.message);
        setForm({ fullName: "", mobile: "", email: "", city: "", course: "" });
      } else {
        setStatus("error");
        setMsg("Please fill all fields correctly.");
      }
    } catch {
      setStatus("error");
      setMsg("Something went wrong. Please try again.");
    }
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <div className="enquiry-card" id="enquiry">
      <div className="card-label">Admission Enquiry</div>
      <h4>Get Started Today</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input className="form-control-custom" name="fullName" value={form.fullName} onChange={handleChange}
            placeholder="Full Name *" required />
        </div>
        <div className="mb-3">
          <input className="form-control-custom" name="mobile" value={form.mobile} onChange={handleChange}
            placeholder="Mobile Number *" type="tel" required />
        </div>
        <div className="mb-3">
          <input className="form-control-custom" name="email" value={form.email} onChange={handleChange}
            placeholder="Email Address *" type="email" required />
        </div>
        <div className="mb-3">
          <input className="form-control-custom" name="city" value={form.city} onChange={handleChange}
            placeholder="City *" required />
        </div>
        <div className="mb-4">
          <select className="form-control-custom" name="course" value={form.course} onChange={handleChange} required>
            <option value="">Select Course *</option>
            <option>B.Sc. Interior Design</option>
            <option>Diploma in Interior Design</option>
            <option>Advanced Design Studio</option>
            <option>Certificate in Space Design</option>
          </select>
        </div>
        {status === "success" && (
          <div className="mb-3 p-3 rounded-3" style={{ background: "#f0fdf4", border: "1px solid #86efac", color: "#166534", fontSize: "0.88rem" }}>
            <i className="fa-solid fa-circle-check me-2"></i>{msg}
          </div>
        )}
        {status === "error" && (
          <div className="mb-3 p-3 rounded-3" style={{ background: "#fef2f2", border: "1px solid #fca5a5", color: "#991b1b", fontSize: "0.88rem" }}>
            <i className="fa-solid fa-circle-exclamation me-2"></i>{msg}
          </div>
        )}
        <button type="submit" className="btn-form-submit" disabled={status === "loading"}>
          {status === "loading" ? <><i className="fa-solid fa-spinner fa-spin me-2"></i>Submitting…</> : <><i className="fa-solid fa-paper-plane me-2"></i>Submit Enquiry</>}
        </button>
      </form>
    </div>
  );
}

/* ================================================================
   MAIN APP
================================================================ */
export default function App() {
  const [counterStarted, setCounterStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);
  const alumniSwiperRef = useRef<HTMLDivElement>(null);
  const testimonialSwiperRef = useRef<HTMLDivElement>(null);
  const scrollTopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-out-cubic", offset: 60 });

    /* Counter observer */
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setCounterStarted(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (counterRef.current) obs.observe(counterRef.current);

    /* Alumni Swiper */
    new Swiper(alumniSwiperRef.current as HTMLElement, {
      modules: [Pagination, Autoplay],
      slidesPerView: 1.2,
      spaceBetween: 16,
      centeredSlides: false,
      loop: true,
      autoplay: { delay: 3000, disableOnInteraction: false },
      pagination: { el: ".swiper-alumni .swiper-pagination", clickable: true },
      breakpoints: {
        576: { slidesPerView: 2.2 },
        768: { slidesPerView: 3 },
        992: { slidesPerView: 4 },
        1200: { slidesPerView: 5 },
      },
    });

    /* Testimonials Swiper */
    new Swiper(testimonialSwiperRef.current as HTMLElement, {
      modules: [Pagination, Autoplay],
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: ".swiper-testimonials .swiper-pagination", clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
    });

    /* Scroll-to-top */
    const handleScroll = () => {
      if (scrollTopRef.current) {
        scrollTopRef.current.classList.toggle("visible", window.scrollY > 300);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7" data-aos="fade-right">
              <div className="hero-badge">
                <i className="fa-solid fa-circle-dot"></i>
                Admissions Open 2026
              </div>
              <h1 className="hero-title">
                Transform Spaces.<br />
                Shape <span>Futures.</span><br />
                Design <span>Excellence.</span>
              </h1>
              <p className="hero-desc">
                India's premier Interior Design Institute — where creative passion meets
                professional craft. Build a career that shapes how people live, work, and feel.
              </p>
              <ul className="hero-highlights">
                {[
                  ["fa-trophy", "35+ Years of Design Excellence"],
                  ["fa-graduation-cap", "50,000+ Successful Alumni"],
                  ["fa-briefcase", "1000+ Placement Partners"],
                  ["fa-star", "AICTE Approved & Award-Winning Faculty"],
                ].map(([icon, text]) => (
                  <li key={text}><i className={`fa-solid ${icon}`}></i> {text}</li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-3">
                <a className="btn-hero-primary" href="#enquiry">
                  <i className="fa-solid fa-pen-to-square"></i> Apply Now
                </a>
                <a className="btn-hero-outline" href="#courses">
                  <i className="fa-solid fa-book-open"></i> Explore Courses
                </a>
              </div>
            </div>
            <div className="col-lg-5" data-aos="fade-left" data-aos-delay="150">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* ===== COUNTERS ===== */}
      <section className="counter-section" ref={counterRef}>
        <div className="container">
          <div className="row g-3 justify-content-center">
            {counters.map(c => (
              <CounterItem key={c.label} {...c} started={counterStarted} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="about-section" id="about">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="about-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80"
                  alt="Interior Design Studio"
                />
                <div className="about-badge-float float-anim">
                  <div className="icon"><i className="fa-solid fa-medal"></i></div>
                  <div className="info">
                    <strong>35+</strong>
                    <small>Years of Excellence</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="100">
              <div className="section-tag">Who We Are</div>
              <h2 className="section-heading">Crafting the <span>Next Generation</span> of Design Leaders</h2>
              <div className="divider-gold"></div>
              <p style={{ color: "var(--text-mid)", marginBottom: 24, lineHeight: 1.8 }}>
                For over three decades, the Interior Design Institute has been at the vanguard of
                design education in India — blending creative rigor with industry immersion to produce
                graduates who don't just enter the profession, they lead it.
              </p>
              {[
                "AICTE-approved programs recognized nationally and internationally",
                "Curriculum co-designed with leading design firms and industry bodies",
                "State-of-the-art studios, material libraries, and digital labs",
                "Strong global alumni network spanning 40+ countries",
                "Dedicated research center for sustainable and smart design",
              ].map(b => (
                <div key={b} className="about-bullet">
                  <div className="dot"><i className="fa-solid fa-check"></i></div>
                  <span>{b}</span>
                </div>
              ))}
              <div className="mt-4">
                <a className="btn-gold" href="#enquiry">
                  <i className="fa-solid fa-arrow-right"></i> Know More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="why-section" id="why">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <div className="section-tag mx-auto">Why Choose Us</div>
            <h2 className="section-heading">Built for the <span>Industry.</span> Designed for <span>You.</span></h2>
            <div className="divider-gold mx-auto"></div>
            <p className="section-subtext mx-auto text-center">
              Every element of our ecosystem — faculty, curriculum, studios, and networks — is
              calibrated for one outcome: your success as a designer.
            </p>
          </div>
          <div className="row g-4">
            {features.map((f, i) => (
              <div key={f.title} className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay={i * 60}>
                <div className="feature-card">
                  <div className="feature-icon"><i className={`fa-solid ${f.icon}`}></i></div>
                  <h5>{f.title}</h5>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COURSES ===== */}
      <section className="courses-section" id="courses">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <div className="section-tag mx-auto">Our Programs</div>
            <h2 className="section-heading">Find Your <span>Design Path</span></h2>
            <div className="divider-gold mx-auto"></div>
            <p className="section-subtext mx-auto text-center">
              From degree programs to intensive workshops — chart your journey in interior design
              with programs crafted for every stage of your career.
            </p>
          </div>
          <div className="row g-4">
            {courses.map((c, i) => (
              <div key={c.name} className="col-sm-6 col-xl-3" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="course-card">
                  <div className="course-img-wrap">
                    <img src={c.image} alt={c.name} />
                    <span className="course-badge">{c.badge}</span>
                  </div>
                  <div className="course-body">
                    <h5>{c.name}</h5>
                    <p>{c.desc}</p>
                    <div className="course-meta">
                      <div className="course-meta-item">
                        <i className="fa-solid fa-clock"></i> {c.duration}
                      </div>
                      <div className="course-meta-item">
                        <i className="fa-solid fa-graduation-cap"></i> {c.eligibility}
                      </div>
                    </div>
                    <button className="btn-course" onClick={() => document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" })}>
                      Learn More <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ALUMNI ===== */}
      <section className="alumni-section" id="alumni">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <div className="section-tag mx-auto">Our Alumni</div>
            <h2 className="section-heading">Designers <span>Shaping the World</span></h2>
            <div className="divider-gold mx-auto"></div>
            <p className="section-subtext mx-auto text-center">
              Our alumni hold leadership positions at the world's foremost design firms, developers, and consultancies.
            </p>
          </div>
          <div className="swiper swiper-alumni" ref={alumniSwiperRef} data-aos="fade-up" data-aos-delay="100">
            <div className="swiper-wrapper">
              {alumni.map(a => (
                <div key={a.name} className="swiper-slide">
                  <div className="alumni-card">
                    <img className="alumni-avatar" src={a.image} alt={a.name} />
                    <div className="alumni-name">{a.name}</div>
                    <div className="alumni-title">{a.title}</div>
                    <div className="alumni-company">{a.company}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <div className="section-tag mx-auto">Student Stories</div>
            <h2 className="section-heading">Heard From <span>Our Students</span></h2>
            <div className="divider-gold mx-auto"></div>
          </div>
          <div className="swiper swiper-testimonials" ref={testimonialSwiperRef} data-aos="fade-up" data-aos-delay="100">
            <div className="swiper-wrapper">
              {testimonials.map(t => (
                <div key={t.name} className="swiper-slide">
                  <div className="testimonial-card">
                    <div className="testimonial-stars">★★★★★</div>
                    <p className="testimonial-quote">{t.review}</p>
                    <div className="testimonial-author">
                      <img src={t.image} alt={t.name} />
                      <div>
                        <div className="name">{t.name}</div>
                        <div className="course">{t.course}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="faq-section" id="faq">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <div className="section-tag mx-auto">FAQs</div>
            <h2 className="section-heading">Your Questions, <span>Answered</span></h2>
            <div className="divider-gold mx-auto"></div>
            <p className="section-subtext mx-auto text-center">
              Everything you need to know about our programs, admissions, and campus life.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-9" data-aos="fade-up" data-aos-delay="100">
              {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="container text-center" data-aos="zoom-in">
          <div className="section-tag mx-auto" style={{ background: "rgba(201,168,76,0.18)", color: "var(--gold-light)", border: "1px solid rgba(201,168,76,0.3)" }}>
            Limited Seats Available
          </div>
          <h2 className="cta-title mt-3">
            Admissions Open for <span>2026</span>
          </h2>
          <p className="cta-desc mx-auto">
            Take the first step toward a career that combines creativity, craft, and commerce.
            Join 50,000+ alumni who've shaped some of the world's most beautiful spaces.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <a className="btn-cta-primary" href="#enquiry">
              <i className="fa-solid fa-pen-to-square"></i> Apply Now
            </a>
            <a className="btn-cta-outline" href="#courses">
              <i className="fa-solid fa-download"></i> Download Brochure
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer-section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-4">
              <div className="footer-brand">IDI<span>.</span> Interior Design Institute</div>
              <p className="footer-desc">
                Shaping India's finest interior designers since 1989. Where creativity
                meets craft and passion becomes profession.
              </p>
              <div className="social-links">
                {["fa-brands fa-instagram", "fa-brands fa-facebook-f", "fa-brands fa-linkedin-in", "fa-brands fa-youtube", "fa-brands fa-x-twitter"].map(ic => (
                  <a key={ic} href="#" className="social-link"><i className={ic}></i></a>
                ))}
              </div>
            </div>
            <div className="col-sm-6 col-lg-2">
              <div className="footer-heading">Quick Links</div>
              <ul className="footer-links">
                {["About Us", "Courses", "Alumni", "Testimonials", "FAQ", "Contact Us"].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="col-sm-6 col-lg-2">
              <div className="footer-heading">Programs</div>
              <ul className="footer-links">
                {["B.Sc. Interior Design", "Diploma Program", "Advanced Studio", "Certificate Course", "Online Courses"].map(l => (
                  <li key={l}><a href="#courses">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="col-lg-4">
              <div className="footer-heading">Contact Us</div>
              {[
                { ico: "fa-location-dot", text: "12, Design Square, Bandra West, Mumbai — 400050" },
                { ico: "fa-phone", text: "+91 98765 43210 | +91 98765 43211" },
                { ico: "fa-envelope", text: "admissions@idi.edu.in" },
                { ico: "fa-clock", text: "Mon – Sat, 9:00 AM – 6:00 PM" },
              ].map(c => (
                <div key={c.ico} className="footer-contact-item">
                  <div className="ico"><i className={`fa-solid ${c.ico}`}></i></div>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Interior Design Institute. All rights reserved.</p>
            <p><a href="#">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">Terms of Use</a> &nbsp;·&nbsp; <a href="#">Sitemap</a></p>
          </div>
        </div>
      </footer>

      {/* ===== SCROLL TOP ===== */}
      <button
        className="scroll-top-btn"
        ref={scrollTopRef}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fa-solid fa-chevron-up"></i>
      </button>
    </>
  );
}

/* ================================================================
   FAQ ITEM
================================================================ */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="icon"><i className="fa-solid fa-plus"></i></span>
      </button>
      <div className="faq-answer"><p>{a}</p></div>
    </div>
  );
}
