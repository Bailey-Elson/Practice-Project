import { lusitana } from '@/app/ui/fonts';
import { fetchClassificationCardData } from '@/app/lib/data';
import Link from 'next/link';

export default async function CardWrapper() {
  const {
    totalJunior,
    totalSecondClass,
    totalFirstClass,
    totalLeading,
    totalSenior,
    totalMaster
  } = await fetchClassificationCardData();

  return (
    <>
      {/* NOTE: Uncomment this code in Chapter 9 */}

      <Card title="Junior" value={totalJunior} classId='1'/>
      <Card title="Second Class" value={totalSecondClass} classId='2'/>
      <Card title="First Class" value={totalFirstClass} classId='3'/>
      <Card title="Leading" value={totalLeading} classId='4'/>
      <Card title="Senior" value={totalSenior} classId='5'/>
      <Card title="Master" value={totalMaster} classId='6'/>
    </>
  );
}

export function Card({
  title,
  value,
  classId
}: {
  title: string;
  value: number | string;
  classId: string;
}) {

  return (
    <Link href={`/dashboard/classifications/${classId}`}>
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
