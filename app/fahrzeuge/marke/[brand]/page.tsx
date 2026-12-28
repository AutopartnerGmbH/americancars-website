import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Listing from '@/components/Listing';
import { brandsInStock } from '@/lib/categories';
import { getVehicles } from '@/lib/vehicles';

export const revalidate = 900;
export const generateStaticParams = async () => brandsInStock(await getVehicles()).map((b) => ({ brand: b.toLowerCase() }));

const find = async (slug: string) => brandsInStock(await getVehicles()).find((b) => b.toLowerCase() === slug);

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const b = await find(brand);
  return b ? { title: `${b} kaufen in Hagen`, description: `${b} aus den USA im aktuellen Bestand von Autopartner GmbH American Cars in Hagen: geprüft, Carfax-Bericht auf Anfrage und Finanzierungsrechner.` } : {};
}

export default async function Page({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const b = await find(brand);
  if (!b) notFound();
  const vehicles = await getVehicles();
  return <Listing title={b} intro={`Unsere aktuellen ${b}-Fahrzeuge.`} list={vehicles.filter((v) => v.brand === b)} current={brand} />;
}
