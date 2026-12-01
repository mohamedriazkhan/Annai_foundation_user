import { FormEvent, useEffect, useRef, useState } from "react";
import { ShaderFill } from "@figma/expressive-components";
import {
  manifest as contactShaderManifest,
  render as contactShaderRender,
  setup as contactShaderSetup,
} from "./lib/custom-effects/CodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355";

const A = "/assets";

type Page =
  | "home"
  | "programs"
  | "events"
  | "donate"
  | "stories"
  | "volunteer"
  | "gallery"
  | "contact";

const navItems: { id: Page; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "423a6.png" },
  { id: "programs", label: "Programs", icon: "a3392.png" },
  { id: "events", label: "Events", icon: "573e5.png" },
  { id: "donate", label: "Donate", icon: "6757c.png" },
  { id: "stories", label: "Success stories", icon: "c9f26.png" },
  { id: "volunteer", label: "Volunteer", icon: "b2ae5.png" },
  { id: "gallery", label: "Gallery", icon: "cf253.png" },
  { id: "contact", label: "Contact us", icon: "a52e5.png" },
];

const socialLinks = [
  {
    icon: "f9c4e.svg",
    label: "Facebook",
    href: "https://www.facebook.com/people/Annaifoundation-Karaikal/pfbid0MPxpNrB9ZUJVxpMBKg9orbghrSqNLAF9fTQ4tyoAsVZaa7SWBdyvtYeaXZMVmzgrl/",
  },
  {
    icon: "c56ff.svg",
    label: "Instagram",
    href: "https://www.instagram.com/annaifoundationkaraikal/",
  },
  {
    icon: "d3145.svg",
    label: "YouTube",
    href: "https://youtube.com/@annaifoundationkaraikal",
  },
  {
    icon: "51197.svg",
    label: "Website",
    href: "https://annaifoundation.com/",
  },
  {
    icon: "8b956.png",
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=919500415161&text=Hi%20",
  },
];

const programCards = [
  "Emergency Ambulance Service",
  "Health Care",
  "Disaster Response",
  "Social Welfare",
  "Livelihood Support",
  "Child Welfare",
  "Education",
  "Community Development",
  "Advocacy",
  "Elder Care",
];

function SocialLinks({ footer = false }: { footer?: boolean }) {
  return (
    <div className={footer ? "social-links footer-social" : "social-links"}>
      {socialLinks.map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
          <img src={`${A}/${item.icon}`} alt="" />
        </a>
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <img className="brand-logo" src={`${A}/cb3a5.png`} alt="Annai Foundation" />
      <SocialLinks />
    </header>
  );
}

function SideNav({
  active,
  open,
  onNavigate,
  onToggle,
}: {
  active: Page;
  open: boolean;
  onNavigate: (page: Page) => void;
  onToggle: () => void;
}) {
  return (
    <aside className={`side-nav ${open ? "is-open" : ""}`}>
      <button className="menu-button" onClick={onToggle} aria-label="Toggle navigation" aria-expanded={open}>
        <img src={`${A}/fa1e3.svg`} alt="" />
      </button>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={active === item.id ? "active" : ""}
            onClick={() => onNavigate(item.id)}
          >
            <img src={`${A}/${item.icon}`} alt="" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h2>Annai foundation</h2>
        <h3>Call us</h3>
        <a href="tel:919500415161">+91 9500415161</a>
        <h3>Mail us</h3>
        <a href="mailto:annaifoundationkarai@gmail.com">annaifoundationkarai@gmail.com</a>
        <h3>connect with us</h3>
        <SocialLinks footer />
      </div>
      <img src={`${A}/c0f6c.png`} alt="" />
    </footer>
  );
}

function Button({
  children,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button className="pill-button" onClick={onClick} type={type}>
      {children}
    </button>
  );
}

function HomePage({ navigate }: { navigate: (page: Page) => void }) {
  const works = [
    ["d0f20.png", "Health & Emergency Services", "Emergency ambulance, health care and disaster response."],
    ["b6b7f.png", "Social Welfare & Livelihood", "Social welfare, livelihood support and child welfare."],
    ["a7426.png", "Civic Empowerment & Advocacy", "Education, community development and advocacy."],
  ];
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">welcome to Annai foundation</p>
          <p className="tagline">Free care, fast help, bright futures — all from the heart.</p>
          <h1>our story</h1>
          <p>
            Annai Foundation is committed to uplifting lives and building stronger communities through
            compassion, service, and sustainable initiatives. We support vulnerable individuals and families
            by addressing key social issues such as poverty, education, and housing.
          </p>
          <div className="hero-actions">
            <h1>Our Aim</h1>
<p>
  We believe that together, we can build a healthier,
  more equitable world. Join us in our journey of
  service and transformation.
</p>
           <h1>Our Commitment</h1>
<p>
  Our ultimate aim is to live for the people and save
  the people — creating lasting impact through every
  initiative we take.
</p>
          </div>
        </div>
        <img className="hero-image" src={`${A}/4d812.png`} alt="Annai Foundation community service" />
      </section>

      <section className="ambulance-banner">
        <img src={`${A}/0c888.png`} alt="Annai ambulance service" />
        <div>
          <h2>Excellence in Emergency Medical Services</h2>
          <p>Annai Ambulance Service in Karaikal - Your trusted partner for timely and reliable medical transportation.</p>
          <a className="small-pill" href="tel:919500415161">call now</a>
        </div>
      </section>

      <section className="impact-strip">
        {[
          ["87a5d.png", "320", "Final Rites Conducted"],
          ["6757c.png", "", "Compassionate Care"],
          ["32211.png", "", "Emergency Ambulance Services"],
          ["8b746.png", "200+", "Accident Victims Assisted"],
        ].map(([icon, count, label]) => (
          <article key={label}>
            <img src={`${A}/${icon}`} alt="" />
            {count && <strong>{count}</strong>}
            <span>{label}</span>
          </article>
        ))}
      </section>

      <section className="cta-stack">
        <article className="hope-card">
          <h2>Give Hope. Change Lives.</h2>
          <p>Your kindness today can bring smiles, save lives, and create a brighter tomorrow for those who need it most.</p>
          <Button onClick={() => navigate("donate")}>Donate</Button>
        </article>
        <article className="change-card">
          <h2>Be the Change. Become Someone&apos;s Hope.</h2>
          <p>Share your time, spread kindness, and make a lasting difference in the lives of those who need you.</p>
          <Button onClick={() => navigate("volunteer")}>join us</Button>
        </article>
      </section>

      <section className="what-we-do">
        <h2>What We Do</h2>
        <div className="work-grid">
          {works.map(([image, title, copy]) => (
            <article key={title}>
              <img src={`${A}/${image}`} alt="" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="changing-lives">
        <h2>Changing Lives Through Our Work</h2>
        <p>
          Explore our comprehensive programs designed to uplift communities through health, welfare, and
          empowerment. From emergency medical services to sustainable community development, our initiatives
          drive meaningful change.
        </p>
        <Button onClick={() => navigate("programs")}>view more</Button>
      </section>

      <section className="event-empty">
        <h2>Up Coming Events</h2>
        <img src={`${A}/c3d49.png`} alt="" />
        <strong>No<br />up coming events</strong>
        <span>Stay Connected With Us</span>
      </section>

      <section className="elderly-card">
        <div>
          <h3>Help Us Care for the Elderly</h3>
          <p>Every contribution helps us provide essential care and support.</p>
        </div>
        <Button onClick={() => navigate("donate")}>Donate Now</Button>
      </section>

      <section className="recent-work">
        <img src={`${A}/0a0e6.png`} alt="Recent Annai Foundation work" />
        <img src={`${A}/9aa44.png`} alt="Recent Annai Foundation work" />
        <img src={`${A}/791d9.png`} alt="Recent Annai Foundation work" />
      </section>
    </div>
  );
}

function ProgramsPage() {
  const [allPrograms, setAllPrograms] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const visible = allPrograms ? programCards : programCards.slice(0, 6);

  return (
    <div className={`programs-page ${allPrograms ? "all-programs" : ""}`}>
      {!allPrograms && (
        <>
          <section className="program-feature">
            <div className="feature-placeholder">upcoming events</div>
            <Button>Support This Cause</Button>
          </section>
          <h1>Recent works</h1>
        </>
      )}
      {allPrograms && <h1 className="rainbow-title">All programs</h1>}
      <div className="program-grid">
        {visible.map((program) => (
          <button key={program} className="program-card" onClick={() => setSelected(program)}>
            <span>Reference image</span>
            <strong>{program}</strong>
          </button>
        ))}
      </div>
      {!allPrograms && <Button onClick={() => setAllPrograms(true)}>view More</Button>}
      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <div className="program-modal" role="dialog" aria-modal="true" aria-label={selected} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <p>short description</p>
            <Button onClick={() => setSelected(null)}>view</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function LabeledInput({ label, required = false, className = "" }: { label: string; required?: boolean; className?: string }) {
  return (
    <label className={className}>
      <span>{label}{required ? " *" : ""}</span>
      <input required={required} />
    </label>
  );
}

function SuccessNotice({ children }: { children: React.ReactNode }) {
  return <div className="success-notice" role="status">{children}</div>;
}

function DonationPage() {
  const [amount, setAmount] = useState("100");
  const [custom, setCustom] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <div className="donation-page">
      <h1>Bridges of Care &amp; Wisdom</h1>
      <section className="progress-card">
        <h2>Help Us Care for the Elderly</h2>
        <p>Every contribution helps us provide essential care and support.</p>
        <div className="progress-track"><span /></div>
        <div className="progress-labels"><b>starting amount<br />000</b><b>progress amount<br />000</b><b>goal amount<br />10,00,000</b></div>
      </section>
      <form className="large-form" onSubmit={submit}>
        <fieldset>
          <legend>Personal Details</legend>
          <div className="form-grid three">
            <LabeledInput label="Full Name" required />
            <LabeledInput label="Mobile Number" required />
            <LabeledInput label="Email" required />
          </div>
        </fieldset>
        <fieldset>
          <legend>Address Information</legend>
          <label className="full"><span>Full Address</span><textarea /></label>
          <div className="form-grid three">
            <LabeledInput label="City" />
            <LabeledInput label="District" />
            <LabeledInput label="State" />
            <LabeledInput label="Pin Code" />
          </div>
        </fieldset>
        <fieldset>
          <legend>Donation &amp; ID Details</legend>
          <div className="form-grid two">
            <div>
              <span className="field-label">ID Proof</span>
              <div className="radio-row">
                <label><input type="radio" name="id" /> Aadhar</label>
                <label><input type="radio" name="id" /> PAN</label>
              </div>
            </div>
            <LabeledInput label="ID Number" />
          </div>
          <span className="field-label">Select Amount</span>
          <div className="amounts">
            {["100", "200", "500", "1000", "2000", "5000"].map((value) => (
              <button type="button" className={amount === value && !custom ? "selected" : ""} key={value} onClick={() => { setAmount(value); setCustom(false); }}>
                {value}
              </button>
            ))}
            <button type="button" className={custom ? "selected" : ""} onClick={() => setCustom(true)}>custom amount</button>
          </div>
          {custom && <label className="custom-amount"><span>Custom amount</span><input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>}
          <label className="full"><span>Purpose of Payment</span><textarea /></label>
        </fieldset>
        <Button type="submit">Donate Now</Button>
        {sent && <SuccessNotice>Thank you. Your donation request for ₹{amount || "0"} has been recorded.</SuccessNotice>}
      </form>
    </div>
  );
}

function StoriesPage() {
  return (
    <div className="stories-page textured-page">
      <h1>Stories of Hope</h1>
      <div className="story-list">
        {[0, 1, 2].map((item) => (
          <article className={item % 2 ? "reverse" : ""} key={item}>
            <h2>Title</h2>
            <div className="story-copy">Detailed story</div>
            <div className="story-photo">MAIN PHOTO</div>
          </article>
        ))}
      </div>
    </div>
  );
}

function EventCard() {
  return (
    <article className="event-card">
      <h2>Event Name</h2>
      <div className="event-description">
        <small>short description</small>
        <p>Date: <span /></p>
        <p>Time: <span /></p>
        <p>Location: <span /></p>
        <p>Organizers Name:</p>
        <div className="organizer-box" />
      </div>
      <div className="event-number">Event No: <span /></div>
      <div className="event-image">image</div>
    </article>
  );
}

function EventsPage() {
  const [history, setHistory] = useState(false);
  return (
    <div className="events-page textured-page">
      <h1>Upcoming Events</h1>
      <EventCard />
      <EventCard />
      <Button onClick={() => setHistory(!history)}>View Event History</Button>
      {history && (
        <div className="calendar-card">
          <div className="calendar-head">‹ <b>Sep &nbsp;&nbsp; 2025</b> ›</div>
          <div className="calendar-grid">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa", ...Array.from({ length: 30 }, (_, i) => String(i + 1))].map((day, i) => (
              <span className={day === "9" || day === "13" ? "selected" : ""} key={`${day}-${i}`}>{day}</span>
            ))}
          </div>
        </div>
      )}
      <section className="event-total">
        <h2>&quot;Total Events Successfully Conducted&quot;</h2>
        <div>last<br />Event<br />number</div>
      </section>
    </div>
  );
}

function VolunteerPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <div className="volunteer-page textured-page">
      <h1>Become a Lifesaver</h1>
      <p className="volunteer-subtitle">Volunteer With Us</p>
      <button className="photo-upload" type="button" onClick={() => fileRef.current?.click()}>
        {photo ? <img src={photo} alt="Uploaded profile" /> : <span>Your Photo <b>*</b><i>click to upload</i></span>}
      </button>
      <input
        ref={fileRef}
        hidden
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) setPhoto(URL.createObjectURL(file));
        }}
      />
      <form className="large-form volunteer-form" onSubmit={submit}>
        <div className="form-grid three">
          <LabeledInput label="Full Name" required />
          <LabeledInput label="Mobile Number" required />
          <LabeledInput label="Email" required />
          <LabeledInput label="Father's Name" required />
          <LabeledInput label="Mother's Name" required />
          <LabeledInput label="Age" required />
        </div>
        <div className="choice-grid">
          <div><span>Gender *</span><div className="radio-row"><label><input type="radio" name="gender" />Male</label><label><input type="radio" name="gender" />Female</label><label><input type="radio" name="gender" />Transgender</label></div></div>
          <div><span>Marital Status *</span><div className="radio-row"><label><input type="radio" name="marital" />Married</label><label><input type="radio" name="marital" />Unmarried</label><label><input type="radio" name="marital" />Others</label></div></div>
          <div><span>Willing for Field Work *</span><div className="radio-row"><label><input type="radio" name="field" />Yes</label><label><input type="radio" name="field" />No</label></div></div>
        </div>
        <div className="form-grid three">
          <LabeledInput label="Qualification" required />
          <LabeledInput label="Occupation" required />
          <LabeledInput label="Blood Group" required />
        </div>
        <label className="full"><span>Write a Full Address *</span><textarea required /></label>
        <Button type="submit">Send Enquire</Button>
        {sent && <SuccessNotice>Thank you for volunteering. We will contact you shortly.</SuccessNotice>}
      </form>
    </div>
  );
}

function GalleryPage() {
  return (
    <div className="gallery-page textured-page">
      <h1>Gallery</h1>
      <div className="gallery-space" aria-label="Gallery awaiting images" />
    </div>
  );
}

const contactShader = {
  setup: contactShaderSetup,
  render: contactShaderRender,
  manifest: contactShaderManifest,
  params: {
    p02: { x: 0, y: 67, color: { r: 0.4, g: 0.5, b: 0.7, a: 1 } },
    p01: { x: 0, y: 33, color: { r: 0.7, g: 0.3, b: 0.6, a: 1 } },
    p21: { x: 67, y: 33, color: { r: 0.9, g: 0.7, b: 0.45, a: 1 } },
    p30: { x: 100, y: 0, color: { r: 1, g: 0.82, b: 0.4, a: 1 } },
    p20: { x: 67, y: 0, color: { r: 1, g: 0.82, b: 0.42, a: 1 } },
    p03: { x: 0, y: 100, color: { r: 0.02, g: 0.84, b: 0.63, a: 1 } },
    tessellation: 131,
    p33: { x: 100, y: 100, color: { r: 0.07, g: 0.54, b: 0.7, a: 1 } },
    p00: { x: 0, y: 0, color: { r: 1, g: 0.42, b: 0.42, a: 1 } },
    p23: { x: 67, y: 100, color: { r: 0.1, g: 0.6, b: 0.7, a: 1 } },
    p12: { x: 33, y: 67, color: { r: 0.35, g: 0.65, b: 0.65, a: 1 } },
    p22: { x: 67, y: 67, color: { r: 0.2, g: 0.65, b: 0.55, a: 1 } },
    p32: { x: 100, y: 67, color: { r: 0.1, g: 0.55, b: 0.7, a: 1 } },
    p13: { x: 33, y: 100, color: { r: 0.1, g: 0.7, b: 0.65, a: 1 } },
    p10: { x: 33, y: 0, color: { r: 1, g: 0.64, b: 0.42, a: 1 } },
    p11: { x: 33, y: 33, color: { r: 0.8, g: 0.55, b: 0.5, a: 1 } },
    p31: { x: 100, y: 33, color: { r: 0.5, g: 0.7, b: 0.35, a: 1 } },
  },
};

function ContactPage() {
  const [serviceOpen, setServiceOpen] = useState(false);
  const [service, setService] = useState("Choose Services");
  const [sent, setSent] = useState(false);
  return (
    <div className="contact-page">
      <ShaderFill className="contact-shader" shader={contactShader} />
      <div className="contact-content">
        <h1>Contact us</h1>
        <div className="contact-cards">
          <a href="tel:919500415161"><img src={`${A}/c3854.svg`} alt="" /><b>Call Us</b><span>+91 95004 15161<br />+91 95667 62555</span></a>
          <a href="https://maps.app.goo.gl/fH6MMLbw5VNPEHzE9" target="_blank" rel="noreferrer"><img src={`${A}/8bfe6.svg`} alt="" /><b>Address</b><span>No,10,Sri Nagar,<br />VOC Bypass road, Karaikal<br />609602</span></a>
          <a href="mailto:annaifoundationkarai@gmail.com"><img src={`${A}/bd6ce.svg`} alt="" /><b>Mail Us</b><span>annaifoundationkarai@gmail.com</span></a>
        </div>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <h2>Healing Hands</h2>
          <div className="form-grid three">
            <LabeledInput label="Full Name" required />
            <LabeledInput label="Mobile Number" required />
            <label className="service-select"><span>Choose Services</span><button type="button" onClick={() => setServiceOpen(!serviceOpen)}>{service}</button>
              {serviceOpen && <div className="service-menu">{["Ambulance", "Health Care", "Elder Care", "Volunteer"].map((item) => <button type="button" key={item} onClick={() => { setService(item); setServiceOpen(false); }}>{item}</button>)}</div>}
            </label>
          </div>
          <label className="full"><span>Write a Message *</span><textarea required /></label>
          <Button type="submit">Send Enquire</Button>
          {sent && <SuccessNotice>Your enquiry has been prepared. We will be in touch shortly.</SuccessNotice>}
        </form>
        <a className="map-link" href="https://maps.app.goo.gl/fH6MMLbw5VNPEHzE9" target="_blank" rel="noreferrer">
          <img src={`${A}/d6825.png`} alt="Map showing Annai Foundation location" />
        </a>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <img src={`${A}/147bf.png`} alt="" />
      <h1>அன்னை</h1>
      <p>FOUNDATION</p>
      <small>Reg. No. 12612/23</small>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<Page>("home");
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <LoadingScreen />;

  let content: React.ReactNode;
  switch (page) {
    case "programs": content = <ProgramsPage />; break;
    case "events": content = <EventsPage />; break;
    case "donate": content = <DonationPage />; break;
    case "stories": content = <StoriesPage />; break;
    case "volunteer": content = <VolunteerPage />; break;
    case "gallery": content = <GalleryPage />; break;
    case "contact": content = <ContactPage />; break;
    default: content = <HomePage navigate={navigate} />;
  }

  return (
    <div className="app-shell">
      <Header />
      <SideNav active={page} open={navOpen} onNavigate={navigate} onToggle={() => setNavOpen(!navOpen)} />
      <main className={`page-main page-${page}`}>
        {content}
        <Footer />
      </main>
    </div>
  );
}
