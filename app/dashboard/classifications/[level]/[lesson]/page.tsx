import { Metadata } from 'next';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import Table from '@/app/ui/classifications/table';

export const metadata: Metadata = {
    title: 'Classifications',
  };

export default async function Page(props: { params: Promise<{ level: string, lesson:string }> }) {
  const params = await props.params;
  const level = params.level; 
  const lesson = params.lesson;
  const title = level.replaceAll("-"," ")
  const subtitle = lesson.replaceAll("-"," ")


 
  return (
    <div>
      <div className='justify-center'>
        <p className='capitalize text-center title break-above'>{title}</p>
        <p className='capitalize text-center sub-title'>{subtitle}</p>
      </div>
      <div>
        <Suspense key={level + lesson} fallback={<InvoicesTableSkeleton />}>
          <Table level={level} lesson={lesson} />
        </Suspense>
      </div>
    </div>
  )
}