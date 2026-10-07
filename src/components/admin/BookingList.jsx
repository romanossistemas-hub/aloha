'use client';

import { SOURCE, formatDateTime, formatMoney, formatPlainDate } from '@/lib/admin/format';
import { Empty, StatusBadge } from './ui';

export default function BookingList({ bookings, onOpen, showTherapist = true, compact = false, empty = 'Nenhum agendamento.' }) {
  if (!bookings.length) return <Empty>{empty}</Empty>;
  const layout = compact ? 'grid-cols-[1fr_auto] [&>*:nth-child(2)]:col-span-2 [&>*:nth-child(2)]:row-start-2' : 'sm:grid-cols-[11rem_1fr_auto] sm:items-center';

  return (
    <ul className="adm-card divide-y divide-mata-900/5 overflow-hidden">
      {bookings.map((booking) => (
        <li key={booking.id}>
          <button
            type="button"
            onClick={() => onOpen(booking)}
            className={`grid w-full gap-x-4 gap-y-1 px-4 py-3 text-left text-sm transition-colors hover:bg-areia-50 ${layout}`}
          >
            <span className="font-medium text-mata-900">
              {booking.starts_at ? (
                formatDateTime(booking.starts_at)
              ) : (
                <span className="text-pedra-700">
                  Pediu {formatPlainDate(booking.requested_date)}
                  {booking.requested_period ? ` · ${booking.requested_period}` : ''}
                </span>
              )}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{booking.client?.name || 'Cliente'}</span>
              <span className="block truncate text-xs text-pedra-700">
                {[showTherapist && booking.therapist?.name, SOURCE[booking.source], booking.client?.phone].filter(Boolean).join(' · ')}
              </span>
            </span>
            <span className="flex items-center gap-3 sm:justify-end">
              {booking.deposit_amount != null && (
                <span className={`text-xs ${booking.deposit_paid_at ? 'text-emerald-800' : 'text-pedra-700'}`}>
                  Sinal {formatMoney(booking.deposit_amount)}
                  {booking.deposit_paid_at ? ' ✓' : ''}
                </span>
              )}
              <StatusBadge status={booking.status} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
