'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SeniorCardWrapper() {

  return (
    <>
      <Card title="Airframes" url='/dashboard/classifications/senior/airframes'/>
      <Card title="Air Nav" url='/dashboard/classifications/senior/air-nav'/>
      <Card title="Air Power" url='/dashboard/classifications/senior/air-power'/>
      <Card title="Aircraft Handling" url='/dashboard/classifications/senior/aircraft-handling'/>
      <Card title="Jet Engines" url='/dashboard/classifications/senior/jet-engines'/>
      <Card title="Military Air Systems" url='/dashboard/classifications/senior/military-air-systems'/>
      <Card title="Pilot Nav" url='/dashboard/classifications/senior/pilot-nav'/>
      <Card title="Piston Engines" url='/dashboard/classifications/senior/piston-engines'/>
      <Card title="Radio and Radar" url='/dashboard/classifications/senior/radio-and-radar'/>
      <Card title="Rocketry" url='/dashboard/classifications/senior/rocketry'/>
      <Card title="Satellite and Data" url='/dashboard/classifications/senior/satellite-and-data'/>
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
