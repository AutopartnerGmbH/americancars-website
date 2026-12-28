import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Listing from '@/components/Listing';
import { activeCategories } from '@/lib/categories';
import { getVehicles } from '@/lib/vehicles';

export const revalidate = 900;
export const generateStaticParams = async () => activeCategories(await getVehicles()).map((c) => ({ cat: c.key }));

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params;
  const c = activeCategories(await getVehicles()).find((x) => x.key === cat);
  return c ? { title: `${c.label} aus den USA kaufen`, description: `${c.label} aus den USA im aktuellen Bestand von Autopartner GmbH American Cars in Hagen: geprüft, Carfax-Bericht auf Anfrage und Finanzierungsrechner.` } : {};
}

export default async function Page({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const vehicles = await getVehicles();
  const c = activeCategories(vehicles).find((x) => x.key === cat);
  if (!c) notFound();
  return <Listing title={c.label} intro='Diese Fahrzeuge haben wir aktuell für Sie.' list={vehicles.filter((v) => v.category === cat)} current={cat} />;
}
