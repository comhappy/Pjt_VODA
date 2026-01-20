import './MessageInput.css';

function MessageInput({ label, value, onChange, placeholder }) {
  return (
    <div className="message-input">
      <label className="message-input-label">{label}</label>
      <input
        type="text"
        className="message-input-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default MessageInput;
