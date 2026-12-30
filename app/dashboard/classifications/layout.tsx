import { Suspense } from 'react';
import { ClassificationsCardsSkeleton } from '@/app/ui/skeletons';
import CardWrapper from '@/app/ui/classifications/cards';
import { fetchClassificationCardData } from '@/app/lib/data';

export default async function Layout({ children }: { children: React.ReactNode }) {

  const {
    totalFirstClass,
    totalLeading,
    totalSenior,
    totalMaster
  } = await fetchClassificationCardData();

  return (
    <div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Suspense fallback={<ClassificationsCardsSkeleton />}>
                <CardWrapper 
                  totalFirstClass={totalFirstClass} 
                  totalLeading={totalLeading}
                  totalSenior={totalSenior}
                  totalMaster={totalMaster}
                />
            </Suspense>
        </div>
        <div className="mt-4">
            {children}
        </div>
    </div>
  );
}