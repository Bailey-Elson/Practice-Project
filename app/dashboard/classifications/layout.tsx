import { Suspense } from 'react';
import { ClassificationsCardsSkeleton } from '@/app/ui/skeletons';
import CardWrapper from '@/app/ui/classifications/cards';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Suspense fallback={<ClassificationsCardsSkeleton />}>
                <CardWrapper />
            </Suspense>
        </div>
        <div className="mt-4">
            {children}
        </div>
    </div>
  );
}