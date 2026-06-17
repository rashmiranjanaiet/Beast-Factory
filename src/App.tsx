import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  HeartPulse,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Users,
  X,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const asset = (name: string) => `/assets/${name}`;

const navItems = ["About", "Plans", "Facilities", "Trainers", "Gallery", "Contact"];

const stats = [
  { value: 450, suffix: "+", label: "Members trained" },
  { value: 9, suffix: "+", label: "Years coaching" },
  { value: 18, suffix: "+", label: "Training stations" },
  { value: 95, suffix: "%", label: "Retention focus" },
];

const facilities = [
  { title: "Strength Zone", icon: Dumbbell, image: asset("strength.png"), text: "Plate-loaded machines, benches, racks, and progressive strength coaching." },
  { title: "Cardio & Conditioning", icon: HeartPulse, image: asset("boxing.png"), text: "Treadmills, cycling, HIIT blocks, boxing bag, and stamina-focused sessions." },
  { title: "Nutrition Desk", icon: ShieldCheck, image: asset("nutrition.png"), text: "Guidance for fat loss, lean gain, and practical diet routines." },
  { title: "Free Weights", icon: Flame, image: asset("dumbbell-rack.jpg"), text: "Dumbbells, barbells, cable stacks, and daily form supervision." },
  { title: "Functional Training", icon: Zap, image: asset("trx.jpg"), text: "TRX, mobility, core, athletic movement, and full-body circuits." },
  { title: "Personal Coaching", icon: Users, image: asset("trainer.jpg"), text: "One-to-one attention for beginners, athletes, and transformation goals." },
];

const plans = [
  { name: "Starter", price: "₹599", period: "/ month", perks: ["Gym floor access", "Basic workout plan", "Locker support", "Flexible timing"] },
  { name: "Beast Mode", price: "₹999", period: "/ month", featured: true, perks: ["All Starter benefits", "Trainer guidance", "Monthly progress check", "Cardio + strength plan"] },
  { name: "Elite Transform", price: "₹1499", period: "/ month", perks: ["Priority coaching", "Nutrition direction", "Transformation tracking", "Advanced split routines"] },
];

const trainers = [
  { name: "Rakesh Pradhan", role: "Strength & Hypertrophy Coach", image: asset("trainer.jpg") },
  { name: "Priya Das", role: "Weight Loss & Conditioning", image: asset("machine.jpg") },
  { name: "Amit Nayak", role: "Functional Fitness Coach", image: asset("barbell.jpg") },
];

const transformations = [
  { name: "12 Week Lean Gain", before: asset("plates.jpg"), after: asset("gym-floor.png") },
  { name: "Fat Loss Sprint", before: asset("dumbbells-blue.jpg"), after: asset("boxing.png") },
  { name: "Strength Rebuild", before: asset("machine.jpg"), after: asset("strength.png") },
];

const testimonials = [
  { name: "Sourav M.", quote: "The trainers fixed my form in the first week. The place has serious energy without feeling intimidating." },
  { name: "Ananya P.", quote: "Clean floor, good equipment, and the timing works perfectly around my college schedule." },
  { name: "Debashis R.", quote: "Best value near Old Town. The monthly plan and guidance helped me stay consistent." },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const target = ref.current;
    const tween = gsap.fromTo(
      target,
      { innerText: 0 },
      {
        innerText: value,
        duration: 1.8,
        ease: "power2.out",
        snap: { innerText: 1 },
        scrollTrigger: { trigger: target, start: "top 85%", once: true },
      },
    );
    return () => {
      tween.kill();
    };
  }, [value]);

  return (
    <>
      <span ref={ref}>0</span>
      {suffix}
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 160]);

  const currentTestimonial = testimonials[testimonialIndex];
  const mapSrc = useMemo(() => {
    const q = encodeURIComponent("Plot No. 128, Lewis Road, Near Royal Resort, Samantarapur, Old Town, Bhubaneswar, Odisha 751002");
    return `https://www.google.com/maps?q=${q}&output=embed`;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".parallax-card").forEach((el, index) => {
        gsap.to(el, {
          y: index % 2 === 0 ? -32 : 28,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIndex((index) => (index + 1) % testimonials.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white">
      <div className="loader" aria-hidden="true">
        <img src={asset("logo.png")} alt="" />
      </div>

      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-3">
            <img src={asset("logo.png")} alt="Beast Factory Unisex Gym logo" className="h-12 w-auto rounded-sm object-contain" />
            <span className="hidden text-sm font-black uppercase tracking-[0.22em] text-white sm:block">Beast Factory</span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold uppercase tracking-[0.16em] text-white/72 transition hover:text-[#FF9800]">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#FF9800] px-5 py-3 text-sm font-black uppercase tracking-[0.14em] text-black shadow-[0_0_24px_rgba(255,152,0,0.45)] transition hover:scale-105 md:flex">
            Join Now <ArrowRight size={18} />
          </a>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/10 bg-black/95 px-5 py-5 lg:hidden">
            <div className="grid gap-3">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80 hover:bg-white/10">
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
          <motion.video
            style={{ y: heroY }}
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55"
            src={asset("hero-video.mp4")}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,152,0,0.28),transparent_28%),linear-gradient(90deg,rgba(0,0,0,0.94),rgba(0,0,0,0.62),rgba(0,0,0,0.84))]" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 pt-28 sm:px-6 lg:grid-cols-[1.08fr_0.72fr] lg:px-8">
            <div className="max-w-5xl">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF9800]/40 bg-[#FF9800]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#FFB13B]">
                <Sparkles size={16} /> Bhubaneswar's Beast Mode Floor
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 0.1 }} className="max-w-5xl text-[clamp(3rem,9vw,8.7rem)] font-black uppercase leading-[0.88] tracking-normal">
                Build the body you deserve
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mt-7 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
                Premium unisex strength, cardio, transformation coaching, and nutrition support at Plot No. 128, Lewis Road, Samantarapur, Old Town.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-[#FF9800] px-7 py-4 font-black uppercase tracking-[0.16em] text-black shadow-[0_0_36px_rgba(255,152,0,0.5)] transition hover:scale-105">
                  Join Now <ArrowRight className="transition group-hover:translate-x-1" />
                </a>
                <a href="tel:+919354495216" className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-black uppercase tracking-[0.16em] text-white backdrop-blur-md transition hover:border-[#FF9800] hover:text-[#FF9800]">
                  <Phone size={19} /> Call Gym
                </a>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.3 }} className="glass-card parallax-card self-end p-5">
              <img src={asset("logo.png")} alt="Beast Factory Unisex Gym" className="mx-auto h-24 w-auto object-contain" />
              <div className="mt-5 grid grid-cols-2 gap-3">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="rounded-md border border-white/10 bg-black/40 p-4">
                    <div className="text-3xl font-black text-[#FF9800]"><Counter value={stat.value} suffix={stat.suffix} /></div>
                    <div className="mt-1 text-xs uppercase tracking-[0.16em] text-white/55">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-md bg-white/8 p-4 text-sm text-white/75">
                <Timer className="text-[#FF9800]" /> Mon-Sat 6 AM-9 PM, Sunday Closed
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="reveal">
              <p className="eyebrow">About The Gym</p>
              <h2 className="section-title">Luxury grit, local discipline, real progress.</h2>
              <p className="mt-5 text-lg leading-8 text-white/68">
                Beast Factory Unisex Gym brings a focused training environment to Old Town, Bhubaneswar with strength machines, free weights, cardio, functional training, boxing, and guidance for beginners through advanced lifters.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card p-5">
                    <div className="text-4xl font-black text-[#FF9800]"><Counter value={stat.value} suffix={stat.suffix} /></div>
                    <div className="mt-2 text-sm uppercase tracking-[0.18em] text-white/55">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[asset("gym-floor.png"), asset("cable.png"), asset("nutrition.png"), asset("boxing.png")].map((image, index) => (
                <div key={image} className={`reveal parallax-card overflow-hidden rounded-md border border-white/10 ${index === 1 ? "sm:mt-10" : ""}`}>
                  <img src={image} alt="Beast Factory gym facility" className="h-72 w-full object-cover transition duration-700 hover:scale-110" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className="section bg-white/[0.025]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal max-w-3xl">
              <p className="eyebrow">Membership Plans</p>
              <h2 className="section-title">Start simple. Scale into beast mode.</h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {plans.map((plan) => (
                <motion.article key={plan.name} whileHover={{ y: -10 }} className={`glass-card reveal relative p-7 ${plan.featured ? "border-[#FF9800]/60 shadow-[0_0_46px_rgba(255,152,0,0.18)]" : ""}`}>
                  {plan.featured && <div className="absolute right-5 top-5 rounded-full bg-[#FF9800] px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-black">Popular</div>}
                  <h3 className="text-2xl font-black uppercase">{plan.name}</h3>
                  <div className="mt-6 flex items-end gap-1">
                    <span className="text-6xl font-black text-[#FF9800]">{plan.price}</span>
                    <span className="mb-2 text-white/55">{plan.period}</span>
                  </div>
                  <ul className="mt-7 grid gap-3">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-3 text-white/72">
                        <ShieldCheck size={18} className="text-[#FF9800]" /> {perk}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FF9800]/50 bg-[#FF9800]/10 px-5 py-4 font-black uppercase tracking-[0.16em] text-[#FFB13B] transition hover:bg-[#FF9800] hover:text-black">
                    Choose Plan <ArrowRight size={18} />
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="facilities" className="section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Facilities</p>
                <h2 className="section-title">Everything you need under one hard-working roof.</h2>
              </div>
              <p className="max-w-md text-white/58">Hover each zone for a closer look at the equipment and coaching support available inside Beast Factory.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {facilities.map(({ title, icon: Icon, image, text }) => (
                <motion.article key={title} whileHover={{ y: -8 }} className="facility-card reveal group">
                  <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-42 transition duration-700 group-hover:scale-110 group-hover:opacity-62" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/58 to-transparent" />
                  <div className="relative mt-auto">
                    <Icon className="mb-4 text-[#FF9800]" size={34} />
                    <h3 className="text-2xl font-black uppercase">{title}</h3>
                    <p className="mt-3 leading-7 text-white/70">{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="trainers" className="section bg-white/[0.025]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal text-center">
              <p className="eyebrow justify-center">Trainers</p>
              <h2 className="section-title mx-auto max-w-4xl">Coaching that watches the reps, not just the clock.</h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {trainers.map((trainer) => (
                <article key={trainer.name} className="glass-card reveal overflow-hidden p-0">
                  <img src={trainer.image} alt={trainer.name} className="h-80 w-full object-cover grayscale transition duration-700 hover:grayscale-0" />
                  <div className="p-6">
                    <h3 className="text-2xl font-black">{trainer.name}</h3>
                    <p className="mt-2 text-[#FFB13B]">{trainer.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal max-w-3xl">
              <p className="eyebrow">Transformations</p>
              <h2 className="section-title">Before momentum. After consistency.</h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {transformations.map((item) => (
                <article key={item.name} className="glass-card reveal overflow-hidden p-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative overflow-hidden rounded-md">
                      <img src={item.before} alt={`${item.name} before`} className="h-80 w-full object-cover opacity-78" />
                      <span className="image-label">Before</span>
                    </div>
                    <div className="relative overflow-hidden rounded-md">
                      <img src={item.after} alt={`${item.name} after`} className="h-80 w-full object-cover" />
                      <span className="image-label">After</span>
                    </div>
                  </div>
                  <h3 className="px-2 py-5 text-xl font-black uppercase">{item.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white/[0.025]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <div className="reveal">
              <p className="eyebrow">Testimonials</p>
              <h2 className="section-title">Members feel the difference.</h2>
              <div className="mt-8 flex gap-3">
                <button className="icon-button" onClick={() => setTestimonialIndex((index) => (index - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">
                  <ChevronLeft />
                </button>
                <button className="icon-button" onClick={() => setTestimonialIndex((index) => (index + 1) % testimonials.length)} aria-label="Next testimonial">
                  <ChevronRight />
                </button>
              </div>
            </div>
            <motion.article key={currentTestimonial.name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="glass-card reveal p-8 md:p-10">
              <div className="flex gap-1 text-[#FF9800]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} fill="currentColor" />)}</div>
              <p className="mt-8 text-2xl font-bold leading-10 text-white/86">"{currentTestimonial.quote}"</p>
              <div className="mt-8 text-lg font-black text-[#FFB13B]">{currentTestimonial.name}</div>
            </motion.article>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="reveal">
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Visit Beast Factory today.</h2>
              <div className="mt-8 grid gap-4">
                <a className="contact-row" href="https://maps.google.com/?q=Plot%20No.%20128%2C%20Lewis%20Road%2C%20Near%20Royal%20Resort%2C%20Samantarapur%2C%20Old%20Town%2C%20Bhubaneswar%2C%20Odisha%20751002" target="_blank" rel="noreferrer">
                  <MapPin className="text-[#FF9800]" /> Plot No. 128, Lewis Road, Near Royal Resort, Samantarapur, Old Town, Bhubaneswar, Odisha 751002
                </a>
                <a className="contact-row" href="tel:+919354495216"><Phone className="text-[#FF9800]" /> +91 9354495216</a>
                <a className="contact-row" href="tel:+918658681070"><Phone className="text-[#FF9800]" /> +91 8658681070</a>
                <div className="contact-row"><CalendarDays className="text-[#FF9800]" /> Mon-Sat 6 AM-9 PM, Sunday Closed</div>
              </div>
              <iframe title="Beast Factory Unisex Gym map" className="mt-6 h-80 w-full rounded-md border border-white/10 grayscale invert-[0.9]" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>

            <form className="glass-card reveal p-6 md:p-8" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field sm:col-span-2">
                  <span>Name</span>
                  <input type="text" placeholder="Your name" required />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input type="tel" placeholder="+91" required />
                </label>
                <label className="field">
                  <span>Plan</span>
                  <select defaultValue="Beast Mode">
                    <option>Starter</option>
                    <option>Beast Mode</option>
                    <option>Elite Transform</option>
                  </select>
                </label>
                <label className="field sm:col-span-2">
                  <span>Goal</span>
                  <textarea rows={5} placeholder="Tell us your fitness goal" />
                </label>
              </div>
              <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF9800] px-6 py-4 font-black uppercase tracking-[0.16em] text-black transition hover:scale-[1.02]" type="submit">
                Send Enquiry <Mail size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img src={asset("logo.png")} alt="Beast Factory logo" className="h-16 w-auto" />
            <div>
              <div className="text-lg font-black uppercase">Beast Factory Unisex Gym</div>
              <div className="text-sm text-white/55">Old Town, Bhubaneswar</div>
            </div>
          </div>
          <div className="flex gap-3">
            <a className="icon-button" href="tel:+919354495216" aria-label="Call Beast Factory"><Phone /></a>
            <a className="icon-button" href="https://wa.me/919354495216" target="_blank" rel="noreferrer" aria-label="WhatsApp Beast Factory"><MessageCircle /></a>
            <a className="icon-button" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          </div>
        </div>
      </footer>

      <div className="fixed-action">
        <a href="tel:+919354495216" aria-label="Call"><Phone /></a>
        <a href="https://wa.me/919354495216" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
        <a href="#contact" aria-label="Join Now"><Award /></a>
      </div>
    </div>
  );
}

export default App;
