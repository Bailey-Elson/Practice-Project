import { fetchNotifications } from '@/app/lib/data';

export default async function NotificationsTable() {
  const notifications = await fetchNotifications();

  return (
    <div className="space-y-4 mt-6">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="rounded-xl bg-blue-100 p-4 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-blue-950">
            {notification.type}
            <span className="ml-2 text-sm font-normal text-blue-700">
              (Requested by: {notification.sentbyname})
            </span>
          </h3>

          <h4 className="mt-1 text-base font-medium text-blue-800">
            {notification.info}
          </h4>

          <p className="mt-2 text-sm text-blue-900">
            {notification.cadets}
          </p>
        </div>
      ))}
    </div>
  );
}