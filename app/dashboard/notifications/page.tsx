import { Metadata } from 'next';
import NotificationsTable from './../../ui/notifications/table';
import { Suspense } from 'react';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';

export const metadata: Metadata = {
    title: 'New Intake',
  };

export default async function Page() {

  return (
    <div>
      <div className="flex w-full items-center justify-between">
        <h1 className='text-2xl'>Notifications</h1>
      </div>
      <div>
        <Suspense fallback={<InvoicesTableSkeleton />}>
          <NotificationsTable />
        </Suspense>
      </div>
    </div>
  )
}