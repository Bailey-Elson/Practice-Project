import { lusitana } from '@/app/ui/fonts';
import { fetchClassificationCardData } from '@/app/lib/data';
import Link from 'next/link';

export default async function CardWrapper() {
  const {
    totalFirstClass,
    totalLeading,
    totalSenior,
    totalMaster
  } = await fetchClassificationCardData();

  return (
    <>
      {/* NOTE: Uncomment this code in Chapter 9 */}

      <Card title="First Class" value={totalFirstClass} url='/dashboard/classifications/first-class/flying-ops'/>
      <Card title="Leading" value={totalLeading} url='/dashboard/classifications/leading/airmanship'/>
      <Card title="Senior" value={totalSenior} url='/dashboard/classifications/senior-master/air-navigation'/>
      <Card title="Master" value={totalMaster} url='/dashboard/classifications/senior-master/air-navigation'/>
    </>
  );
}

export function Card({
  title,
  value,
  url
}: {
  title: string;
  value: number | string;
  url: string;
}) {

  return (
    <Link href={url}>
      <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
        <div className="flex justify-center">
          <h3 className="ml-2 text-sm font-medium">{title}</h3>
        </div>
        <p
          className={`${lusitana.className}
            truncate rounded-xl bg-white text-center text-2xl`}
        >
          {value}
        </p>
      </div>
    </Link>
  );
}
