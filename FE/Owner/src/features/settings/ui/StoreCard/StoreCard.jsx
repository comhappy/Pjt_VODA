import './StoreCard.css';

function StoreCard({ name, address, onDelete }) {
  return (
    <div className="store-card">
      <div className="store-card-info">
        <span className="store-card-name">{name}</span>
        <span className="store-card-address">{address}</span>
      </div>
      <button className="store-card-delete" onClick={onDelete}>
        ×
      </button>
    </div>
  );
}

export default StoreCard;
