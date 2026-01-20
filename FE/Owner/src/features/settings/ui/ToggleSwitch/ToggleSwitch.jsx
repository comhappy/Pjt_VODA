import './ToggleSwitch.css';

function ToggleSwitch({ label, description, checked, onChange }) {
  return (
    <div className="toggle-switch">
      <div className="toggle-switch-info">
        <span className="toggle-switch-label">{label}</span>
        {description && (
          <span className="toggle-switch-description">{description}</span>
        )}
      </div>
      <button
        type="button"
        className={`toggle-switch-button ${checked ? 'active' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-switch-knob" />
      </button>
    </div>
  );
}

export default ToggleSwitch;
