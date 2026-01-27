import * as XLSX from "xlsx";

const DownloadExcel = ({ data }) => {
  const handleDownload = () => {
    if (!data || data.length === 0) {
      alert("No data available to download");
      return;
    }

    // Format data for Excel
    const formattedData = data.map((item, index) => ({
      "Sr No": index + 1,
      "Merchant ID": item.merchantId,
      "Movino Order ID": item.movinoOrderId,
      "Transaction Date": item.transactionDate,
      "Transaction Amount": item.transactionAmount,
      "Movino Status": item.movinoStatus,
      "Query Status": item.queryStatus || "PENDING"
    }));

    // Create worksheet & workbook
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

    // Download file
    XLSX.writeFile(workbook, "merchant_transactions.xlsx");
  };

  return (
    <button className="excel-btn" onClick={handleDownload}>
      Download Excel
    </button>
  );
};

export default DownloadExcel;
