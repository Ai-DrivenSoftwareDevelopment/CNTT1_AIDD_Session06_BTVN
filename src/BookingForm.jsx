import {useState} from 'react';
import {request, useList} from './api.js';
import DateField from './DateField.jsx';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({selection, onBooked}) {
  const {items: rooms, error} = useList('/api/rooms');
  const [form, setForm] = useState({...empty, ...selection});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  function update(name, value) {
    setMessage('');
    setForm({...form, [name]: value});
  }
  const field = (name) => ({value: form[name], onChange: (event) => update(name, event.target.value)});

  const submit = async (event) => {
    event.preventDefault();
    setPending(true);
    try {
      await request('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
      onBooked({roomId: form.roomId, date: form.date});
      setMessage('Đã đặt phòng');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setPending(false);
    }
  };

  if (!rooms) return <p role="status">{error || 'Đang tải phòng họp…'}</p>;

  return (
    <form className="card" onSubmit={submit}>
      <label>Phòng
        <select {...field('roomId')}>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      <label>Nội dung <input required {...field('title')} /></label>
      <label>Ngày <DateField value={form.date} onChange={(date) => update('date', date)} /></label>
      <div className="hours">
        <label>Từ <input required type="time" {...field('startTime')} /></label>
        <label>Đến <input required type="time" {...field('endTime')} /></label>
      </div>
      <button disabled={pending || !rooms.length}>{pending ? 'Đang đặt…' : 'Đặt phòng'}</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
