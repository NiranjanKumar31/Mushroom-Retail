
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  function handleLogout() {
    sessionStorage.removeItem("isLoggedIn");
    alert("Logged out successfully!");
    navigate("/login");
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>MUSHROOM RETAIL</h2>
          <p>Management System</p>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="nav-item active">Overview</a>
          <a href="#inventory" className="nav-item">Inventory</a>
          <a href="#orders" className="nav-item">Orders</a>
          <a href="#customers" className="nav-item">Customers</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Management System</p>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Manage and monitor your retail business.</p>
          </div>

          <div className="profile-info">
            <strong>{user?.name || "User"}</strong>
            <p>Administrator</p>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>BUSINESS OVERVIEW</span>
            <h2>Welcome, {user?.name || "User"}!</h2>
            <p>Here is an overview of your mushroom retail business.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Products</p>
            <h2>120</h2>
            <span>Products in catalogue</span>
          </div>

          <div className="stat-card">
            <p>Total Orders</p>
            <h2>85</h2>
            <span>Orders recorded</span>
          </div>

          <div className="stat-card">
            <p>Total Customers</p>
            <h2>64</h2>
            <span>Registered customers</span>
          </div>

          <div className="stat-card">
            <p>Total Revenue</p>
            <h2>₹45,000</h2>
            <span>Sample revenue figure</span>
          </div>
        </section>

        <section className="inventory-section" id="inventory">
          <div className="section-heading">
            <div>
              <h2>Recent Inventory</h2>
              <p>Overview of available mushroom products.</p>
            </div>
            <span className="inventory-badge">Sample Data</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Button Mushroom</td>
                  <td>Fresh Mushroom</td>
                  <td>100 kg</td>
                  <td><span className="status available">Available</span></td>
                </tr>

                <tr>
                  <td>Oyster Mushroom</td>
                  <td>Fresh Mushroom</td>
                  <td>80 kg</td>
                  <td><span className="status available">Available</span></td>
                </tr>

                <tr>
                  <td>Shiitake Mushroom</td>
                  <td>Premium Mushroom</td>
                  <td>12 kg</td>
                  <td><span className="status low-stock">Low Stock</span></td>
                </tr>

                <tr>
                  <td>Milky Mushroom</td>
                  <td>Fresh Mushroom</td>
                  <td>95 kg</td>
                  <td><span className="status available">Available</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <footer className="dashboard-footer">Copyright 2026 Mushroom Retail Management</footer>
      </main>
    </div>
  );
}

export default Dashboard;
