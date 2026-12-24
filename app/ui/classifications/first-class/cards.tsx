import { lusitana } from '@/app/ui/fonts';
import { fetchClassificationCardData } from '@/app/lib/data';
import Link from 'next/link';

export default async function FirstClassCardWrapper() {

  return (
    <>
      {/* NOTE: Uncomment this code in Chapter 9 */}

      <Card title="Flying Ops" url='/dashboard/classifications/first-class/flying-ops'/>
      <Card title="IET" url='/dashboard/classifications/first-class/iet'/>
      <Card title="Radio" url='/dashboard/classifications/first-class/radio'/>
      <Card title="Map Reading" url='/dashboard/classifications/first-class/map-reading'/>
    </>
  );
}

export function Card({
  title,
  url
}: {
  title: string;
  url: string;
}) {

  return (
    <Link href={url}>
      <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
        <div className="flex justify-center">
          <h3 className="ml-2 text-sm font-medium">{title}</h3>
        </div>
      </div>
    </Link>
  );
}
