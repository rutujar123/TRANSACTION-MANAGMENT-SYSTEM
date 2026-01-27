

import { useEffect, useState } from "react";
import Header from "./Header";
import Filters from "./Filters";
import DashboardTable from "./DashboardTable";
import { exportToExcel } from "../utils/excelExport";

export default function SupportDashboard() {

  const [tickets, setTickets] = useState([]);          
  const [merchantId, setMerchantId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🔴 1️⃣ API CALL useEffect — THIS WAS MISSING
  useEffect(() => {
    fetch("http://192.168.0.133:8080/support/tickets")
      .then((res) => res.json())
      .then((data) => {
        console.log("API response =", data);   // 👈 MUST SEE ARRAY HERE
        setTickets(data);                     // 👈 FIL
      })
      .catch((err) => {
        console.error("API ERROR =", err);
      });
  }, []);

  // 🔴 2️⃣ FILTER useEffect — YOUR EXISTING LOGIC
  useEffect(() => {
    let data = Array.isArray(tickets) ? tickets : [];

    if (merchantId) {
      data = data.filter((item) =>
        String(item.merchantId || "")
          .toLowerCase()
          .includes(merchantId.toLowerCase())
      );
    }

   

    if (fromDate && toDate) {
  data = data.filter((item) => {
    const itemDate = item.transactionDatetime?.split("T")[0];  // 👈 FIXED FIELD NAME
    return itemDate >= fromDate && itemDate <= toDate;
  });
}


    data = [...data].sort((a, b) => {
      return new Date(b.transactionDateTime) - new Date(a.transactionDateTime);
    });

//     data = [...data].sort((a, b) => {
//   return new Date(b.transactionDatetime) - new Date(a.transactionDatetime);
// });


    setFilteredData(data);
  }, [merchantId, fromDate, toDate, tickets]);

  /* =========================
     DOWNLOAD FILTERED DATA
  ========================== */
  const handleDownload = () => {
    if (filteredData.length === 0) {
      alert("Selected filter मध्ये data नाही");
      return;
    }

    exportToExcel(filteredData, "Support_Tickets_Filtered");
  };

  /* 🔑 LOGIN HANDLERS */
  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <div className="support-dashboard">
      <Header
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <div className="dashboard-body">
        <div className="dashboard-card">
          <Filters
            merchantId={merchantId}
            setMerchantId={setMerchantId}
            fromDate={fromDate}
            setFromDate={setFromDate}
            toDate={toDate}
            setToDate={setToDate}
            onDownload={handleDownload}
          />

          <DashboardTable data={filteredData} />
        </div>
      </div>
    </div>
  );
}
