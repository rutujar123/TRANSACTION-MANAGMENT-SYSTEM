
import { useState } from "react";
import "./Auth.css";
import logo from "../logo-removebg-preview.png";

const Login = () => {
  const [form, setForm] = useState({
    merchantId: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const err = {};

    if (!form.merchantId.trim()) {
      err.merchantId = "Merchant ID is required";
    }

    if (!form.password) {
      err.password = "Password is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

 

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  // 🔹 SUPPORT → DUMMY LOGIN
  if (form.merchantId.toUpperCase().startsWith("SUP")) {
    localStorage.setItem(
      "support",
      JSON.stringify({
        merchantId: form.merchantId,
        role: "SUPPORT"
      })
    );
    window.location.href = "/support/dashboard";
    return;
  }

  try {
    const res = await fetch(
      "http://192.168.0.133:8080/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          merchantId: form.merchantId,
          password: form.password
        })
      }
    );

    if (!res.ok) {
      throw new Error("Invalid Merchant ID or Password");
    }

    const data = await res.text(); // ✅ STRING response

    if (!data.toLowerCase().includes("success")) {
      throw new Error("Invalid Merchant ID or Password");
    }

    // ✅ TEMP MERCHANT SESSION
    localStorage.setItem(
      "merchant",
      JSON.stringify({
        merchantId: form.merchantId,
        role: "MERCHANT"
      })
    );

    window.location.href = "/merchant/dashboard";

  } catch (err) {
    alert(err.message || "Login failed");
  }
};
// const handleLogin = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("http://192.168.0.133:8080/api/auth/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(form),
//     });
// const text = await res.text();
// console.log("RAW RESPONSE =", text);

//     if (!res.ok) {
//       alert("Invalid credentials");
//       return;
//     }

//     const data = await res.json();
//     console.log("LOGIN RESPONSE =", data);

//     // 🔐 Save auth data (token + role)
//     localStorage.setItem("auth", JSON.stringify(data));

//     // ✅ ROLE BASED REDIRECT (IMPORTANT)
//     if (data.role === "SUPPORT") {
//       window.location.replace("/support/dashboard");
//     } else if (data.role === "MERCHANT") {
//       window.location.replace("/merchant/dashboard");
//     } else {
//       alert("Unknown role");
//     }
//   } catch (err) {
//     console.error(err);
//     alert("Server error");
//   }
// };

// const handleLogin = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("http://192.168.0.133:8080/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     const text = await res.text();
//     console.log("RAW RESPONSE =", text);

//     if (!text.toLowerCase().includes("successful")) {
//       alert("Invalid credentials");
//       return;
//     }

//     // 🔥 ROLE DETECTION FROM TEXT
//     if (text.includes("SUPPORT")) {
//       window.location.replace("/support/dashboard");
//     } else if (text.includes("MERCHANT")) {
//       window.location.replace("/merchant/dashboard");
//     } else {
//       alert("Unknown role from server");
//     }

//   } catch (err) {
//     console.error(err);
//     alert("Server error");
//   }
// };


  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <img src={logo} alt="Logo" className="auth-logo" />

        <h2>Login</h2>
        <p className="auth-subtitle">Secure Fintech Platform</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <input
              name="merchantId"
              value={form.merchantId}
              onChange={handleChange}
            />
            <label>Merchant ID</label>
          </div>
          {errors.merchantId && (
            <small className="error">{errors.merchantId}</small>
          )}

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

          <button type="submit">Login</button>
        </form>

        <div className="auth-footer">
          New Merchant? <a href="/register">Register here</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
