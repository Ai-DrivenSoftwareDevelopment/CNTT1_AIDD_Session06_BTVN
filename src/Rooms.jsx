import {useList} from './api.js';
import DateField from './DateField.jsx';

export default function Rooms({date, onDateChange, onBook}) {
  const {items: rooms, error} = useList(`/api/rooms?date=${date}`);

  return (
    <>
      <label className="date-filter">
        Ngày
        <DateField value={date} onChange={onDateChange} />
      </label>
      {!rooms && <p role="status">{error || 'Đang tải phòng họp…'}</p>}
      {rooms?.length === 0 && <p>Chưa có phòng họp.</p>}
      <div className="cards">
        {rooms?.map((room) => (
          <article className="card" key={room.id}>
            <h2>{room.name}</h2>
            <p>Sức chứa: {room.capacity} người</p>
            {room.slots.length === 0 ? <p>Còn trống cả ngày</p> : room.slots.map((slot) => (
              <p key={slot.start_time}>{slot.start_time}–{slot.end_time} đã đặt</p>
            ))}
            <footer>
              <button onClick={() => onBook(room.id)}>Đặt phòng này</button>
            </footer>
          </article>
        ))}
      </div>
    </>
  );
}
