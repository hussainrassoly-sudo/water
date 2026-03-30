"use client";

import React, { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Factory,
  FileText,
  Mail,
  MapPin,
  Menu,
  Paperclip,
  Phone,
  Recycle,
  Scale,
  ShieldCheck,
  Train,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type IconType = React.ComponentType<{ className?: string }>;
type ServicePage = { id: string; title: string; icon: IconType; intro: string; bullets: string[]; image: string };
type SellPage = { id: string; title: string; copy: string };
type InfoCard = { title: string; text: string };

const HERO_BG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=70";
const INDUSTRIAL_BG = "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&w=1200&q=70";
const MAP_EMBED = "https://www.google.com/maps?q=45%20Elgee%20Road%20Bellevue%20WA&output=embed";

const servicePages: ServicePage[] = [
  { id: "bin-service", title: "Skip Bin Service", icon: Truck, intro: "Fast skip bin delivery and scrap collection across Perth and WA for industrial, commercial, demolition, and public customers.", bullets: ["Fast bin delivery and changeovers", "Suitable for mixed ferrous and non-ferrous scrap", "Commercial, industrial, and demolition support", "Metro and regional WA service capability"], image: HERO_BG },
  { id: "demolition", title: "Demolition Scrap", icon: Building2, intro: "Structural scrap, redevelopment scrap, and site clean-up support with practical removal and stronger value recovery pathways.", bullets: ["Steel recovery from demolition projects", "Fast removal and site clearance", "Contractor-focused service", "Heavy and awkward scrap handling"], image: INDUSTRIAL_BG },
  { id: "factory-dismantling", title: "Factory Dismantling", icon: Factory, intro: "Machinery, plant, and structural steel removal for shutdowns, upgrades, and industrial site changes.", bullets: ["Machinery and plant removal", "Shutdown and strip-out support", "Heavy scrap recovery", "Structured and safe process"], image: INDUSTRIAL_BG },
  { id: "weighbridge", title: "Weighbridge Service", icon: Scale, intro: "Accurate weighing and fast processing for trucks, bins, commercial loads, and industrial scrap deliveries.", bullets: ["Truck and trailer access", "Fast entry and exit", "Accurate load measurement", "Commercial and bulk use"], image: INDUSTRIAL_BG },
  { id: "commercial-recycling", title: "Commercial Recycling", icon: Recycle, intro: "Ongoing business scrap solutions for workshops, warehouses, manufacturers, transport depots, and industrial operators.", bullets: ["Regular pickups available", "Bulk handling capability", "Bins supplied when needed", "Long-term service support"], image: INDUSTRIAL_BG },
  { id: "mining", title: "Mining & Regional WA", icon: Train, intro: "WA mining and regional scrap service designed for remote jobs, shutdowns, and heavy steel recovery.", bullets: ["Regional and remote site support", "Heavy steel recycling", "Logistics coordination", "WA-wide project positioning"], image: INDUSTRIAL_BG },
];

const sellToUsPages: SellPage[] = [
  { id: "household-scrap", title: "Household Scrap", copy: "We buy household metal including whitegoods, fencing, gates, tools, metal furniture, and general residential scrap suitable for recycling." },
  { id: "vehicles-machinery", title: "Vehicles & Heavy Equipment", copy: "Cars, trucks, trailers, generators, plant items, machinery, and heavy equipment can be purchased for recovery, dismantling, and recycling." },
  { id: "electronic-recycling", title: "Electronic Recycling", copy: "Cable, motors, switchboards, and metal-rich electrical items can be assessed for suitable electronic recycling pathways." },
  { id: "manufacturing-scrap", title: "Manufacturing Scrap", copy: "Production offcuts, obsolete stock, steel, stainless, aluminium, and recurring factory scrap streams are handled with practical service." },
  { id: "demolition-material", title: "Demolition Material", copy: "Structural steel, beams, plate, pipe, reinforcement, and mixed demolition metals can be directed into efficient recycling streams." },
  { id: "materials-accepted", title: "Materials Accepted", copy: "premium" },
];

const highlights: InfoCard[] = [
  { title: "Industrial & Manufacturing", text: "Factory scrap, shutdown clean-ups, production offcuts, and industrial metal streams handled with stronger structure." },
  { title: "Mining & Regional Projects", text: "Support for regional WA, remote operations, mine-site scrap, and heavy industrial recovery requirements." },
  { title: "Demolition & Site Recovery", text: "Fast response for structural steel, redevelopment scrap, and site-based scrap removal requirements." },
  { title: "Public & Household Drop-Off", text: "A cleaner, more professional yard experience for local customers bringing eligible scrap to the site." },
];

const sectors = ["Mining", "Construction", "Manufacturing", "Transport", "Government", "Public"];
const equipmentCards: InfoCard[] = [
  { title: "Lefort Shear", text: "Heavy-duty shearing capability for dense ferrous scrap and industrial steel processing." },
  { title: "Material Handler", text: "Efficient loading, sorting, and stockpile management for yard productivity." },
  { title: "Baler", text: "Compaction support for selected scrap streams and transport efficiency." },
  { title: "Hook Lift Trucks", text: "Flexible delivery and pickup of bins and containers across customer sites." },
  { title: "Weighbridge", text: "Transparent weighing support for commercial loads and site throughput." },
  { title: "Excavators & Attachments", text: "On-site handling and scrap preparation for large-scale metal movements." },
];
const valuePoints = ["Top Scrap Prices Paid", "Fast Payment", "On-Site Pickup Available", "No Hidden Fees"] as const;
const quickStats = ["20,000 sqm industrial yard positioning", "Servicing Perth & regional WA", "Mining & large-scale project capability", "Fast same-day quote response"] as const;
const safetyPoints = ["Commitment to safe site access, traffic awareness, and operational discipline", "Practical approach to compliant purchasing and responsible material handling", "Focus on clear communication, site coordination, and efficient turnaround", "Environmental benefit through recovery, recycling, and reduced landfill disposal"] as const;
const topBarItems = [{ label: "Phone", value: "0416 929 608", icon: Phone }, { label: "Location", value: "Bellevue, Perth WA", icon: MapPin }, { label: "Service Area", value: "Perth Metro & Regional WA", icon: Truck }] as const;
const contactServiceOptions = ["Skip Bin Service", "Demolition Scrap", "Factory Dismantling", "Weighbridge Service", "Commercial Recycling", "Mining & Regional WA", "General Enquiry"] as const;

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-600">{text}</p> : null}
    </div>
  );
}

function MegaMenu({ title, items, onJump }: { title: string; items: { id: string; title: string }[]; onJump: (id: string) => void }) {
  return (
    <div className="group relative hidden xl:block">
      <button className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">
        {title}
        <ChevronDown className="h-4 w-4" />
      </button>
      <div className="pointer-events-none absolute left-0 top-full z-40 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
          <div className="grid gap-1">
            {items.map((item) => (
              <button key={item.id} onClick={() => onJump(item.id)} className="rounded-xl px-3 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MaterialsAcceptedPanel() {
  return (
    <div className="mt-5 space-y-6 text-slate-200">
      <div className="flex flex-wrap gap-2">
        {["Copper & Brass", "Catalytic Converters", "Machinery & Engines", "Construction Scrap", "Whitegoods & Vehicles", "Industrial Metals"].map((tag) => (
          <span key={tag} className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-200">{tag}</span>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-3 text-lg font-bold text-emerald-300">Non-Ferrous Metals</h4>
          <ul className="space-y-1 text-sm leading-6">
            <li>• Aluminum</li><li>• Brass</li><li>• Bronze</li><li>• Catalytic converters</li><li>• Chrome</li><li>• Copper</li><li>• Copper cable</li><li>• Electrical transformers</li><li>• Fridge compressors</li>
          </ul>
          <h4 className="mb-3 mt-6 text-lg font-bold text-emerald-300">Non-Ferrous Metals (cont)</h4>
          <ul className="space-y-1 text-sm leading-6">
            <li>• Lead acid batteries</li><li>• Lead</li><li>• Motors</li><li>• Nickel</li><li>• Radiators</li><li>• Solder</li><li>• Stainless steel</li><li>• Tin</li><li>• Titanium</li><li>• Tungsten</li><li>• Zinc</li><li>• Various other metals</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-3 text-lg font-bold text-emerald-300">Ferrous Metals</h4>
          <ul className="space-y-1 text-sm leading-6">
            <li>• Car engines</li><li>• Cast iron</li><li>• Construction scrap</li><li>• Drill heads</li><li>• Heavy machinery</li><li>• High chrome steel</li><li>• Light gauge</li><li>• Manganese steel</li><li>• Railway iron</li><li>• Reinforcing rod (reo)</li><li>• Roof sheeting</li><li>• Steel</li><li>• Swarf</li><li>• Trains</li><li>• Vehicles</li><li>• White goods</li><li>• Wrought iron</li>
          </ul>
        </div>
      </div>
      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
        <h4 className="text-lg font-bold text-white">We buy more than what is listed above</h4>
        <p className="mt-2 text-sm leading-7 text-slate-200">If your material is not listed, send photos and details. Challenger can assess mixed loads, industrial scrap, bulk clear-outs, machinery, and special metal grades for fast quoting.</p>
      </div>
    </div>
  );
}

export default function ChallengerMetalFinal() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeService, setActiveService] = useState(servicePages[0].id);
  const [activeSell, setActiveSell] = useState(sellToUsPages[0].id);
  const [selectedService, setSelectedService] = useState<(typeof contactServiceOptions)[number]>(contactServiceOptions[0]);
  const [attachmentLabel, setAttachmentLabel] = useState("No file chosen");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  const activeServiceData = useMemo(() => servicePages.find((item) => item.id === activeService) ?? servicePages[0], [activeService]);
  const activeSellData = useMemo(() => sellToUsPages.find((item) => item.id === activeSell) ?? sellToUsPages[0], [activeSell]);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    const names = files ? Array.from(files).map((file) => file.name) : [];
    setAttachmentLabel(names.length ? names.join(", ") : "No file chosen");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setFormStatus("success");
  };

  const openService = (id: string) => {
    setActiveService(id);
    jumpTo("services-section");
  };
  const openSellCategory = (id: string) => {
    setActiveSell(id);
    jumpTo("sell-to-us-section");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 text-[11px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            {topBarItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-slate-200"><item.icon className="h-4 w-4 text-emerald-300" /><span className="font-semibold text-white">{item.label}:</span><span>{item.value}</span></div>
            ))}
          </div>
          <div className="text-slate-300">Industrial Scrap Metal Recycling • Perth & Western Australia</div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <button onClick={() => jumpTo("home")} className="text-left">
            <div className="text-2xl font-black tracking-tight text-slate-950 lg:text-3xl">Challenger Metal Recycling</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-700">Perth • Western Australia</div>
          </button>
          <nav className="hidden items-center gap-8 xl:flex">
            <button onClick={() => jumpTo("about")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">About</button>
            <MegaMenu title="Services" items={servicePages.map((item) => ({ id: item.id, title: item.title }))} onJump={openService} />
            <MegaMenu title="Sell To Us" items={sellToUsPages.map((item) => ({ id: item.id, title: item.title }))} onJump={openSellCategory} />
            <button onClick={() => jumpTo("equipment")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">Equipment</button>
            <button onClick={() => jumpTo("contact")} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700 transition hover:text-emerald-700">Contact</button>
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <Button variant="outline" onClick={() => openService("bin-service")} className="rounded-full border-slate-300 px-5">Request Skip Bin</Button>
            <Button onClick={() => jumpTo("contact")} className="rounded-full px-5">Get a Quote</Button>
          </div>
          <button onClick={() => setMobileOpen((value) => !value)} className="xl:hidden" aria-label="Toggle menu">{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
        {mobileOpen ? (
          <div className="border-t border-slate-200 bg-white xl:hidden">
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6">
              {[ ["About", "about"], ["Services", "services-section"], ["Sell To Us", "sell-to-us-section"], ["Equipment", "equipment"], ["Contact", "contact"] ].map(([label, id]) => (
                <button key={id} onClick={() => jumpTo(id)} className="block w-full rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-slate-50">{label}</button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to right, rgba(2,6,23,0.88), rgba(2,6,23,0.52)), url('${HERO_BG}')` }} />
          <div className="relative mx-auto grid min-h-[76vh] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
            <div className="max-w-3xl text-white">
              <div className="inline-block rounded-full bg-emerald-600 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">WE BUY SCRAP METAL • CARS • MACHINERY • INDUSTRIAL EQUIPMENT</div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">Industrial Scrap Metal Recycling</p>
              <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Perth & WA Scrap Metal Buying at Industrial Scale — Fast Response, Strong Prices, Serious Capability.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Challenger buys scrap metal, cars, machinery, generators, plant equipment, and industrial scrap with fast quotes, strong market pricing, and reliable on-site pickup across Perth and all of WA — including mining, shutdown, demolition, and regional projects. Built to win commercial, industrial, and high-volume scrap work.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" onClick={() => jumpTo("contact")} className="rounded-2xl px-6">Get Quote</Button>
                <Button size="lg" variant="secondary" onClick={() => openService("bin-service")} className="rounded-2xl px-6">View Services</Button>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <div className="col-span-full rounded-2xl border border-emerald-500/30 bg-emerald-700/20 p-4">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {valuePoints.map((item) => (<div key={item} className="flex items-center gap-2 text-sm font-semibold text-white"><CheckCircle2 className="h-4 w-4 text-emerald-300" />{item}</div>))}
                  </div>
                </div>
                {quickStats.map((item) => (<div key={item} className="flex items-start gap-3 rounded-2xl bg-white/8 p-4 backdrop-blur"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /><p className="text-sm leading-6 text-slate-100">{item}</p></div>))}
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[{ title: "Fast Quote Advantage", text: "Photos, location, weight, and material details can be assessed quickly so customers get faster pricing and quicker job decisions." }, { title: "Commercial Buying Strength", text: "Positioned for shutdowns, clear-outs, recurring factory scrap, heavy machinery, transport depots, and demolition recovery." }, { title: "WA Coverage", text: "Built for Perth metro, industrial corridors, regional jobs, and mining-related scrap opportunities across Western Australia." }].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur"><h3 className="text-base font-bold text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-200">{item.text}</p></div>
                ))}
              </div>
            </div>
            <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="overflow-hidden rounded-[22px] bg-white text-slate-900 shadow-xl">
                <div className="p-6 md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Why Choose Challenger</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">Built for Industrial, Mining, Commercial & Major Project Work</h3>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                    <p>We focus on fast quotes, strong buying power, professional service, and practical support across Perth and WA for everything from public drop-off to large industrial clearances.</p>
                    <p>Challenger is positioned to look and operate like a serious industrial recycler, with messaging designed to generate calls, fast quote requests, commercial enquiries, and larger WA project opportunities.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Industries We Serve" title="Supporting major industries, shutdowns, clean-ups & large-scale scrap recovery across Perth & WA" text="Positioning Challenger as a serious WA operator for mining, construction, manufacturing, transport, government, and public sectors — with stronger commercial capability than the average scrapyard." />
          <div className="mt-10 grid gap-4 md:grid-cols-3 xl:grid-cols-6">{sectors.map((item) => (<div key={item} className="rounded-xl bg-slate-100 p-4 text-center text-sm font-semibold text-slate-800">{item}</div>))}</div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{highlights.map((item) => (<Card key={item.title} className="rounded-[24px] border-slate-200 shadow-sm"><CardContent className="p-6"><h3 className="text-lg font-bold tracking-tight text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}</div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-[28px] shadow-2xl"><img loading="lazy" src={INDUSTRIAL_BG} alt="Industrial recycling operations" className="h-full min-h-[340px] w-full object-cover" /></div>
            <div><SectionTitle eyebrow="About Challenger" title="Trusted scrap buyers with strong industry positioning and serious growth intent" text="Challenger Metal Recycling is a Perth-based scrap metal buyer focused on industrial, commercial, and large-scale recovery. We work with mining, construction, manufacturing, transport, and public customers to deliver fast quotes, strong pricing, and reliable service across Western Australia. Our goal is simple: maximise value for your scrap while making the process easy, transparent, and efficient." /></div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">{[{ title: "Why customers switch", text: "Faster responses, clearer pricing, cleaner service, and stronger handling of serious scrap volumes." }, { title: "Why commercial clients stay", text: "Consistent pickup support, practical scheduling, and the ability to manage recurring or large mixed loads." }, { title: "Why WA projects choose Challenger", text: "Positioning built around industrial jobs, mine-related work, demolition recovery, and high-volume buying." }, { title: "Why the site converts", text: "Clear service structure, strong trust signals, premium materials list, and direct quote-focused calls to action." }].map((item) => (<Card key={item.title} className="rounded-[24px] border-slate-200 shadow-sm"><CardContent className="p-6"><h3 className="text-lg font-bold tracking-tight text-slate-900">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}</div>
        </section>

        <section id="services-section" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Services" title="High-value scrap metal services across Perth & WA" text="Built for industrial, mining, commercial, demolition, and public customers. From small loads to large-scale projects, Challenger provides practical, responsive service with strong buying capability, fast turnaround, and premium positioning." />
            <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
              <div className="grid gap-3 self-start">{servicePages.map((item) => (<button key={item.id} onClick={() => openService(item.id)} className={`rounded-2xl border px-4 py-4 text-left transition ${activeService === item.id ? "border-emerald-700 bg-emerald-700 text-white shadow-lg" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-100"}`}><div className="flex items-center gap-3"><item.icon className="h-5 w-5" /><span className="text-sm font-semibold">{item.title}</span></div></button>))}</div>
              <div className="overflow-hidden rounded-[28px] bg-white shadow-xl">
                <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                  <div className="p-7 md:p-9">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700"><activeServiceData.icon className="h-4 w-4" />Challenger Service</div>
                    <h3 className="mt-5 text-3xl font-bold tracking-tight">{activeServiceData.title}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-600">{activeServiceData.intro}</p>
                    <div className="mt-6 grid gap-3">{activeServiceData.bullets.map((bullet) => (<div key={bullet} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><p className="text-sm leading-7 text-slate-700">{bullet}</p></div>))}</div>
                  </div>
                  <div className="min-h-[320px] bg-cover bg-center" style={{ backgroundImage: `url('${activeServiceData.image}')` }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-emerald-700 text-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8"><div><h3 className="text-2xl font-bold">Top market prices paid — get a fast quote today</h3><p className="mt-2 text-sm text-emerald-100">Fast response across Perth & WA for industrial, commercial, and public scrap enquiries.</p></div><div className="flex flex-wrap gap-3"><Button onClick={() => jumpTo("contact")} className="rounded-full bg-white px-6 text-emerald-700 hover:bg-slate-100">Call for today’s price</Button><Button variant="outline" onClick={() => jumpTo("contact")} className="rounded-full border-white px-6 text-white">Get a Quote</Button></div></div></section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><SectionTitle eyebrow="Our Location" title="Easy access yard with drive-in weighbridge" text="Convenient truck access, clear entry layout, and fast turnaround for scrap drop-off and commercial deliveries." /><div className="mt-8 grid gap-4">{["Easy access for trucks and trailers", "Drive-in weighbridge access for fast processing", "Suitable for commercial loads, bins, and heavy vehicles"].map((item) => (<div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="h-5 w-5 text-emerald-700" /><p className="text-sm text-slate-700">{item}</p></div>))}</div></div><div className="overflow-hidden rounded-[28px] shadow-xl"><iframe src={MAP_EMBED} className="h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Challenger Metal Recycling map" /></div></div></section>

        <section id="sell-to-us-section" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Sell To Us" title="We Buy All Types of Scrap Metal" text="This section builds trust by clearly showing what Challenger buys — from household scrap to vehicles, heavy equipment, machinery, industrial metals, and special grades. It is designed to make customers feel confident contacting Challenger first." />
          <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
            <div className="grid gap-3 self-start">{sellToUsPages.map((item) => (<button key={item.id} onClick={() => openSellCategory(item.id)} className={`rounded-2xl border px-4 py-4 text-left transition ${activeSell === item.id ? "border-slate-950 bg-slate-950 text-white shadow-lg" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"}`}><span className="text-sm font-semibold">{item.title}</span></button>))}</div>
            <div className="overflow-hidden rounded-[28px] bg-slate-950 text-white shadow-2xl"><div className="grid md:grid-cols-2"><div className="p-7 md:p-9"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Challenger Purchases</p><h3 className="mt-4 text-3xl font-bold tracking-tight">{activeSellData.title}</h3>{activeSellData.id !== "materials-accepted" ? (<p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{activeSellData.copy}</p>) : (<MaterialsAcceptedPanel />)}</div><div className="flex items-center justify-center bg-gradient-to-br from-emerald-700 to-slate-900 p-10"><div className="max-w-md rounded-[28px] border border-white/10 bg-white/10 p-8 backdrop-blur"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">Why this matters</p><h4 className="mt-3 text-2xl font-bold">Customers want clarity</h4><p className="mt-4 text-sm leading-7 text-slate-200">Listing specific scrap categories makes the business look more established and easier to trust.</p></div></div></div></div>
          </div>
        </section>

        <section id="equipment" className="bg-slate-50 py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionTitle eyebrow="Equipment" title="Built for serious scrap processing, handling, and large-scale recovery" text="This gives customers confidence that Challenger is set up for real scrap handling, not just small-volume buying." /><div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{equipmentCards.map((item) => (<Card key={item.title} className="rounded-[26px] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><CardContent className="p-7"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Wrench className="h-7 w-7" /></div><h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></CardContent></Card>))}</div></div></section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div><SectionTitle eyebrow="Contact" title="Get Paid Fast for Your Scrap — Quote, Pickup & WA Service" text="Fast response for Perth and WA scrap enquiries. The contact section is built to remove friction and push more customers to request pricing immediately." /><div className="mt-8 grid gap-4">{[{ icon: Phone, label: "Phone", value: "0416 929 608" }, { icon: MapPin, label: "Address", value: "45 Elgee Road, Bellevue WA" }, { icon: Mail, label: "Email", value: "info@challengermetal.com" }].map((item) => (<div key={item.label} className="flex items-start gap-4 rounded-[24px] border border-slate-200 p-5"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><item.icon className="h-6 w-6" /></div><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-1 text-base font-medium text-slate-900">{item.value}</p></div></div>))}</div></div>
            <Card className="rounded-[30px] border-slate-200 shadow-xl"><CardContent className="p-7 md:p-8"><h3 className="text-2xl font-bold tracking-tight">Get Paid Fast for Your Scrap — Quote, Pickup & WA Service</h3><p className="mt-3 text-sm leading-7 text-slate-600">Use this enquiry form to send your scrap details.</p><form onSubmit={handleSubmit} className="mt-6 grid gap-4"><Input className="h-12 rounded-2xl" placeholder="Your name" /><Input className="h-12 rounded-2xl" placeholder="Company" /><Input className="h-12 rounded-2xl" placeholder="Phone number" /><Input className="h-12 rounded-2xl" placeholder="Email address" /><div className="grid gap-2"><label className="text-sm font-semibold text-slate-700">Service needed</label><select value={selectedService} onChange={(event) => setSelectedService(event.currentTarget.value as (typeof contactServiceOptions)[number])} className="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-slate-400">{contactServiceOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></div><div className="grid gap-2"><label className="text-sm font-semibold text-slate-700">Attach photos or documents</label><label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 hover:border-slate-400"><div className="flex items-center gap-3"><Paperclip className="h-4 w-4" /><span>{attachmentLabel}</span></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Choose file</span><input type="file" multiple className="hidden" onChange={handleFileChange} /></label></div><textarea aria-label="Enquiry details" className="min-h-[140px] rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400" placeholder="Tell us about your scrap metal, location, bins, or project requirements" /><div className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-600"><div className="flex items-start gap-3"><FileText className="mt-1 h-5 w-5 shrink-0 text-emerald-700" /><div><strong className="text-slate-900">Tips for a faster and more accurate quote:</strong> send photos, estimated weight or quantity, material type, condition, and your site address or suburb. The clearer the enquiry, the faster Challenger can quote and organise the next step.</div></div></div><Button type="submit" className="h-12 rounded-2xl text-base">{formStatus === "sending" ? "Sending..." : formStatus === "success" ? "Enquiry Sent" : "Send enquiry"}</Button><div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-7 text-slate-700"><strong className="text-slate-900">CRM-ready setup:</strong> this form is prepared for HubSpot or Zapier connection so every enquiry can feed into a CRM pipeline and follow-up system.</div></form></CardContent></Card>
          </div>
        </section>

        <section id="safety" className="bg-slate-950 py-20 text-white"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionTitle eyebrow="Safety & Environment" title="Safe, responsible, and operationally disciplined" text="We maintain high safety standards and responsible recycling practices across all operations." /><div className="mt-10 grid gap-6 md:grid-cols-2">{safetyPoints.map((item) => (<div key={item} className="rounded-[26px] border border-white/10 bg-white/5 p-6"><div className="flex items-start gap-3"><ShieldCheck className="h-6 w-6 text-emerald-300" /><p className="text-sm text-slate-200">{item}</p></div></div>))}</div></div></section>
      </main>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6"><a href="tel:0416929608" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-2xl transition hover:scale-[1.02] hover:bg-slate-800">Call Now • 0416 929 608</a><button onClick={() => jumpTo("contact")} className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-2xl transition hover:scale-[1.02] hover:bg-emerald-700">Get Fast Quote</button></div>

      <footer className="bg-slate-950 text-white border-t border-slate-800"><div className="max-w-7xl mx-auto grid gap-10 px-6 py-16 md:grid-cols-4"><div><h3 className="text-xl font-black">Challenger Metal Recycling</h3><p className="mt-4 text-sm text-slate-300">Top scrap prices across Perth & WA. Industrial-scale scrap buying with fast response, strong pricing, and serious commercial capability.</p><div className="mt-6 space-y-2 text-sm text-slate-300"><div>📞 0416 929 608</div><div>📍 45 Elgee Road, Bellevue WA</div><div>✉️ info@challengermetal.com</div></div></div><div><h4 className="mb-4 font-bold">Services</h4><ul className="space-y-2 text-sm text-slate-300"><li><button onClick={() => openService("bin-service")} className="hover:text-white">Skip Bin Service</button></li><li><button onClick={() => openService("demolition")} className="hover:text-white">Demolition Scrap</button></li><li><button onClick={() => openService("factory-dismantling")} className="hover:text-white">Factory Dismantling</button></li><li><button onClick={() => openService("weighbridge")} className="hover:text-white">Weighbridge</button></li><li><button onClick={() => openService("commercial-recycling")} className="hover:text-white">Commercial Recycling</button></li><li><button onClick={() => openService("mining")} className="hover:text-white">Mining & Regional WA</button></li></ul></div><div><h4 className="mb-4 font-bold">Sell To Us</h4><ul className="space-y-2 text-sm text-slate-300"><li><button onClick={() => openSellCategory("household-scrap")} className="hover:text-white">Household Scrap</button></li><li><button onClick={() => openSellCategory("vehicles-machinery")} className="hover:text-white">Vehicles & Heavy Equipment</button></li><li><button onClick={() => openSellCategory("electronic-recycling")} className="hover:text-white">Electronic Recycling</button></li><li><button onClick={() => openSellCategory("manufacturing-scrap")} className="hover:text-white">Manufacturing Scrap</button></li><li><button onClick={() => openSellCategory("demolition-material")} className="hover:text-white">Demolition Material</button></li><li><button onClick={() => openSellCategory("materials-accepted")} className="hover:text-white">Materials Accepted</button></li></ul><h4 className="mb-4 mt-8 font-bold">Legal</h4><ul className="space-y-2 text-sm text-slate-300"><li><button onClick={() => jumpTo("terms")} className="hover:text-white">Terms & Conditions of Trade</button></li><li><button onClick={() => jumpTo("privacy")} className="hover:text-white">Privacy Policy</button></li></ul></div><div><h4 className="mb-4 font-bold">Quick Action</h4><p className="mb-4 text-sm text-slate-300">Send photos and details for a fast quote.</p><Button onClick={() => jumpTo("contact")} className="w-full">Get Quote</Button><div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-6 text-slate-300">Auto follow-up ready: website forms, WhatsApp leads, and manual calls can feed into a CRM workflow for faster response and fewer lost enquiries.</div></div></div><div className="border-t border-white/10 py-6 text-center text-sm text-slate-400">© 2025 Challenger Metal Recycling</div></footer>

      <section id="terms" className="mx-auto max-w-7xl px-6 py-20"><h2 className="mb-6 text-3xl font-bold">Terms & Conditions of Trade</h2><p className="mb-4">All materials sold must be legally owned by the seller. Sellers may be required to provide valid identification in accordance with Western Australia second-hand dealer requirements.</p><p className="mb-4">All quoted prices are subject to inspection, contamination, classification, and final weighing. Mixed loads, non-metal waste, or hazardous material may result in reduced pricing, rejection, or additional handling charges.</p><p className="mb-4">Challenger reserves the right to refuse, delay, or report any material suspected to be stolen, unsafe, prohibited, contaminated, or unlawfully obtained.</p></section>

      <section id="privacy" className="bg-slate-50 px-6 py-20"><div className="mx-auto max-w-7xl"><h2 className="mb-6 text-3xl font-bold">Privacy Policy</h2><p className="mb-4">We collect contact details, enquiry information, uploaded files, and communication records to respond to enquiries, provide quotes, arrange services, and manage business operations.</p><p className="mb-4">Your information is used only for communication, quoting, service delivery, account administration, compliance, and related business purposes. We do not sell personal information.</p><p className="mb-4">We take reasonable steps to protect submitted information from misuse, loss, unauthorised access, modification, or disclosure.</p></div></section>
    </div>
  );
}
