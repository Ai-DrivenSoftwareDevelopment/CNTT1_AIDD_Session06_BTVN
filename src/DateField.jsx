export function formatDate(date) {
  return date.split('-').reverse().join('/');
}

export default function DateField({value, onChange}) {
  return (
    <span className="date-field">
      <span aria-hidden="true">{formatDate(value)}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 10h18" />
      </svg>
      <input
        type="date"
        required
        value={value}
        onKeyDown={(event) => {
          if ((event.key === 'Enter' || event.key === ' ') && event.currentTarget.showPicker) {
            event.preventDefault();
            event.currentTarget.showPicker();
          }
        }}
        onChange={(event) => {
          if (event.target.value) onChange(event.target.value);
        }}
      />
    </span>
  );
}
