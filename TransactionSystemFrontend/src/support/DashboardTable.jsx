

import "./DashboardTable.css";

export default function DashboardTable({ data }) {
  console.log("DashboardTable data =", data);




// const handleBankStatusChange = async (orderId, bankStatus) => {
//   try {
//     const res = await fetch(
//       `http://192.168.0.133:8080/support/tickets/${orderId}/bank-status?bankStatus=${bankStatus}`,
//       {
//         method: "PUT",
//       }
//     );

//     if (!res.ok) {
//       throw new Error("Update failed");
//     }

//     alert("Bank status updated");

    
//     window.location.reload();  

//   } catch (err) {
//     console.error("BANK STATUS UPDATE ERROR:", err);
//     alert("Failed to update bank status");
//   }
// };

const handleBankStatusChange = async (orderId, bankStatus) => {

  const confirmChange = window.confirm(
    `Are you sure you want to change Bank Status to "${bankStatus}"?`
  );

  if (!confirmChange) {
    return;
  }

  try {
    const res = await fetch(
      `http://192.168.0.133:8080/support/tickets/${orderId}/bank-status?bankStatus=${bankStatus}`,
      {
        method: "PUT",
      }
    );

    if (!res.ok) {
      throw new Error("Update failed");
    }

    alert("Bank status updated");
    window.location.reload();  

  } catch (err) {
    console.error("BANK STATUS UPDATE ERROR:", err);
    alert("Failed to update bank status");
  }
};


const handleMovinoStatusChange = async (orderId, movinoStatus) => {
  try {
    await fetch(
      `/movino-proxy/support/tickets/${orderId}/movino-status?movinoStatus=${movinoStatus}`,
      {
        method: "PUT",
      }
    );

    alert("Movino status updated");
  } catch (err) {
    console.error("MOVINO STATUS UPDATE ERROR:", err);
    alert("Failed to update movino status");
  }
};

  if (!data || data.length === 0) {
    return <p className="dashboard-empty">No data found</p>;
  }

  return (
    <div className="table-card">
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Merchant ID</th>
            <th>Movino Order ID</th>
            <th>Transaction Date</th>
            <th>Amount</th>
            <th>Movino Status</th>
            <th>Screenshot</th>
            <th>Bank Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.merchantId}</td>
              <td>{item.movinoOrderId}</td>
              <td>{item.transactionDatetime}</td>
              <td>₹ {item.transactionAmount}</td>

              {/* ✅ Movino Status Dropdown */}
              <td>
                <select
                  className="movino-status-select"
                  value={item.movinoStatus || "PENDING"}
                
   onChange={(e) =>
  handleBankStatusChange(
    item.id,             
    e.target.value
  )
}


                >
                  <option value="PENDING">PENDING</option>
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="FAILED">FAILED</option>
                  <option value="EXPIRED">EXPIRED</option>
                </select>
              </td>

              {/* Screenshot */}
              <td>
                {item.screenshotPath ? (
                  <a
                    href={`http://192.168.0.133:8080/support/screenshot/${item.screenshotPath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="view-link"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </td>

              {/* Bank Status */}
              <td>
                <select
                  className="bank-status-select"
                  value={item.bankStatus || "PENDING"}
                  onChange={(e) =>
                    handleBankStatusChange(
                      item.movinoOrderId,
                      e.target.value
                    )
                  }
                >
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="PENDING">PENDING</option>
                  <option value="FAILED">FAILED</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
