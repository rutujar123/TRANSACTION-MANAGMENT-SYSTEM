


import React, { useState, useEffect } from 'react';
import TransactionTable from './TransactionTable';
import TransactionForm from './TransactionForm';
import Filters from './Filters';
import Pagination from './Pagination';
import './dashboard.css';
import logo from '../logo-removebg-preview.png';
import DownloadExcel from "./DownloadExcel";

const merchant = JSON.parse(localStorage.getItem("merchant"));

const MerchantDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    status: '',
    searchOrderId: '',
    queryStatus: ''
  });

  const RECORDS_PER_PAGE = 10;

    // ✅ ADD THIS HERE
  const addTransactionInstant = (newTxn) => {
    setTransactions(prev => [newTxn, ...prev]);
    setFilteredTransactions(prev => [newTxn, ...prev]);
  };



  useEffect(() => {
  if (merchant?.merchantId) {
    refreshTickets();
  }
}, [merchant]);



  console.log("LOGGED MERCHANT:", merchant);

//   const refreshTickets = () => {
//   if (!merchant?.merchantId) return;

//   fetch(
//     `http://192.168.0.133:8080/merchant/tickets/by-merchant?merchantId=${merchant.merchantId}`
//   )
//     .then((res) => {
//       if (!res.ok) throw new Error("Failed to fetch tickets");
//       return res.json();
//     })
//     .then((data) => {
//       console.log("TICKETS FROM API:", data);
//       setTransactions(data);
//       setFilteredTransactions(data);
//     })
//     .catch((err) => {
//       console.error("FETCH ERROR:", err);
//     });
// };


  // ✅ Filters
  const refreshTickets = () => {
  if (!merchant?.merchantId) return;

  fetch("http://192.168.0.133:8080/merchant/tickets/dashboard", {
    headers: {
      "X-Merchant-Id": merchant.merchantId   // 🔥 IMPORTANT
    }
  })
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch tickets");
      return res.json();
    })
    .then((data) => {
      console.log("TICKETS FROM API:", data);
      setTransactions(data);
      setFilteredTransactions(data);
    })
    .catch((err) => {
      console.error("FETCH ERROR:", err);
    });
};

  
  useEffect(() => {
    let filtered = [...transactions];

    if (filters.fromDate) {
      filtered = filtered.filter(
        t => new Date(t.transactionDatetime) >= new Date(filters.fromDate)
      );
    }

    if (filters.toDate) {
      filtered = filtered.filter(
        t => new Date(t.transactionDatetime) <= new Date(filters.toDate)
      );
    }

    if (filters.status) {
      filtered = filtered.filter(t => t.movinoStatus === filters.status);
    }

    if (filters.searchOrderId) {
      filtered = filtered.filter(t =>
        t.movinoOrderId
          .toLowerCase()
          .includes(filters.searchOrderId.toLowerCase())
      );
    }

    if (filters.queryStatus) {
      filtered = filtered.filter(
        t => (t.queryStatus || "PENDING") === filters.queryStatus
      );
    }

    if (filters.raisedBy) {
  filtered = filtered.filter(t =>
    t.raisedByMerchantId
      ?.toLowerCase()
      .includes(filters.raisedBy.toLowerCase())
  );
}

    setFilteredTransactions(filtered);
    setCurrentPage(1);
  }, [filters, transactions]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / RECORDS_PER_PAGE);
  const startIndex = (currentPage - 1) * RECORDS_PER_PAGE;
  const endIndex = startIndex + RECORDS_PER_PAGE;
  const currentTransactions = filteredTransactions.slice(startIndex, endIndex);

  return (
    <div className="merchant-dashboard">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <div className="header-left">
            <img src={logo} className="dashboard-logo" />

            <div>
              <div className="dashboard-title-small">MERCHANT DASHBOARD</div>

              {merchant && (
                <div className="merchant-info">
                  {merchant.merchantName} • {merchant.merchantId}
                </div>
              )}
            </div>
          </div>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>

  
        <TransactionForm onAddTransaction={addTransactionInstant} />



        {/* Filters */}
        <Filters onFilterChange={handleFilterChange} filters={filters} />

        {/* Excel */}
        <div className="filter-actions-row">
          <div className="filter-actions-spacer"></div>
          <div className="excel-btn-wrapper">
            <DownloadExcel data={filteredTransactions} />
          </div>
        </div>

        {/* Results */}
        <div className="results-info">
          Showing {currentTransactions.length > 0 ? startIndex + 1 : 0} to{' '}
          {Math.min(endIndex, filteredTransactions.length)} of{' '}
          {filteredTransactions.length} transactions
        </div>

        {/* Table */}
        {currentTransactions.length > 0 ? (
          <TransactionTable transactions={currentTransactions} />
        ) : (
          <div className="no-data">No transactions found</div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default MerchantDashboard;


