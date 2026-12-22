import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, Compass, X, Search, Plus, Mail, MapPin, Building2,
  Home, Layers, ShieldCheck, Ruler, Send, ZoomIn, ZoomOut, RotateCcw
} from "lucide-react";

type Category = {
  id: string;
  number: string;
  title: string;
  division: "Architectural systems" | "Glass solutions" | "Interiors" | "Commercial";
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  use: string;
  consider: string;
  options: string[];
  featured?: boolean;
};

const categories: Category[] = [
  {
    id: "windows", number: "01", title: "Aluminium window systems",
    division: "Architectural systems",
    short: "Frame the view. Control light, airflow and the way each room opens.",
    description: "Explore opening styles for homes, apartments and commercial buildings—from everyday sliding windows to slim-profile and specialised glazed configurations.",
    image: "https://homedoorsllc.com/cdn/shop/files/IMG_6025.jpg?v=1775755306",
    imageAlt: "Black aluminium casement window installed in a modern exterior wall",
    use: "Bedrooms, living rooms, kitchens, offices, high-rise apartments and feature elevations.",
    consider: "Opening direction, dimensions, wind exposure, drainage, mesh provision, glass build-up, sealing and hardware.",
    options: [
      "Sliding windows", "Casement / openable windows", "Fixed glass windows", "Tilt & turn windows",
      "Slide & fold windows", "Top-hung windows", "Bottom-hung windows", "Combination windows",
      "Slim-profile windows", "Corner glass windows", "Acoustic / sound-control windows",
      "Thermal-break aluminium windows", "Double-glazed units (DGU)", "Triple-glazed units"
    ],
    featured: true
  },
  {
    id: "balconies", number: "02", title: "Balcony & railing systems",
    division: "Glass solutions",
    short: "Make balconies feel open, safe and visually connected to the outdoors.",
    description: "Balustrade and balcony glazing choices for terraces, apartment balconies, stair edges and outdoor living areas.",
    image: "https://lumon.com/wp-content/uploads/2025/04/Lazurowa-010-1-web-1024x766.avif",
    imageAlt: "Clear glass balustrade installed along a contemporary terrace",
    use: "Balconies, terraces, staircases, decks, galleries and outdoor hospitality spaces.",
    consider: "Applicable safety requirements, fixing method, edge protection, glass specification, drainage and maintenance access.",
    options: [
      "Frameless glass railings", "Aluminium glass railings", "Stainless-steel glass railings",
      "Toughened glass railings", "Laminated glass railings", "French balcony systems",
      "Glass balcony enclosures", "Sliding balcony glazing", "Balcony sliding doors",
      "Folding balcony systems", "Glass canopy systems"
    ]
  },
  {
    id: "partitions", number: "03", title: "Glass & aluminium partitions",
    division: "Glass solutions",
    short: "Create private zones without closing off light or sightlines.",
    description: "Interior glazed dividers and framed partition systems for workplaces, meeting rooms, retail spaces and modern homes.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Full-height black aluminium and glass partition enclosing an office meeting room",
    use: "Office cabins, conference rooms, reception areas, studios, retail and residential interiors.",
    consider: "Privacy level, sound-control target, frame style, door operation, glass type and floor-to-ceiling conditions.",
    options: [
      "Frameless glass partitions", "Aluminium-frame partitions", "Full-height glass partitions",
      "Double-glazed partitions", "Acoustic glass partitions", "Frosted glass partitions",
      "Fluted glass partitions", "Decorative glass partitions", "Office cabin partitions",
      "Movable / operable partitions", "Sliding glass partitions", "Folding partitions",
      "Conference-room partitions"
    ],
    featured: true
  },
  {
    id: "doors", number: "04", title: "Aluminium & glass door systems",
    division: "Architectural systems",
    short: "Choose the right movement for entrances, balconies and wide openings.",
    description: "Door systems in sliding, hinged, folding and pivot formats for residential and commercial applications.",
    image: "https://images.thdstatic.com/productImages/adca4b10-e06b-4f6a-b950-9b9337797c92/svn/matte-black-atvio-patio-doors-bfo9680i3r1-64_600.jpg",
    imageAlt: "Black framed aluminium folding patio doors opening onto a terrace",
    use: "Main entrances, patios, balconies, garden openings, offices, shops and internal divisions.",
    consider: "Clear opening, panel weight, threshold, locking, access control, stacking space and traffic frequency.",
    options: [
      "Sliding doors", "Slim sliding doors", "Lift & slide doors", "Slide & fold doors",
      "Casement doors", "French doors", "Pivot doors", "Automatic sliding doors",
      "Frameless glass doors", "Office glass doors", "Aluminium-panel doors",
      "Heavy-duty entrance doors", "Balcony doors", "Multi-track sliding doors"
    ],
    featured: true
  },
  {
    id: "office", number: "05", title: "Office layout & commercial spaces",
    division: "Commercial",
    short: "Plan cabins, collaborative areas and reception spaces as one system.",
    description: "A coordinated range of glazed enclosures, work zones, doors and storage for professional work environments.",
    image: "https://www.bkare-mimarlik.com/assets/project-office.jpg",
    imageAlt: "Contemporary office meeting room surrounded by black framed glass partitions",
    use: "Corporate offices, clinics, studios, co-working spaces, retail and hospitality.",
    consider: "Team size, privacy, acoustics, circulation, IT and electrical services, storage and future reconfiguration.",
    options: [
      "Executive cabins", "Glass office cabins", "Workstation partitions", "Open office layouts",
      "Conference rooms", "Meeting-room glass partitions", "Reception areas",
      "Aluminium & glass office doors", "Office storage units", "Custom office furniture",
      "Acoustic office systems", "Collaborative workspaces"
    ],
    featured: true
  },
  {
    id: "kitchens", number: "06", title: "Modular kitchen solutions",
    division: "Interiors",
    short: "Plan layouts, finishes and storage around the way the kitchen is used.",
    description: "Modular kitchen planning from compact straight layouts to larger island kitchens, with finish and storage choices to discuss.",
    image: "https://static.wixstatic.com/media/fa9b34_181d06150b944aa6835fc87f98e7fc72~mv2.webp/v1/fill/w_1200%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/fa9b34_181d06150b944aa6835fc87f98e7fc72~mv2.webp",
    imageAlt: "Modern modular kitchen with central island, dark cabinetry, light wood and marble surfaces",
    use: "Apartments, villas, builder floors and hospitality kitchens.",
    consider: "Work triangle, plumbing and electrical points, appliance sizes, ventilation, storage needs, finish durability and site measurements.",
    options: [
      "L-shaped kitchens", "U-shaped kitchens", "Straight kitchens", "Parallel kitchens",
      "Island kitchens", "Peninsula kitchens", "Open kitchens", "Handleless kitchens",
      "Acrylic-finish kitchens", "PU-finish kitchens", "Laminate-finish kitchens",
      "Veneer-finish kitchens", "Membrane-finish kitchens", "Glass-shutter kitchens",
      "Aluminium-profile kitchens", "Modular kitchen accessories", "Kitchen pantry units",
      "Tall units", "Pull-out storage", "Corner storage solutions"
    ],
    featured: true
  },
  {
    id: "furniture", number: "07", title: "Modular furniture & storage",
    division: "Interiors",
    short: "Bring wardrobes, display, work and everyday storage into a coherent design.",
    description: "Made-to-measure storage and furniture concepts that can be coordinated with the room palette, layout and functional requirements.",
    image: "https://images.yybcdn.com/sites/98500/98947/1778889676914063314601996288.jpg",
    imageAlt: "Walk-in wardrobe with fitted shelving, drawers, hanging rails and a central island",
    use: "Bedrooms, dressing rooms, living rooms, studies, offices and utility areas.",
    consider: "Room dimensions, storage habits, door swing or sliding clearance, ventilation, material finish and hardware.",
    options: [
      "Modular wardrobes", "Sliding-door wardrobes", "Walk-in wardrobes", "TV units",
      "Display units", "Crockery units", "Bar units", "Study tables", "Bookshelves",
      "Shoe racks", "Vanity units", "Dressing units", "Storage cabinets",
      "Custom wall units", "Bedroom furniture", "Living-room furniture", "Office furniture"
    ],
    featured: true
  },
  {
    id: "interior-doors", number: "08", title: "Interior & architectural doors",
    division: "Interiors",
    short: "Choose a door style that belongs to the architecture and interior palette.",
    description: "A curated range of interior door formats, finishes and concealed-frame possibilities for residential and commercial interiors.",
    image: "https://construct.md/public/products/bdc91a5b6e64615305d5f2fc29c69e91.png",
    imageAlt: "Minimal oak veneer flush interior door with concealed frame in a contemporary interior",
    use: "Bedrooms, bathrooms, passages, offices, hotels and feature entrances.",
    consider: "Door size, swing, frame detail, moisture exposure, privacy, fire or acoustic requirements and finish sample.",
    options: [
      "Main entrance doors", "Flush doors", "Laminated doors", "Veneer doors", "PU-finish doors",
      "Membrane doors", "WPC doors", "Glass doors", "Aluminium-frame doors", "Hidden-frame doors",
      "Sliding pocket doors", "Folding doors", "Fire-rated doors", "Acoustic doors", "Designer doors"
    ]
  },
  {
    id: "facades", number: "09", title: "Architectural glass & façades",
    division: "Architectural systems",
    short: "Give commercial elevations a consistent language of aluminium and glass.",
    description: "Glazed façade and external architectural elements for building envelopes, entrances, retail frontages and daylighting.",
    image: "https://hennovatepvtltd.com/og-image.jpg",
    imageAlt: "Modern commercial building with a blue glass and aluminium curtain wall facade",
    use: "Commercial buildings, offices, institutions, showrooms and public-facing architecture.",
    consider: "Structural design, wind loads, movement, thermal performance, fire strategy, drainage, access and local compliance.",
    options: [
      "Structural glazing", "Curtain-wall systems", "Spider glazing", "Aluminium composite panel (ACP) cladding",
      "Glass façades", "Shopfront glazing", "Commercial building glazing", "Skylights",
      "Glass canopies", "Glass louvres", "Decorative glass", "Toughened glass",
      "Laminated glass", "Frosted glass", "Tinted glass", "Reflective glass"
    ]
  },
  {
    id: "special-glass", number: "10", title: "Special glass & exterior solutions",
    division: "Glass solutions",
    short: "Complete the detail with custom glass, shower, mirror and outdoor features.",
    description: "Specialised glass applications and outdoor elements that complement the main window, door and interior packages.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Frameless glass shower enclosure with clear panels and chrome hardware in a modern bathroom",
    use: "Bathrooms, staircases, terraces, outdoor living spaces, furniture and bespoke interiors.",
    consider: "Glass safety, support and fixing details, edge treatment, water exposure, cleaning and installation access.",
    options: [
      "Staircase glass railings", "Shower glass enclosures", "Bathroom glass partitions",
      "Glass shower doors", "Mirror work", "Decorative mirrors", "Glass shelves",
      "Glass tabletops", "Aluminium louvres", "Pergolas", "Glass enclosures",
      "Custom glass installations"
    ]
  }
];

const gallery = [
  { id: "A01", category: "Windows", name: "Casement window", image: categories[0].image, caption: "Hinged aluminium sash for controlled ventilation." },
  { id: "A02", category: "Balconies", name: "Terrace glass railing", image: categories[1].image, caption: "Clear balustrade reference for an elevated terrace." },
  { id: "A03", category: "Partitions", name: "Framed glass meeting room", image: categories[2].image, caption: "Full-height glazed office partition." },
  { id: "A04", category: "Doors", name: "Folding patio door", image: categories[3].image, caption: "Multi-panel folding door opening to an outdoor space." },
  { id: "A05", category: "Office", name: "Glass-walled meeting space", image: categories[4].image, caption: "Glazed office enclosure for collaborative work." },
  { id: "A06", category: "Kitchens", name: "Island kitchen", image: categories[5].image, caption: "Contemporary kitchen layout with island and integrated storage." },
  { id: "A07", category: "Furniture", name: "Walk-in wardrobe", image: categories[6].image, caption: "Fitted storage with hanging, shelving and drawers." },
  { id: "A08", category: "Interior doors", name: "Flush veneer door", image: categories[7].image, caption: "Concealed-frame interior door with natural wood finish." },
  { id: "A09", category: "Façades", name: "Glass curtain wall", image: categories[8].image, caption: "Glazed commercial elevation with aluminium framing." },
  { id: "A10", category: "Glass", name: "Frameless shower enclosure", image: categories[9].image, caption: "Clear glass bathroom enclosure with metal hardware." }
];

const pillars = [
  { icon: Ruler, title: "Precision engineering", text: "Openings, glass build-ups and hardware are reviewed against the actual dimensions and site conditions before anything is specified." },
  { icon: Layers, title: "A wide range under one roof", text: "Windows, doors, glass, partitions, façades, kitchens and storage can be discussed together rather than across separate suppliers." },
  { icon: Home, title: "Project-specific customisation", text: "Sizes, finishes and configurations are shaped around the brief, subject to the selected system and site." },
  { icon: ShieldCheck, title: "Guided consultation", text: "Share what you know and the team helps you work through options, trade-offs and the details worth confirming." }
];

const workflow = [
  ["Share your brief", "Send the project type, location, drawings or approximate dimensions through the enquiry form."],
  ["Discuss the options", "Review suitable systems, finishes and glass choices against your use, privacy and performance needs."],
  ["Confirm the details", "Align on hardware, fixing, installation scope and site conditions before specification."],
  ["Receive your proposal", "Get a project-specific quotation based on the confirmed requirement."]
];

const filters = ["All solutions", "Architectural systems", "Glass solutions", "Interiors", "Commercial"];

function Brand() {
  const titleId = useId();

  return (
    <a className="brand" href="#home">
      <span className="brand-lockup">
        <svg className="brand-logo" viewBox="0 0 1038 314" role="img" aria-labelledby={titleId}>
          <title id={titleId}>INIZIO Sales and Solutions - home</title>
          <rect className="logo-background" width="1038" height="314" />
          <g className="logo-word">
            <path className="logo-i-stem" d="M46 81 V224" />
            <rect className="logo-i-dot" x="31" y="39" width="29" height="27" />
            <path className="logo-n" d="M134 48 L134 210 L203 159 M134 48 L371 210 L371 48 L301 99" />
            <path className="logo-i" d="M450 40 V224" />
            <path className="logo-z" d="M538 40 H664 L538 224 H664" />
            <path className="logo-i" d="M741 40 V224" />
            <ellipse className="logo-o" cx="908" cy="132" rx="84" ry="92" />
          </g>
          <text className="logo-tagline" x="27" y="291" textLength="984" lengthAdjust="spacing">
            <tspan>PRECISION </tspan><tspan className="tagline-dot">.</tspan>
            <tspan> INNOVATION </tspan><tspan className="tagline-dot">.</tspan>
            <tspan> PERFECTION </tspan><tspan className="tagline-dot">.</tspan>
          </text>
        </svg>
      </span>
    </a>
  );
}

function Photo({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <div className={`photo ${className} ${failed ? "photo-failed" : ""}`}>
      {!failed ? <img src={src} alt={alt} width={1200} height={800} loading={priority ? "eager" : "lazy"} onError={() => setFailed(true)} /> : (
        <div className="photo-fallback" role="img" aria-label={alt}>
          <div className="fallback-frame"><i /><i /><i /></div>
          <span>DESIGN REFERENCE</span>
        </div>
      )}
    </div>
  );
}

// Drop a photo named after the option into public/options/ (e.g. "Flush doors" -> public/options/flush-doors.jpg)
// and it is used automatically; otherwise a crop of the category photo is shown.
const optionSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function OptionThumb({ option, index, seed }: { option: string; index: number; seed: number }) {
  const own = `/options/${optionSlug(option)}.jpg`;
  const [src, setSrc] = useState<string | null>(own);
  useEffect(() => setSrc(own), [own]);
  const hue = (seed * 36 + index * 9) % 360;
  const cols = 1 + (index % 3);
  const rows = 1 + ((index >> 1) % 3);
  const w = 60, h = 44, x0 = 18, y0 = 10;
  const lines: JSX.Element[] = [];
  for (let c = 1; c < cols + 1; c++) lines.push(<line key={"v" + c} x1={x0 + (w * c) / (cols + 1)} y1={y0} x2={x0 + (w * c) / (cols + 1)} y2={y0 + h} />);
  for (let r = 1; r < rows; r++) lines.push(<line key={"h" + r} x1={x0} y1={y0 + (h * r) / rows} x2={x0 + w} y2={y0 + (h * r) / rows} />);
  return (
    <i className="option-thumb" style={src ? { backgroundImage: `url("${src}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} aria-hidden="true">
      {src ? <img src={src} alt="" hidden onError={() => setSrc(null)} /> : (
        <svg viewBox="0 0 96 66" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id={`og${seed}-${index}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={`hsl(${hue} 28% 30%)`} /><stop offset="1" stopColor={`hsl(${(hue + 40) % 360} 22% 14%)`} /></linearGradient></defs>
          <rect width="96" height="66" fill={`url(#og${seed}-${index})`} />
          <rect x={x0} y={y0} width={w} height={h} fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.75)" strokeWidth="1.5" />
          <g stroke="rgba(255,255,255,.5)" strokeWidth="1">{lines}</g>
          <path d={`M${x0} ${y0 + h} L${x0 + w} ${y0}`} stroke="rgba(255,255,255,.18)" strokeWidth="6" />
        </svg>
      )}
      <b>{String(index + 1).padStart(2, "0")}</b>
    </i>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidePanelOpen, setSidePanelOpen] = useState(false);
  const [division, setDivision] = useState("All solutions");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("windows");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [detailOpen, setDetailOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formCategory, setFormCategory] = useState("Not sure — guide me");

  const selectedCategory = categories.find(item => item.id === selectedId) ?? categories[0];

  const visibleCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    return categories.filter(item => {
      const divisionMatch = division === "All solutions" || item.division === division;
      const searchMatch = !term || `${item.title} ${item.short} ${item.options.join(" ")}`.toLowerCase().includes(term);
      return divisionMatch && searchMatch;
    });
  }, [division, query]);

  const visibleGallery = useMemo(() =>
    gallery.filter(item => galleryFilter === "All" || item.category === galleryFilter),
    [galleryFilter]
  );

  const openLightbox = (index: number) => {
    setLightboxZoom(1);
    setZoomOrigin("50% 50%");
    setLightbox(index);
  };

  const openCategoryPreview = (item: Category) => {
    const photoIndex = gallery.findIndex(entry => entry.image === item.image);
    if (photoIndex !== -1) openLightbox(photoIndex);
  };

  const moveLightbox = (direction: number) => {
    setLightbox((current) => {
      if (current === null) return current;
      return (current + direction + gallery.length) % gallery.length;
    });
    setLightboxZoom(1);
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("motion-ready");
    const targets = document.querySelectorAll(
      ".intro-main, .section-head, .category-card, .gallery-card, .selection-grid article, .about-band-inner, .about-decoration, .faq-list article, .enquiry-copy, .enquiry-form"
    );
    targets.forEach(element => element.classList.add("reveal-on-scroll"));

    const timers: number[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        observer.unobserve(element);
        timers.push(window.setTimeout(() => element.classList.add("revealed"), (index % 4) * 70));
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    targets.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); timers.forEach(id => window.clearTimeout(id)); };
  }, [division, query, galleryFilter]);

  useEffect(() => {
    if (lightbox === null) return;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.querySelector<HTMLElement>(".lightbox-close")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
      if (event.key === "Tab") {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>(".lightbox button:not(:disabled)"));
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox === null]);

  useEffect(() => {
    if (!detailOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = document.activeElement as HTMLElement | null;
    document.querySelector<HTMLElement>(".category-modal-close")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDetailOpen(false);
      if (event.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>(".category-modal button, .category-modal a[href]");
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus?.();
    };
  }, [detailOpen]);

  useEffect(() => {
    if (!menuOpen && !sidePanelOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); setSidePanelOpen(false); }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!target.closest(".side-panel")) setSidePanelOpen(false);
      if (!target.closest(".header")) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, sidePanelOpen]);

  const setEnquiryCategory = (category: string) => {
    setFormCategory(category);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("enquiry")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
  };

  const openCategoryDetails = (item: Category) => {
    setSelectedId(item.id);
    setDetailOpen(true);
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  };

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormSent(false);
    setFormError("");

    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      setFormError("Enquiry submissions work on the live site only. Please try again after deployment.");
      return;
    }

    const formData = new FormData(form);
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, String(value)));

    setSubmitting(true);
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      });
      if (!response.ok) throw new Error(`Netlify Forms returned ${response.status}`);
      setFormSent(true);
      form.reset();
      setFormCategory("Not sure — guide me");
    } catch (error) {
      console.error("Unable to submit project enquiry", error);
      setFormError("Your enquiry could not be submitted. Please try again or email projects@inizio.in.");
    } finally {
      setSubmitting(false);
    }
  }

  const faqItems = [
    ["Can I enquire about more than one product category?", "Yes. Mention the categories in your enquiry and share a brief or drawings. The project team can review the combined requirement."],
    ["Are all listed configurations standard products?", "This website is a product and solution catalogue. Final availability, system series, finish, glass build-up and customisation are confirmed after reviewing the project."],
    ["Can I request a custom size or finish?", "Share the opening dimensions, drawings, preferred finish and project location. Feasibility depends on the selected system and site conditions."],
    ["What should I share to receive a useful quotation?", "Please include the project city, application, approximate quantities or dimensions, preferred system and any plans or reference photographs you can share."],
    ["Do the photos show INIZIO completed projects?", "No. The photos are third-party visual references to help explain product types and design directions. They are not represented as INIZIO installations."]
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="header" id="home">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav id="primary-nav" aria-label="Primary" className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Design gallery</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="#enquiry" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <aside className={sidePanelOpen ? "side-panel side-panel-open" : "side-panel"} aria-label="Quick page navigation">
        <button
          className="side-panel-toggle"
          type="button"
          onClick={() => setSidePanelOpen(!sidePanelOpen)}
          aria-label={sidePanelOpen ? "Close quick navigation" : "Open quick navigation"}
          aria-expanded={sidePanelOpen}
          aria-controls="quick-nav"
        >
          {sidePanelOpen ? <X size={22} /> : <Compass size={26} strokeWidth={1.6} />}
        </button>
        <div className="side-panel-content" id="quick-nav" aria-hidden={!sidePanelOpen} {...(sidePanelOpen ? {} : ({ inert: "" } as object))}>
          <span className="side-panel-label">QUICK NAVIGATION</span>
          <nav aria-label="Quick navigation links">
            <a href="#about" onClick={() => setSidePanelOpen(false)}><span>01</span><b>About INIZIO</b><ArrowUpRight size={14} /></a>
            <a href="#solutions" onClick={() => setSidePanelOpen(false)}><span>02</span><b>Solutions</b><ArrowUpRight size={14} /></a>
            <a href="#gallery" onClick={() => setSidePanelOpen(false)}><span>03</span><b>Design gallery</b><ArrowUpRight size={14} /></a>
            <a href="#process" onClick={() => setSidePanelOpen(false)}><span>04</span><b>Our approach</b><ArrowUpRight size={14} /></a>
            <a href="#enquiry" onClick={() => setSidePanelOpen(false)}><span>05</span><b>Project enquiry</b><ArrowUpRight size={14} /></a>
          </nav>
          <a className="side-panel-cta" href="#enquiry" onClick={() => setSidePanelOpen(false)}>Start a project <ArrowRight size={16} /></a>
        </div>
      </aside>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-label="Introduction">
          <Photo src={categories[0].image} alt="Black aluminium casement window set into a modern exterior wall" className="hero-photo" priority />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow light"><span /> ARCHITECTURAL · GLASS · INTERIORS</p>
            <h1>Spaces shaped<br />by <em>better systems.</em></h1>
            <p className="hero-text">Aluminium windows and doors, glass solutions, office environments and modular interiors, brought together under one considered brief.</p>
            <div className="hero-actions">
              <a href="#solutions" className="btn btn-primary">Explore solutions <ArrowRight size={16} /></a>
              <a href="#enquiry" className="hero-link">Discuss your project <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="hero-orbit" aria-hidden="true"><i /><i /><i /></div>
        </section>

        <div className="motion-strip" aria-hidden="true">
          <div className="motion-strip-track">
            {["ALUMINIUM WINDOWS", "SLIDING & FOLDING DOORS", "GLASS RAILINGS", "OFFICE PARTITIONS", "MODULAR KITCHENS", "CUSTOM FURNITURE", "ARCHITECTURAL GLAZING", "ALUMINIUM WINDOWS", "SLIDING & FOLDING DOORS", "GLASS RAILINGS", "OFFICE PARTITIONS", "MODULAR KITCHENS", "CUSTOM FURNITURE", "ARCHITECTURAL GLAZING"].map((item, index) =>
              <span key={`${item}-${index}`}><i />{item}</span>
            )}
          </div>
        </div>

        <section className="intro section" id="about">
          <div className="section-tag">01 / THE COMPANY</div>
          <div className="intro-main">
            <p className="eyebrow"><span /> ONE PARTNER FOR CONNECTED SPACES</p>
            <h2>From the building envelope<br />to the <em>inside of every room.</em></h2>
            <div className="intro-foot">
              <p>INIZIO Sales &amp; Solutions brings architectural aluminium, glass applications and modular interior options into one considered product conversation. Browse by category, understand the possibilities and share your requirement for a project-specific discussion.</p>
              <div className="intro-stat"><strong>10</strong><span>solution<br />categories</span></div>
            </div>
          </div>
        </section>

        <section className="pillars section" id="why-inizio" aria-labelledby="pillars-title">
          <div className="pillars-head">
            <p className="eyebrow"><span /> 02 / WHY INIZIO</p>
            <h2 id="pillars-title">Built around <em>how good spaces are made.</em></h2>
          </div>
          <ul className="pillars-grid">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <li className="pillar" key={title}>
                <span className="pillar-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <Icon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="solutions section" id="solutions">
          <div className="section-head">
            <div><p className="eyebrow"><span /> 03 / THE PRODUCT RANGE</p><h2>Explore the <em>solutions.</em></h2></div>
            <p>Start with the space you are planning. Open any category to browse its product options, typical applications and key selection points.</p>
          </div>

          <div className="catalogue-tools">
            <div className="filters" role="group" aria-label="Filter solution categories">
              {filters.map(item => <button key={item} type="button" aria-pressed={division === item} className={division === item ? "filter active" : "filter"} onClick={() => setDivision(item)}>{item}</button>)}
            </div>
            <div className="search-box" role="search">
              <Search size={16} />
              <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search windows, wardrobes, glass..." aria-label="Search product options" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}
            </div>
          </div>

          <div className="category-grid">
            {visibleCategories.map(item => (
              <article className={`category-card ${selectedId === item.id ? "chosen" : ""}`} key={item.id}>
                <div className="category-image">
                  <button className="category-photo-trigger" type="button" onClick={() => openCategoryPreview(item)} aria-label={`Open full-size photo of ${item.title}`}>
                    <Photo src={item.image} alt={item.imageAlt} />
                  </button>
                  <span className="category-number">{item.number} / INIZIO RANGE</span>
                  <span className="category-open" aria-hidden="true"><Plus size={19} /></span>
                </div>
                <div className="category-meta"><span>{item.division.toUpperCase()}</span><span>{item.options.length} OPTIONS</span></div>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <button className="text-action" type="button" onClick={() => openCategoryDetails(item)} aria-label={`View product options for ${item.title}`}>View product options <ArrowUpRight size={15} /></button>
              </article>
            ))}
          </div>
          {visibleCategories.length === 0 && <div className="empty-state">No matching options. Try another keyword or choose “All solutions”.</div>}

          {detailOpen && (
            <div className="category-modal" role="dialog" aria-modal="true" aria-labelledby="category-detail-title" onClick={() => setDetailOpen(false)}>
              <button className="category-modal-close" type="button" onClick={() => setDetailOpen(false)} aria-label="Close product details"><X size={20} /></button>
              <div className="category-detail" onClick={event => event.stopPropagation()}>
                <div className="detail-top">
                  <div>
                    <p className="eyebrow"><span /> CATEGORY {selectedCategory.number} / {selectedCategory.division.toUpperCase()}</p>
                    <h3 id="category-detail-title">{selectedCategory.title}</h3>
                    <p>{selectedCategory.description}</p>
                  </div>
                  <button className="detail-quote" type="button" onClick={() => { setDetailOpen(false); setEnquiryCategory(selectedCategory.title); }}>Enquire about this category <ArrowUpRight size={15} /></button>
                </div>
                <div className="detail-columns">
                  <div className="detail-options">
                    <span className="mini-label">PRODUCT OPTIONS</span>
                    <div className="option-list">{selectedCategory.options.map((option, i) => (
                      <button type="button" className="option-card" key={option} style={{ animationDelay: `${i * 45}ms` }} onClick={() => { setDetailOpen(false); setEnquiryCategory(selectedCategory.title); }} aria-label={`Enquire about ${option}`}>
                        <OptionThumb option={option} index={i} seed={categories.indexOf(selectedCategory)} />
                        <span>{option}</span>
                        <ArrowUpRight size={16} />
                      </button>
                    ))}</div>
                  </div>
                  <div className="detail-notes">
                    <div><span className="mini-label">TYPICAL APPLICATIONS</span><p>{selectedCategory.use}</p></div>
                    <div><span className="mini-label">WHAT TO DISCUSS</span><p>{selectedCategory.consider}</p></div>
                    <p className="availability-note">Final product availability, system series and technical specification are confirmed against the project brief.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="gallery section" id="gallery">
          <div className="section-head">
            <div><p className="eyebrow"><span /> 04 / VISUAL DESIGN LIBRARY</p><h2>See the idea.<br /><em>Understand the application.</em></h2></div>
            <p>Real-world reference photographs help you visualise the product in context. Select a category to narrow the gallery.</p>
          </div>
          <div className="gallery-filters">
            {["All", "Windows", "Balconies", "Partitions", "Doors", "Office", "Kitchens", "Furniture", "Interior doors", "Façades", "Glass"].map(item =>
              <button key={item} type="button" aria-pressed={galleryFilter === item} className={galleryFilter === item ? "active" : ""} onClick={() => setGalleryFilter(item)}>{item}</button>
            )}
          </div>
          <div className="gallery-grid">
            {visibleGallery.map((item) => (
              <button className="gallery-card" type="button" aria-label={`Open ${item.name} preview`} key={item.id} onClick={() => openLightbox(gallery.findIndex(entry => entry.id === item.id))}>
                <Photo src={item.image} alt={item.name} />
                <span className="gallery-card-info"><small>{item.category.toUpperCase()} / {item.id}</small><b>{item.name}</b></span>
                <span className="gallery-plus"><ArrowUpRight size={17} /></span>
              </button>
            ))}
          </div>
          <p className="photo-note">Photography is illustrative product and design reference, not a representation of completed INIZIO projects.</p>
        </section>

        <section className="selection section" id="process">
          <div className="section-head">
            <div><p className="eyebrow"><span /> 05 / A CLEARER WAY TO SELECT</p><h2>Good choices begin<br />with <em>the right questions.</em></h2></div>
            <p>Use this simple checklist before you request a consultation or quotation.</p>
          </div>
          <div className="selection-grid">
            <article><span>01</span><Ruler size={23} /><h3>Measure the space</h3><p>Share the opening size, room dimensions, drawings or approximate quantities.</p></article>
            <article><span>02</span><Home size={23} /><h3>Explain the use</h3><p>Tell us whether it is for a home, balcony, workplace, retail space or commercial building.</p></article>
            <article><span>03</span><Layers size={23} /><h3>Choose the look</h3><p>Discuss frame style, glass type, privacy, colour, finish and interior material preferences.</p></article>
            <article><span>04</span><ShieldCheck size={23} /><h3>Review the details</h3><p>Confirm hardware, safety, fixing, installation scope, maintenance and project conditions.</p></article>
          </div>
        </section>

        <section className="workflow section" id="how-we-work" aria-labelledby="workflow-title">
          <div className="workflow-head">
            <p className="eyebrow"><span /> 06 / HOW WE WORK</p>
            <h2 id="workflow-title">From first brief to <em>a confirmed specification.</em></h2>
          </div>
          <ol className="workflow-steps">
            {workflow.map(([title, text], index) => (
              <li className="workflow-step" key={title}>
                <span className="workflow-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-band">
          <div className="about-band-inner">
            <p className="eyebrow light"><span /> INIZIO SALES &amp; SOLUTIONS</p>
            <h2>One brief. Multiple<br /><em>connected possibilities.</em></h2>
            <p>For homeowners, architects, builders, interior designers and businesses planning better spaces across India.</p>
            <a className="btn btn-light" href="#enquiry">Start a project enquiry <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-decoration"><div className="outline-frame"><i /><i /><i /></div></div>
        </section>

        <section className="faq section">
          <div><p className="eyebrow"><span /> 07 / CUSTOMER SUPPORT</p><h2>Questions before<br /><em>you begin?</em></h2><p className="faq-intro">A few useful answers to help you prepare for a project conversation.</p></div>
          <div className="faq-list">
            {faqItems.map(([question, answer], index) => (
              <article key={question} className={faqOpen === index ? "faq-open" : ""}>
                <button
                  type="button"
                  aria-expanded={faqOpen === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
                >
                  {question}{faqOpen === index ? <X size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                </button>
                <p id={`faq-answer-${index}`} hidden={faqOpen !== index}>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="enquiry section" id="enquiry">
          <div className="enquiry-copy">
            <p className="eyebrow light"><span /> 08 / LET'S DISCUSS YOUR PROJECT</p>
            <h2>Tell us what you have <em>in mind.</em></h2>
            <p>Share a few details. The more we understand about the space, the more useful the first discussion can be.</p>
            <div className="contact-line"><Mail size={17} /><span><b>Email</b><small><a href="mailto:projects@inizio.in">projects@inizio.in</a></small></span></div>
            <div className="contact-line"><MapPin size={17} /><span><b>Service coverage</b><small>Project enquiries across India</small></span></div>
            <div className="contact-line"><Building2 size={17} /><span><b>INIZIO Sales &amp; Solutions Pvt. Ltd.</b><small>Architectural systems · Glass · Modular interiors</small></span></div>
          </div>
          <form
            className="enquiry-form"
            name="project-enquiry"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={submitEnquiry}
          >
            <input type="hidden" name="form-name" value="project-enquiry" />
            <div hidden><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
            <div className="form-head"><span>PROJECT ENQUIRY</span><span>INIZIO / INDIA</span></div>
            <div className="form-grid">
              <label>Your name <span className="req" aria-hidden="true">*</span><input name="name" autoComplete="name" placeholder="Full name" required aria-required="true" /></label>
              <label>Phone number <span className="req" aria-hidden="true">*</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required aria-required="true" /></label>
              <label>Email address <span className="opt">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label>City / State <span className="req" aria-hidden="true">*</span><input name="location" autoComplete="address-level2" placeholder="Project location" required aria-required="true" /></label>
              <label>Project type<select name="projectType"><option>Residential</option><option>Commercial</option><option>Office / workplace</option><option>Hospitality</option><option>Architect / builder</option><option>Other</option></select></label>
              <label>Interested category<select name="category" value={formCategory} onChange={event => setFormCategory(event.target.value)}><option>Not sure — guide me</option>{categories.map(item => <option key={item.id}>{item.title}</option>)}</select></label>
            </div>
            <label className="message-label">Tell us about the requirement <span className="opt">(optional)</span><textarea name="message" rows={4} placeholder="Product type, approximate dimensions, quantity, finish, project stage..." /></label>
            <button className="btn btn-primary submit-btn" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Submit project enquiry"} <Send size={15} aria-hidden="true" /></button>
            {formSent && <p className="form-status" role="status" aria-live="polite">Thank you. Your enquiry has been received and the project team will get back to you shortly.</p>}
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <small className="form-note">We use your details only to respond to this enquiry.</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <Brand />
          <button className="back-to-top" type="button" onClick={scrollToTop}>BACK TO TOP <span aria-hidden="true">↑</span></button>
        </div>
        <div className="footer-cols">
          <div className="footer-col footer-about">
            <p>Architectural aluminium, glass applications and modular interiors, presented as one product conversation for projects across India.</p>
          </div>
          <nav className="footer-col" aria-label="Footer navigation">
            <h2 className="footer-heading">Explore</h2>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#why-inizio">Why INIZIO</a></li>
              <li><a href="#solutions">Solutions</a></li>
              <li><a href="#gallery">Design gallery</a></li>
              <li><a href="#how-we-work">How we work</a></li>
              <li><a href="#enquiry">Project enquiry</a></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Solution categories">
            <h2 className="footer-heading">Solutions</h2>
            <ul>
              {categories.map(item => <li key={item.id}><a href="#solutions" onClick={() => { setQuery(""); setDivision("All solutions"); openCategoryDetails(item); }}>{item.title}</a></li>)}
            </ul>
          </nav>
          <div className="footer-col">
            <h2 className="footer-heading">Contact</h2>
            <ul>
              <li><a href="mailto:projects@inizio.in">projects@inizio.in</a></li>
              <li>Project enquiries across India</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} INIZIO SALES &amp; SOLUTIONS PVT. LTD.</span>
          <span className="footer-disclaimer">Photographs are third-party visual references, not INIZIO installations.</span>
        </div>
      </footer>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" type="button" onClick={() => setLightbox(null)} aria-label="Close image preview"><X /></button>
          <button className="lightbox-prev" type="button" onClick={event => { event.stopPropagation(); moveLightbox(-1); }} aria-label="Previous image">‹</button>
          <div className="lightbox-content" onClick={event => event.stopPropagation()}>
            <div
              className="lightbox-photo-stage"
              onMouseMove={event => {
                if (lightboxZoom === 1) return;
                const box = event.currentTarget.getBoundingClientRect();
                setZoomOrigin(`${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`);
              }}
            >
              <div className="lightbox-photo-zoom" style={{ transform: `scale(${lightboxZoom})`, transformOrigin: zoomOrigin }}>
                <Photo key={gallery[lightbox].id} src={gallery[lightbox].image} alt={gallery[lightbox].name} />
              </div>
            </div>
            <div className="lightbox-info">
              <span>{gallery[lightbox].category.toUpperCase()} / {gallery[lightbox].id}</span>
              <h3 id="lightbox-title">{gallery[lightbox].name}</h3>
              <p>{gallery[lightbox].caption}</p>
              <div className="lightbox-zoom-controls" aria-label="Image zoom controls">
                <button type="button" className="lightbox-zoom-btn" onClick={() => setLightboxZoom(zoom => Math.max(1, Number((zoom - 0.25).toFixed(2))))} disabled={lightboxZoom <= 1} aria-label="Zoom out">
                  <ZoomOut size={17} aria-hidden="true" />
                </button>
                <output className="lightbox-zoom-value" aria-live="polite">{Math.round(lightboxZoom * 100)}%</output>
                <button type="button" className="lightbox-zoom-btn" onClick={() => setLightboxZoom(zoom => Math.min(3, Number((zoom + 0.25).toFixed(2))))} disabled={lightboxZoom >= 3} aria-label="Zoom in">
                  <ZoomIn size={17} aria-hidden="true" />
                </button>
                <button type="button" className="lightbox-zoom-btn" onClick={() => setLightboxZoom(1)} disabled={lightboxZoom === 1} aria-label="Reset zoom">
                  <RotateCcw size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <button className="lightbox-next" type="button" onClick={event => { event.stopPropagation(); moveLightbox(1); }} aria-label="Next image">›</button>
        </div>
      )}
    </>
  );
}

export default App;
