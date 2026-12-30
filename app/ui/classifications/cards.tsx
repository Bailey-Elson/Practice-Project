'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function CardWrapper({
  totalFirstClass,
  totalLeading,
  totalSenior,
  totalMaster,
}: {
  totalFirstClass: number;
  totalLeading: number;
  totalSenior: number;
  totalMaster: number;
}) {

  const pathname = usePathname();

  return (
    <>
      <Card
        title="First Class"
        value={totalFirstClass}
        url="/dashboard/classifications/first-class/flying-ops"
        active={pathname.includes('first-class')}
      />

      <Card
        title="Leading"
        value={totalLeading}
        url="/dashboard/classifications/leading/airmanship"
        active={pathname.includes('leading')}
      />

      <Card
        title="Senior"
        value={totalSenior}
        url="/dashboard/classifications/senior/air-nav"
        active={pathname.includes('senior')}
      />

      <Card
        title="Master"
        value={totalMaster}
        url="/dashboard/classifications/senior/air-nav"
        active={pathname.includes('senior')}
      />
    </>
  );
}

export function Card({
  title,
  value,
  url,
  active,
}: {
  title: string;
  value: number | string;
  url: string;
  active: boolean;
}) {
  return (
    <Link href={url}>
      <div
        className={`rounded-xl p-2 shadow-sm transition-colors ${
          active
            ? 'bg-blue-100 ring-2 ring-blue-500'
            : 'bg-gray-50 hover:bg-gray-100'
        }`}
      >
        <div className="flex justify-center">
          <h3 className="ml-2 text-sm font-medium">{title}</h3>
        </div>

        <p className="truncate rounded-xl bg-white text-center text-2xl">
          {value}
        </p>
      </div>
    </Link>
  );
}