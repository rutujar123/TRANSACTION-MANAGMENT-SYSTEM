

import React from "react";

const TransactionTable = ({ transactions }) => {
  const getStatusClass = (status) =>
    `status-badge status-${status.toLowerCase()}`;

  const getQueryStatusClass = (status) =>
    `status-badge query-${status.toLowerCase()}`;

  return (
    <div className="table-wrapper">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Raised By</th>
            <th>Movino Order ID</th>
            <th>Transaction Date</th>
            <th>Transaction Amount</th>
            <th>Movino Status</th>
            <th>Query Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions && transactions.length > 0 ? (
            // transactions.map((t) => (
            //   <tr key={t.id} className="table-row">
            transactions.map((t, index) => (
  <tr key={`${t.movinoOrderId}-${index}`}>
                <td>{t.raisedByMerchantId}</td>
                <td>{t.movinoOrderId}</td>
                <td>{t.transactionDatetime}</td>
                <td className="amount">
                  ₹{Number(t.transactionAmount).toFixed(2)}
                </td>
                <td>
                  <span className={getStatusClass(t.movinoStatus)}>
                    {t.movinoStatus}
                  </span>
                </td>
                <td>
                  <span
                    className={getQueryStatusClass(
                      t.queryStatus || "PENDING"
                    )}
                  >
                    {t.queryStatus || "PENDING"}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;


