import { fetchFilteredCadets } from '@/app/lib/data';

export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const cadets = await fetchFilteredCadets(query, currentPage);

  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <div className="md:hidden">
            {cadets?.map((cadet) => (
              <div
                key={cadet.id}
                className="mb-2 w-full rounded-md bg-white p-4"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="mb-2 flex items-center">
                      <p>{cadet.firstname} {cadet.lastname}</p>
                    </div>
                    <p className="text-sm text-gray-500">{cadet.cin}</p>
                    <p className="text-sm text-gray-500">{cadet.rank}</p>
                    <p className="text-sm text-gray-500">{cadet.classification}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  Cadet
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  CIN
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Rank
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Classification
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
                    {cadet.cin}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.rank}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cadet.classification}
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
