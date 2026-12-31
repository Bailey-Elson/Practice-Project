import { Metadata } from 'next';
import Table from '@/app/ui/new-intake/table';
import { Suspense } from 'react';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';

export const metadata: Metadata = {
    title: 'New Intake',
  };

export default function Page() {
  return (
    <div>
      <div className="flex w-full items-center justify-between">
        <h1 className='text-2xl'>New Intake</h1>
      </div>
      <div>
        <Suspense fallback={<InvoicesTableSkeleton />}>
          <Table />
        </Suspense>
      </div>
    </div>
  )
}