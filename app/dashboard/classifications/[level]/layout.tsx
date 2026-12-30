import { Suspense } from 'react';
import { ClassificationsCardsSkeleton } from '@/app/ui/skeletons';
import FirstClassCardWrapper from '@/app/ui/classifications/first-class/cards';
import LeadingCardWrapper from '@/app/ui/classifications/leading/cards';
import SeniorCardWrapper from '@/app/ui/classifications/senior/cards';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const title = level.replaceAll("-", " ");  
  
  return (
    <div>
      <div className='justify-center'>
        <p className='capitalize text-center title break-above'>{title}</p>
      </div>
      <div
        className={`grid gap-6 sm:grid-cols-2 ${
          level === "first-class"
            ? "lg:grid-cols-4"
            : level === "leading"
              ? "lg:grid-cols-3"
              : "lg:grid-cols-6"
        }`}
      >
            <Suspense fallback={<ClassificationsCardsSkeleton />}>
              {level === "first-class" && <FirstClassCardWrapper />}
              {level === "leading" && <LeadingCardWrapper />}
              {level === "senior" && <SeniorCardWrapper />}
            </Suspense>
        </div>
        <div className="mt-4">
            {children}
        </div>
    </div>
  );
}