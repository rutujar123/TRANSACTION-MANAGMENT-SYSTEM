import "./Filters.css";

export default function Filters({
  merchantId,
  setMerchantId,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  onDownload
}) {
  const handleReset = () => {
    setMerchantId("");
    setFromDate("");
    setToDate("");n
  };

  return (
    <div className="filters-bar">
      <div className="filters-left">
        <div className="filter-item">
          <label>From</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        <div className="filter-item">
          <label>To</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>

        <div className="filter-item">
          <label>Merchant</label>
          <input
            type="text"
            placeholder="M001"
            value={merchantId}
            onChange={(e) => setMerchantId(e.target.value)}
          />
        </div>
      </div>

      <div className="filters-right">
        <button className="btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button className="btn-download" onClick={onDownload}>
          Download Exel
        </button>
      </div>
    </div>
  );
}