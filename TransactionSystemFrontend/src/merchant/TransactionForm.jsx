

// import React, { useState, useRef } from "react";

// const TransactionForm = () => {
//   const merchant = JSON.parse(localStorage.getItem("merchant"));

//   const [formData, setFormData] = useState({
//     merchantId: "",
//     movinoOrderId: "",
//     transactionDatetime: "",
//     transactionAmount: "",
//     movinoStatus: "PENDING",
//     screenshot: null
//   });

//   const [errors, setErrors] = useState({});
//   const fileInputRef = useRef(null);

//   const validateForm = () => {
//     const e = {};

//     if (!formData.merchantId.trim())
//       e.merchantId = "Merchant ID is required";

//     if (!formData.movinoOrderId.trim())
//       e.movinoOrderId = "Movino Order ID is required";

//     if (!formData.transactionDatetime)
//       e.transactionDatetime = "Transaction Date & Time is required";

//     if (!formData.transactionAmount || Number(formData.transactionAmount) <= 0)
//       e.transactionAmount = "Valid transaction amount is required";

//     // 🔥 IMPORTANT: screenshot mandatory
//     if (!formData.screenshot)
//       e.screenshot = "Transaction screenshot is required";

//     return e;
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((p) => ({ ...p, [name]: value }));
//     if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
//   };

//   const handleScreenshotUpload = (e) => {
//     setFormData((p) => ({ ...p, screenshot: e.target.files[0] }));
//     if (errors.screenshot) {
//       setErrors((p) => ({ ...p, screenshot: "" }));
//     }
//   };

  
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!merchant?.merchantId) {
//     alert("Login merchant missing");
//     return;
//   }

//   const newErrors = validateForm();
//   if (Object.keys(newErrors).length > 0) {
//     setErrors(newErrors);
//     return;
//   }

//   try {
    

//     const fd = new FormData();

// fd.append("actingMerchantId", formData.merchantId);
// fd.append("movinoOrderId", formData.movinoOrderId);
// fd.append("transactionDatetime", formData.transactionDatetime + ":00");

// // 🔥 SEND BOTH (controller vs service safe)
// fd.append("amount", formData.transactionAmount);
// fd.append("transactionAmount", formData.transactionAmount);

// fd.append("movinoStatus", formData.movinoStatus);
// fd.append("screenshot", formData.screenshot);

// const res = await fetch(
//   "http://192.168.0.133:8080/merchant/transaction",
//   {
//     method: "POST",
//     headers: {
//       merchantId: merchant.merchantId,
//       "X-Merchant-Id": merchant.merchantId
//     },
//     body: fd
//   }
// );


//     if (!res.ok) {
//       console.log("STATUS:", res.status);
//       throw new Error("Failed to submit transaction");
//     }

//     alert("✅ Query raised successfully");
//     resetForm();
//   } catch (err) {
//     console.error(err);
//     alert("Server error");
//   }
// };


//   const resetForm = () => {
//     setFormData({
//       merchantId: "",
//       movinoOrderId: "",
//       transactionDatetime: "",
//       transactionAmount: "",
//       movinoStatus: "PENDING",
//       screenshot: null
//     });
//     setErrors({});
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   return (
//     <div className="transaction-form-container">
//       <h2 className="form-title">Add New Transaction</h2>

//       <form className="transaction-form" onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label className="form-label">Merchant ID *</label>
//           <input
//             type="text"
//             name="merchantId"
//             className={`form-input ${errors.merchantId ? "input-error" : ""}`}
//             value={formData.merchantId}
//             onChange={handleInputChange}
//           />
//           {errors.merchantId && (
//             <span className="error-message">{errors.merchantId}</span>
//           )}
//         </div>

//         <div className="form-group">
//           <label className="form-label">Movino Order ID *</label>
//           <input
//             type="text"
//             name="movinoOrderId"
//             className={`form-input ${errors.movinoOrderId ? "input-error" : ""}`}
//             value={formData.movinoOrderId}
//             onChange={handleInputChange}
//           />
//         </div>

//         <div className="form-group">
//           <label className="form-label">Transaction Date & Time *</label>
//           <input
//             type="datetime-local"
//             name="transactionDatetime"
//             className={`form-input ${
//               errors.transactionDatetime ? "input-error" : ""
//             }`}
//             value={formData.transactionDatetime}
//             onChange={handleInputChange}
//           />
//         </div>

//         <div className="form-group">
//           <label className="form-label">Transaction Amount (₹) *</label>
//           <input
//             type="number"
//             name="transactionAmount"
//             className={`form-input ${
//               errors.transactionAmount ? "input-error" : ""
//             }`}
//             value={formData.transactionAmount}
//             onChange={handleInputChange}
//           />
//         </div>

//         <div className="form-group">
//           <label className="form-label">Movino Status</label>
//           <select
//             name="movinoStatus"
//             className="form-input"
//             value={formData.movinoStatus}
//             onChange={handleInputChange}
//           >
//             <option value="FAILED">FAILED</option>
//             <option value="PENDING">PENDING</option>
//             <option value="EXPIRED">EXPIRED</option>
//           </select>
//         </div>

//         <div className="form-group">
//           <label className="form-label">Transaction Screenshot *</label>
//           <input
//             type="file"
//             className={`form-input ${errors.screenshot ? "input-error" : ""}`}
//             accept="image/*"
//             ref={fileInputRef}
//             onChange={handleScreenshotUpload}
//           />
//           {errors.screenshot && (
//             <span className="error-message">{errors.screenshot}</span>
//           )}
//         </div>

//         <div className="form-actions">
//           <button type="submit" className="btn btn-submit">
//             Raise Query
//           </button>
//           <button type="button" className="btn btn-reset" onClick={resetForm}>
//             Clear
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default TransactionForm;


import React, { useState, useRef } from "react";

const TransactionForm = () => {
  const merchant = JSON.parse(localStorage.getItem("merchant"));

  const [formData, setFormData] = useState({
    merchantId: "",
    movinoOrderId: "",
    transactionDatetime: "",
    transactionAmount: "",
    movinoStatus: "PENDING",
    screenshot: null
  });

  // 🔹 merchant dropdown states
  const [merchantOptions, setMerchantOptions] = useState([
    "M3456",
    "M3456-S1",
    "M3456-S2"
  ]);
  const [isCustomMerchant, setIsCustomMerchant] = useState(false);

  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  // ✅ validation
  const validateForm = () => {
    const e = {};

    if (!formData.merchantId.trim())
      e.merchantId = "Merchant ID is required";

    if (!formData.movinoOrderId.trim())
      e.movinoOrderId = "Movino Order ID is required";

    if (!formData.transactionDatetime)
      e.transactionDatetime = "Transaction Date & Time is required";

    if (!formData.transactionAmount || Number(formData.transactionAmount) <= 0)
      e.transactionAmount = "Valid transaction amount is required";

    if (!formData.screenshot)
      e.screenshot = "Transaction screenshot is required";

    return e;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleScreenshotUpload = (e) => {
    setFormData((p) => ({ ...p, screenshot: e.target.files[0] }));
    if (errors.screenshot) {
      setErrors((p) => ({ ...p, screenshot: "" }));
    }
  };

  // ✅ submit (UNCHANGED logic)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!merchant?.merchantId) {
      alert("Login merchant missing");
      return;
    }

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const fd = new FormData();

      fd.append("actingMerchantId", formData.merchantId);
      fd.append("movinoOrderId", formData.movinoOrderId);
      fd.append(
        "transactionDatetime",
        formData.transactionDatetime + ":00"
      );

      fd.append("amount", formData.transactionAmount);
      fd.append("transactionAmount", formData.transactionAmount);

      fd.append("movinoStatus", formData.movinoStatus);
      fd.append("screenshot", formData.screenshot);

      const res = await fetch(
        "http://192.168.0.133:8080/merchant/transaction",
        {
          method: "POST",
          headers: {
            merchantId: merchant.merchantId,
            "X-Merchant-Id": merchant.merchantId
          },
          body: fd
        }
      );

      if (!res.ok) {
        console.log("STATUS:", res.status);
        throw new Error("Failed to submit transaction");
      }

      alert("✅ Query raised successfully");
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const resetForm = () => {
    setFormData({
      merchantId: "",
      movinoOrderId: "",
      transactionDatetime: "",
      transactionAmount: "",
      movinoStatus: "PENDING",
      screenshot: null
    });
    setErrors({});
    setIsCustomMerchant(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="transaction-form-container">
      <h2 className="form-title">Add New Transaction</h2>

      <form className="transaction-form" onSubmit={handleSubmit}>

        {/* 🔥 Merchant ID DROPDOWN */}
        <div className="form-group">
          <label className="form-label">Merchant ID *</label>

          {!isCustomMerchant ? (
            <select
              className={`form-input ${errors.merchantId ? "input-error" : ""}`}
              value={formData.merchantId}
              onChange={(e) => {
                if (e.target.value === "ADD_NEW") {
                  setIsCustomMerchant(true);
                  setFormData((p) => ({ ...p, merchantId: "" }));
                } else {
                  setFormData((p) => ({
                    ...p,
                    merchantId: e.target.value
                  }));
                }
              }}
            >
              <option value="">Select Merchant</option>

              {merchantOptions.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}

              <option value="ADD_NEW">➕ Add Merchant</option>
            </select>
          ) : (
            <input
              type="text"
              name="merchantId"
              placeholder="Enter New Merchant ID"
              className={`form-input ${errors.merchantId ? "input-error" : ""}`}
              value={formData.merchantId}
              onChange={handleInputChange}
            />
          )}

          {errors.merchantId && (
            <span className="error-message">{errors.merchantId}</span>
          )}
        </div>

        {/* Movino Order ID */}
        <div className="form-group">
          <label className="form-label">Movino Order ID *</label>
          <input
            type="text"
            name="movinoOrderId"
            className={`form-input ${
              errors.movinoOrderId ? "input-error" : ""
            }`}
            value={formData.movinoOrderId}
            onChange={handleInputChange}
          />
        </div>

        {/* Transaction Date */}
        <div className="form-group">
          <label className="form-label">Transaction Date & Time *</label>
          <input
            type="datetime-local"
            name="transactionDatetime"
            className={`form-input ${
              errors.transactionDatetime ? "input-error" : ""
            }`}
            value={formData.transactionDatetime}
            onChange={handleInputChange}
          />
        </div>

        {/* Amount */}
        <div className="form-group">
          <label className="form-label">Transaction Amount (₹) *</label>
          <input
            type="number"
            name="transactionAmount"
            className={`form-input ${
              errors.transactionAmount ? "input-error" : ""
            }`}
            value={formData.transactionAmount}
            onChange={handleInputChange}
          />
        </div>

        {/* Status */}
        <div className="form-group">
          <label className="form-label">Movino Status</label>
          <select
            name="movinoStatus"
            className="form-input"
            value={formData.movinoStatus}
            onChange={handleInputChange}
          >
            <option value="FAILED">FAILED</option>
            <option value="PENDING">PENDING</option>
            <option value="EXPIRED">EXPIRED</option>
          </select>
        </div>

        {/* Screenshot */}
        <div className="form-group">
          <label className="form-label">Transaction Screenshot *</label>
          <input
            type="file"
            className={`form-input ${errors.screenshot ? "input-error" : ""}`}
            accept="image/*"
            ref={fileInputRef}
            onChange={handleScreenshotUpload}
          />
          {errors.screenshot && (
            <span className="error-message">{errors.screenshot}</span>
          )}
        </div>

        {/* Buttons */}
        <div className="form-actions">
          <button type="submit" className="btn btn-submit">
            Raise Query
          </button>
          <button type="button" className="btn btn-reset" onClick={resetForm}>
            Clear
          </button>
        </div>

      </form>
    </div>
  );
};

export default TransactionForm;
