'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LeadingCardWrapper() {

  return (
    <>
      <Card title="Airmanship" url='/dashboard/classifications/leading/airmanship'/>
      <Card title="Principles of Flight" url='/dashboard/classifications/leading/principles-of-flight'/>
      <Card title="Basic Nav" url='/dashboard/classifications/leading/basic-nav'/>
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
  const pathname = usePathname();
  const isActive = pathname === url;

  return (
    <Link href={url}>
      <div
        className={`rounded-xl p-2 shadow-sm transition-colors ${
          isActive
            ? 'bg-blue-100 border border-blue-500 text-blue-800'
            : 'bg-gray-50 hover:bg-gray-100'
        }`}
      >
        <div className="flex justify-center">
          <h3 className="ml-2 text-sm font-medium">{title}</h3>
        </div>
      </div>
    </Link>
  );
}
