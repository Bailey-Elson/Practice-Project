import { fetchClassificationsTracking } from '@/app/lib/data';

export default async function ClassificationsTable({
  level,
  lesson,
}: {
  level: string;
  lesson: string;
}) {
  const cadets = await fetchClassificationsTracking(level, lesson);

  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  Cadet
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p1
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p2
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p3
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p4
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p5
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p6
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  p7
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {cadets?.map((cadet) => (
                <tr
                  key={cadet.id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                      <p>{cadet.firstname} {cadet.lastname}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p1}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p2}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p3}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p4}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p5}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p6}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.p7}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
