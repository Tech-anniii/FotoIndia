import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GalleryGrid from "@/components/GalleryGrid";
import { getServiceBySlug } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";

async function findService(slug: string) {
  try {
    return await getServiceBySlug(await createClient(), slug);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = await findService((await params).slug);
  return service ? { title: `${service.title} in Bengaluru`, description: service.description } : { title: "Photography Services | MG Entertainment" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = await findService((await params).slug);
  if (!service) notFound();

  return <main><section className="px-5 pb-16 pt-24 sm:px-8 lg:px-12 lg:pt-32"><div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.25em] text-black/45">MG Entertainment</p><h1 className="mt-4 max-w-4xl text-5xl font-serif leading-[1.05] sm:text-6xl lg:text-7xl">{service.title}</h1><p className="mt-6 max-w-2xl text-base leading-7 text-black/55 sm:text-lg">{service.description}</p></div></section><section className="px-5 sm:px-8 lg:px-12"><div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#e7e0d6]">{service.image ? <img src={service.image} alt={service.alt} className="aspect-[16/8] w-full object-cover" /> : <div className="flex aspect-[16/8] items-center justify-center text-black/40">Service image coming soon</div>}</div></section><section className="px-5 py-20 sm:px-8 lg:px-12"><div className="mx-auto max-w-7xl"><div className="mb-10"><p className="text-xs uppercase tracking-[0.25em] text-black/45">Portfolio</p><h2 className="mt-3 text-4xl font-serif sm:text-5xl">Our {service.title} Work</h2></div><GalleryGrid serviceId={service.id} /></div></section><section className="bg-[#171513] px-5 py-20 text-white sm:px-8 lg:px-12"><div className="mx-auto max-w-4xl text-center"><p className="text-xs uppercase tracking-[0.25em] text-white/45">Let&apos;s Create Something Beautiful</p><h2 className="mt-5 text-4xl font-serif sm:text-5xl">Book MG Entertainment</h2><p className="mx-auto mt-5 max-w-xl text-white/55">Get in touch with our team to discuss your photography requirements.</p><Link href="/#contact" className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-black">Contact Us</Link></div></section></main>;
}
