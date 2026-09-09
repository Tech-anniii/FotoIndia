"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  getGallery,
  getServices,
  saveGallery,
  saveServices,
  type GalleryItem,
  type Service,
} from "@/lib/admin-store";

type Section = "dashboard" | "services" | "gallery";

const categories = ["Wedding", "Pre Wedding", "Maternity", "Baby", "Birthday", "Engagement", "Events", "Corporate", "Portrait", "Fashion", "Newborn", "Family", "Other"];
const emptyService = (): Service => ({ id: "", title: "", slug: "", description: "", image: "", alt: "", featured: false });
const emptyGallery = (serviceId = ""): GalleryItem => ({ id: "", title: "", category: "Wedding", serviceId, image: "", alt: "", featured: false });

export default function AdminDashboard() {
  const [section, setSection] = useState<Section>("dashboard");
  const [services, setServices] = useState<Service[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [serviceForm, setServiceForm] = useState<Service>(emptyService());
  const [galleryForm, setGalleryForm] = useState<GalleryItem>(emptyGallery());
  const [editingService, setEditingService] = useState<string | null>(null);
  const [editingGallery, setEditingGallery] = useState<string | null>(null);

  useEffect(() => {
    const initialServices = getServices();
    setServices(initialServices);
    setGallery(getGallery());
    setGalleryForm(emptyGallery(initialServices[0]?.id));
  }, []);

  function submitService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = serviceForm.title.trim();
    const slug = serviceForm.slug.trim().toLowerCase();
    if (!title || !slug) return alert("Service title and URL slug are required.");
    if (services.some((item) => item.slug === slug && item.id !== editingService)) return alert("This URL slug is already being used.");

    const item = { ...serviceForm, id: editingService || `service-${Date.now()}`, title, slug };
    const updated = editingService ? services.map((current) => current.id === editingService ? item : current) : [...services, item];
    setServices(updated);
    saveServices(updated);
    setServiceForm(emptyService());
    setEditingService(null);
  }

  function submitGallery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = galleryForm.title.trim();
    if (!title || !services.some((item) => item.id === galleryForm.serviceId)) return alert("Gallery title and a valid service are required.");

    const item = { ...galleryForm, id: editingGallery || `gallery-${Date.now()}`, title };
    const updated = editingGallery ? gallery.map((current) => current.id === editingGallery ? item : current) : [...gallery, item];
    setGallery(updated);
    saveGallery(updated);
    setGalleryForm(emptyGallery(services[0]?.id));
    setEditingGallery(null);
  }

  function deleteService(id: string) {
    const linkedCount = gallery.filter((item) => item.serviceId === id).length;
    const message = linkedCount ? `Delete this service and its ${linkedCount} linked gallery item${linkedCount === 1 ? "" : "s"}?` : "Delete this service?";
    if (!window.confirm(message)) return;

    const nextServices = services.filter((item) => item.id !== id);
    const nextGallery = gallery.filter((item) => item.serviceId !== id);
    setServices(nextServices);
    setGallery(nextGallery);
    saveServices(nextServices);
    saveGallery(nextGallery);
  }

  function deleteGallery(id: string) {
    if (!window.confirm("Delete this gallery item?")) return;
    const updated = gallery.filter((item) => item.id !== id);
    setGallery(updated);
    saveGallery(updated);
  }

  const sections: Section[] = ["dashboard", "services", "gallery"];

  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#171513]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-shrink-0 bg-[#171513] text-white md:flex md:flex-col">
          <div className="border-b border-white/10 p-6"><p className="text-xs uppercase tracking-[0.25em] text-white/45">Admin Panel</p><h1 className="mt-2 text-xl font-medium">MG Entertainment</h1></div>
          <nav className="flex flex-1 flex-col gap-1 p-4">{sections.map((item) => <NavButton key={item} active={section === item} onClick={() => setSection(item)} dark>{item[0].toUpperCase() + item.slice(1)}</NavButton>)}</nav>
          <div className="border-t border-white/10 p-5 text-xs text-white/40">Vijayanagar, Bengaluru</div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="border-b border-black/10 bg-white px-5 py-4 md:hidden"><p className="text-sm font-semibold">MG Entertainment Admin</p><div className="mt-3 flex gap-2 overflow-x-auto">{sections.map((item) => <NavButton key={item} active={section === item} onClick={() => setSection(item)}>{item[0].toUpperCase() + item.slice(1)}</NavButton>)}</div></div>
          <div className="mx-auto max-w-7xl p-5 sm:p-8 lg:p-10">
            {section === "dashboard" && <Dashboard services={services} gallery={gallery} setSection={setSection} />}
            {section === "services" && <Services services={services} form={serviceForm} setForm={setServiceForm} editing={editingService} onSubmit={submitService} onEdit={(item) => { setServiceForm(item); setEditingService(item.id); }} onDelete={deleteService} />}
            {section === "gallery" && <Gallery gallery={gallery} services={services} form={galleryForm} setForm={setGalleryForm} editing={editingGallery} onSubmit={submitGallery} onEdit={(item) => { setGalleryForm(item); setEditingGallery(item.id); }} onDelete={deleteGallery} />}
          </div>
        </main>
      </div>
    </div>
  );
}

function Dashboard({ services, gallery, setSection }: { services: Service[]; gallery: GalleryItem[]; setSection: (section: Section) => void }) {
  const stats: Array<[string, number]> = [["Services", services.length], ["Gallery Items", gallery.length], ["Featured Services", services.filter((item) => item.featured).length], ["Featured Work", gallery.filter((item) => item.featured).length]];
  return <><Heading eyebrow="Overview" title="Welcome back." description="Manage the content displayed across the MG Entertainment photography website." /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([label, value]) => <div key={label} className="rounded-2xl border border-black/10 bg-white p-6"><p className="text-sm text-black/45">{label}</p><p className="mt-3 text-4xl font-serif">{value}</p></div>)}</div><div className="mt-12 flex gap-3"><button type="button" onClick={() => setSection("services")} className="rounded-full bg-black px-5 py-3 text-sm text-white">Manage Services</button><button type="button" onClick={() => setSection("gallery")} className="rounded-full border border-black/15 px-5 py-3 text-sm">Manage Gallery</button></div></>;
}

function Services({ services, form, setForm, editing, onSubmit, onEdit, onDelete }: { services: Service[]; form: Service; setForm: React.Dispatch<React.SetStateAction<Service>>; editing: string | null; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onEdit: (item: Service) => void; onDelete: (id: string) => void }) {
  return <FormShell title="Services" description="Manage the photography services displayed on the MG Entertainment website."><form onSubmit={onSubmit} className="grid gap-5"><div className="grid gap-5 md:grid-cols-2"><Field label="Service Title" value={form.title} onChange={(value) => setForm({ ...form, title: value })} /><Field label="URL Slug" value={form.slug} onChange={(value) => setForm({ ...form, slug: value.toLowerCase().replace(/\s+/g, "-") })} /></div><Field label="Description" value={form.description} onChange={(value) => setForm({ ...form, description: value })} area /><div className="grid gap-5 md:grid-cols-2"><Field label="Image URL" value={form.image} onChange={(value) => setForm({ ...form, image: value })} /><Field label="Alternative Text" value={form.alt} onChange={(value) => setForm({ ...form, alt: value })} /></div><label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} />Show this service as featured</label><button className="w-fit rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white">{editing ? "Update Service" : "Add Service"}</button></form><div className="mt-10 space-y-3">{services.map((item) => <div key={item.id} className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-[#faf9f7] p-5 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm text-black/45">/{item.slug}</p></div><div className="flex gap-2"><button type="button" onClick={() => onEdit(item)} className="rounded-full border border-black/15 px-4 py-2 text-sm">Edit</button><button type="button" onClick={() => onDelete(item.id)} className="rounded-full border border-red-200 px-4 py-2 text-sm text-red-600">Delete</button></div></div>)}{!services.length && <Empty text="No services added yet." />}</div></FormShell>;
}

function Gallery({ gallery, services, form, setForm, editing, onSubmit, onEdit, onDelete }: { gallery: GalleryItem[]; services: Service[]; form: GalleryItem; setForm: React.Dispatch<React.SetStateAction<GalleryItem>>; editing: string | null; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onEdit: (item: GalleryItem) => void; onDelete: (id: string) => void }) {
  return <FormShell title="Gallery" description="Add photography work and connect each gallery item to the correct service.">{services.length ? <form onSubmit={onSubmit} className="grid gap-5"><div className="grid gap-5 md:grid-cols-2"><Field label="Gallery Title" value={form.title} onChange={(value) => setForm({ ...form, title: value })} /><label className="grid gap-2 text-sm font-medium">Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="rounded-xl border border-black/10 bg-[#faf9f7] px-4 py-3 font-normal">{categories.map((category) => <option key={category}>{category}</option>)}</select></label></div><label className="grid gap-2 text-sm font-medium">Service<select value={form.serviceId} onChange={(event) => setForm({ ...form, serviceId: event.target.value })} className="rounded-xl border border-black/10 bg-[#faf9f7] px-4 py-3 font-normal"><option value="">Select Service</option>{services.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label><div className="grid gap-5 md:grid-cols-2"><Field label="Image URL" value={form.image} onChange={(value) => setForm({ ...form, image: value })} /><Field label="Alternative Text" value={form.alt} onChange={(value) => setForm({ ...form, alt: value })} /></div><label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} />Show in featured portfolio</label><button className="w-fit rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white">{editing ? "Update Gallery Item" : "Add Gallery Item"}</button></form> : <Empty text="Create a service before adding gallery items." />}<div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{gallery.map((item) => <article key={item.id} className="overflow-hidden rounded-2xl border border-black/10 bg-[#faf9f7]"><div className="flex aspect-[4/3] items-center justify-center bg-[#e7e0d6] text-sm text-black/40">{item.image ? <img src={item.image} alt={item.alt} className="h-full w-full object-cover" /> : "Image will be added later"}</div><div className="p-5"><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-xs uppercase tracking-wider text-black/40">{item.category}</p><p className="mt-3 text-sm">{services.find((service) => service.id === item.serviceId)?.title || "Service not found"}</p><p className="mt-2 break-words text-xs text-black/45">ALT: {item.alt || "Not provided"}</p><div className="mt-5 flex gap-2"><button type="button" onClick={() => onEdit(item)} className="flex-1 rounded-full border border-black/15 py-2 text-sm">Edit</button><button type="button" onClick={() => onDelete(item.id)} className="flex-1 rounded-full border border-red-200 py-2 text-sm text-red-600">Delete</button></div></div></article>)}{!gallery.length && <Empty text="No gallery items added yet." />}</div></FormShell>;
}

function Heading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <><p className="text-xs uppercase tracking-[0.25em] text-black/45">{eyebrow}</p><h2 className="mt-3 text-4xl font-serif sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-black/55">{description}</p></>; }
function FormShell({ children, title, description }: { children: ReactNode; title: string; description: string }) { return <><Heading eyebrow="Content Management" title={title} description={description} /><section className="mt-10 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">{children}</section></>; }
function Field({ label, value, onChange, area = false }: { label: string; value: string; onChange: (value: string) => void; area?: boolean }) { const className = "w-full rounded-xl border border-black/10 bg-[#faf9f7] px-4 py-3 font-normal outline-none focus:border-black"; return <label className="grid gap-2 text-sm font-medium">{label}{area ? <textarea rows={4} value={value} onChange={(event) => onChange(event.target.value)} className={className} /> : <input value={value} onChange={(event) => onChange(event.target.value)} className={className} />}</label>; }
function NavButton({ active, onClick, children, dark = false }: { active: boolean; onClick: () => void; children: ReactNode; dark?: boolean }) { return <button type="button" onClick={onClick} className={`whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm transition ${active ? "bg-white text-black" : dark ? "text-white/60 hover:bg-white/10 hover:text-white" : "border border-black/10 bg-white"}`}>{children}</button>; }
function Empty({ text }: { text: string }) { return <div className="rounded-2xl border border-dashed border-black/15 bg-white p-8 text-center text-sm text-black/45">{text}</div>; }
