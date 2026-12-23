import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

const pages = {
  booking: 'Đặt phòng',
  rooms: 'Phòng họp',
  'my-bookings': 'Lịch của tôi',
};

function currentPage() {
  const hash = window.location.hash.slice(1);
  return Object.hasOwn(pages, hash) ? hash : 'booking';
}

function App() {
  const [page, setPage] = useState(currentPage);
  const [date, setDate] = useState('2026-12-14');
  const [selection, setSelection] = useState();

  useEffect(() => {
    const navigate = () => setPage(currentPage());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  function chooseRoom(roomId) {
    setSelection({roomId, date});
    window.location.hash = 'booking';
  }

  function rememberBooking(booking) {
    setSelection(booking);
    setDate(booking.date);
  }

  return (
    <>
      <header>
        <div className="container bar">
          <strong>Đặt phòng họp</strong>
          <nav aria-label="Điều hướng chính">
            {Object.entries(pages).map(([key, label]) => (
              <a key={key} href={`#${key}`} aria-current={key === page ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main className="container">
        <h1>{page === 'booking' ? 'Đặt phòng họp' : pages[page]}</h1>
        {page === 'booking' && <BookingForm selection={selection} onBooked={rememberBooking} />}
        {page === 'rooms' && <Rooms date={date} onDateChange={setDate} onBook={chooseRoom} />}
        {page === 'my-bookings' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
