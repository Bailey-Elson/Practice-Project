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
      <div className='justify-center'>
        <p className='capitalize text-center sub-title'>New Intake</p>
      </div>
      <div>
        <Suspense fallback={<InvoicesTableSkeleton />}>
          <Table />
        </Suspense>
      </div>
    </div>
  )
}