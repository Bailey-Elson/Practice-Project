import { fetchClassificationsTracking } from '@/app/lib/data';
import BooleanCell from './boolean-cell';

export default async function ClassificationsTable({
  level,
  lesson,
}: {
  level: string;
  lesson: string;
}) {
  const cadets = await fetchClassificationsTracking(level, lesson);

  // Dynamically find all p columns (p1, p2, p3, etc.)
  type PColumn = `p${number}`;

  const pColumns: PColumn[] = cadets?.length
  ? (Object.keys(cadets[0]).filter((key) =>
      /^(p\d+|ch\d+|sec\d+|lo\d+|les\d+)$/.test(key)
    ) as PColumn[]).sort((a, b) => {
      const getNumber = (key: string) => Number(key.match(/\d+$/)?.[0]);
      return a.localeCompare(b, undefined, { numeric: true });
    })
  : [];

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

                {pColumns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-3 py-5 font-medium uppercase"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="bg-white">
              {cadets?.map((cadet) => (
                <tr
                  key={cadet.cadet_id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                      <p>
                        {cadet.firstname} {cadet.lastname}
                      </p>
                    </div>
                  </td>

                  {pColumns.map((column) => (
                    <td key={column} className="whitespace-nowrap px-3 py-3">
                      <BooleanCell level={level} lesson={lesson} cadet_id={cadet.cadet_id} value={cadet[column]} column={column} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}