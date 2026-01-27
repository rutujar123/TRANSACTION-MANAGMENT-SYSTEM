
// import { useState } from "react";
// import "./Auth.css";
// import logo from "../logo-removebg-preview.png";

// const Register = () => {
//   const [form, setForm] = useState({
//     merchant_id: "",
//     merchant_name: "",
//     email: "",
//     mobile_number: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const validate = () => {
//     const err = {};

//     if (!form.merchant_id.trim()) err.merchant_id = "Merchant ID required";
//     if (!form.merchant_name.trim()) err.merchant_name = "Merchant name required";
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
//       err.email = "Invalid email";
//     if (!/^[0-9]{10}$/.test(form.mobile_number))
//       err.mobile_number = "Invalid mobile number";
//     if (form.password.length < 6)
//       err.password = "Minimum 6 characters";
//     if (form.password !== form.confirmPassword)
//       err.confirmPassword = "Passwords do not match";

//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   if (!validate()) return;

//   //   alert("Merchant registered successfully");
//   //   window.location.href = "/";
//   // };
//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   if (!validate()) return;

//   try {
//     const res = await fetch("http://192.168.0.133:8080/api/auth/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         merchantId: form.merchant_id,
//         merchantName: form.merchant_name,
//         email: form.email,
//         mobileNumber: form.mobile_number,
//         password: form.password
//       })
//     });

//     if (!res.ok) {
//       throw new Error("Registration failed");
//     }

//     alert("Merchant registered successfully");
//     window.location.href = "/";

//   } catch (err) {
//     alert("Backend not reachable or error occurred");
//   }
// };


//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <img src={logo} alt="Logo" className="auth-logo" />

//         <h2>Merchant Registration</h2>
//         <p className="auth-subtitle">Create your merchant account</p>

//         <form onSubmit={handleSubmit}>
//           {[
//             ["merchant_id", "Merchant ID"],
//             ["merchant_name", "Merchant Name"],
//             ["email", "Email"],
//             ["mobile_number", "Mobile Number"]
//           ].map(([name, label]) => (
//             <div key={name}>
//               <div className="field">
//                 <input
//                   name={name}
//                   value={form[name]}
//                   onChange={handleChange}
//                 />
//                 <label>{label}</label>
//               </div>
//               {errors[name] && (
//                 <small className="error">{errors[name]}</small>
//               )}
//             </div>
//           ))}

//           {/* Password */}
//           <div className="field">
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//             />
//             <label>Password</label>

//             <span
//               className="password-toggle"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? (
//                 /* eye-off */
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M1 1l22 22" />
//                   <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94" />
//                   <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.82 21.82 0 0 1-2.38 3.88" />
//                   <path d="M14.12 14.12a3 3 0 0 1-4.24-4.24" />
//                 </svg>
//               ) : (
//                 /* eye */
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                   <circle cx="12" cy="12" r="3" />
//                 </svg>
//               )}
//             </span>
//           </div>
//           {errors.password && (
//             <small className="error">{errors.password}</small>
//           )}

//           {/* Confirm Password */}
//           <div className="field">
//             <input
//               type={showConfirmPassword ? "text" : "password"}
//               name="confirmPassword"
//               value={form.confirmPassword}
//               onChange={handleChange}
//             />
//             <label>Confirm Password</label>

//             <span
//               className="password-toggle"
//               onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//             >
//               {showConfirmPassword ? (
//                 /* eye-off */
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M1 1l22 22" />
//                   <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94" />
//                   <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.82 21.82 0 0 1-2.38 3.88" />
//                   <path d="M14.12 14.12a3 3 0 0 1-4.24-4.24" />
//                 </svg>
//               ) : (
//                 /* eye */
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                   <circle cx="12" cy="12" r="3" />
//                 </svg>
//               )}
//             </span>
//           </div>
//           {errors.confirmPassword && (
//             <small className="error">{errors.confirmPassword}</small>
//           )}

//           <button type="submit">Register</button>
//         </form>

//         <div className="auth-footer">
//           <a href="/">Back to Login</a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;



import { useState } from "react";
import "./Auth.css";
import logo from "../logo-removebg-preview.png";

const Register = () => {
  const [form, setForm] = useState({
    merchant_id: "",
    merchant_name: "",
    email: "",
    mobile_number: "",
    password: "",
    confirmPassword: "",
    role: "MERCHANT" // 👈 hidden role
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const err = {};

    if (!form.merchant_id.trim()) err.merchant_id = "Merchant ID required";
    if (!form.merchant_name.trim()) err.merchant_name = "Merchant name required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Invalid email";
    if (!/^[0-9]{10}$/.test(form.mobile_number))
      err.mobile_number = "Invalid mobile number";
    if (form.password.length < 6)
      err.password = "Minimum 6 characters";
    if (form.password !== form.confirmPassword)
      err.confirmPassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch(
        "http://192.168.0.133:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            merchantId: form.merchant_id,
            merchantName: form.merchant_name,
            email: form.email,
            mobileNumber: form.mobile_number,
            password: form.password,
            role: form.role // 👈 sent but hidden
          })
        }
      );

      if (!res.ok) {
        throw new Error("Registration failed");
      }

      alert("Merchant registered successfully");
      window.location.href = "/";

    } catch (err) {
      alert("Backend error or server not reachable");
      console.error(err);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <img src={logo} alt="Logo" className="auth-logo" />

        <h2>Merchant Registration</h2>
        <p className="auth-subtitle">Create your merchant account</p>

        <form onSubmit={handleSubmit}>
          {[
            ["merchant_id", "Merchant ID"],
            ["merchant_name", "Merchant Name"],
            ["email", "Email"],
            ["mobile_number", "Mobile Number"]
          ].map(([name, label]) => (
            <div key={name}>
              <div className="field">
                <input
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                />
                <label>{label}</label>
              </div>
              {errors[name] && (
                <small className="error">{errors[name]}</small>
              )}
            </div>
          ))}

          {/* Password */}
          <div className="field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <label>Password</label>

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && (
            <small className="error">{errors.password}</small>
          )}

          {/* Confirm Password */}
          <div className="field">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <label>Confirm Password</label>

            <span
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.confirmPassword && (
            <small className="error">{errors.confirmPassword}</small>
          )}

          <button type="submit">Register</button>
        </form>

        <div className="auth-footer">
          <a href="/">Back to Login</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
