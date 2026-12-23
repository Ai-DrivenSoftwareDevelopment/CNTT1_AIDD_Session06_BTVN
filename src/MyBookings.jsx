import {useRef, useState} from 'react';
import {request, useList} from './api.js';
import {formatDate} from './DateField.jsx';

function Details({booking}) {
  return (
    <>
      <p>{booking.room}</p>
      <p>{formatDate(booking.date)} · <span className="time">{booking.start_time}–{booking.end_time}</span></p>
    </>
  );
}

export default function MyBookings() {
  const {items: bookings, setItems, error} = useList('/api/bookings/mine');
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const [pending, setPending] = useState(false);
  const [cancelError, setCancelError] = useState('');

  function confirmCancel(booking) {
    setSelected(booking);
    setCancelError('');
    dialog.current.showModal();
  }

  async function cancelBooking() {
    setPending(true);
    try {
      await request(`/api/bookings/${selected.id}/cancel`, {method: 'POST'});
      setItems(bookings.map((item) => item.id === selected.id ? {...item, cancelled: true} : item));
      dialog.current?.close();
    } catch {
      setCancelError('Không thể hủy lịch. Vui lòng thử lại.');
    } finally {
      setPending(false);
    }
  }

  if (!bookings) return <p role="status">{error || 'Đang tải lịch…'}</p>;
  if (!bookings.length) return <p>Bạn chưa đặt lịch họp nào.</p>;

  return (
    <>
      <div className="cards">
        {bookings.map((booking) => (
          <article key={booking.id} className="card">
            <h2>{booking.title}</h2>
            <Details booking={booking} />
            <span className={booking.cancelled ? 'badge cancelled' : 'badge'}>
              {booking.cancelled ? 'Đã hủy' : 'Đã đặt'}
            </span>
            {!booking.cancelled && (
              <footer>
                <button className="outline" onClick={() => confirmCancel(booking)}>Hủy lịch</button>
              </footer>
            )}
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="confirm-title"
        closedby={pending ? 'none' : 'any'}
        onClose={() => setSelected(null)}
        onCancel={(event) => {
          if (pending) event.preventDefault();
        }}
      >
        <h2 id="confirm-title">Hủy lịch họp?</h2>
        {selected && (
          <>
            <strong>{selected.title}</strong>
            <Details booking={selected} />
          </>
        )}
        {cancelError && <p role="alert">{cancelError}</p>}
        <footer>
          <button className="secondary" disabled={pending} onClick={() => dialog.current.close()}>Giữ lịch</button>
          <button disabled={pending} onClick={cancelBooking}>{pending ? 'Đang hủy…' : 'Xác nhận hủy'}</button>
        </footer>
      </dialog>
    </>
  );
}
