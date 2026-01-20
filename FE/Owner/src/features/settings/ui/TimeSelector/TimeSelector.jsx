import './TimeSelector.css';

function TimeSelector({ label, startTime, endTime, onStartChange, onEndChange }) {
  return (
    <div className="time-selector">
      <span className="time-selector-label">{label}</span>
      <div className="time-selector-inputs">
        <select
          className="time-selector-select"
          value={startTime}
          onChange={(e) => onStartChange(e.target.value)}
        >
          {generateTimeOptions()}
        </select>
        <span className="time-selector-separator">~</span>
        <select
          className="time-selector-select"
          value={endTime}
          onChange={(e) => onEndChange(e.target.value)}
        >
          {generateTimeOptions()}
        </select>
      </div>
    </div>
  );
}

function generateTimeOptions() {
  const options = [];
  for (let hour = 0; hour < 24; hour++) {
    const time = `${hour.toString().padStart(2, '0')}:00`;
    options.push(
      <option key={time} value={time}>
        {time}
      </option>
    );
  }
  return options;
}

export default TimeSelector;
