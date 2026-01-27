import Login from "./auth/Login";
import Register from "./auth/Register";
import MerchantDashboard from "./merchant/MerchantDashboard";
import SupportDashboard from "./support/SupportDashboard";

function App() {
  const path = window.location.pathname;

  switch (path) {
    case "/register":
      return <Register />;

    case "/merchant/dashboard":
      return <MerchantDashboard />;

    case "/support/dashboard":
      return <SupportDashboard />;

    default:
      return <Login />;
  }
}

export default App;
