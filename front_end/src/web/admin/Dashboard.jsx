import React, { useState, useEffect } from 'react';
import Leftnavi from './components/Leftnavi';
import Topmenu from './components/Topmenu';

function Dashboard() {
  const [sidebarClosed, setSidebarClosed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState(null);

  // Toggle sidebar on desktop
  const toggleSidebar = () => {
    setSidebarClosed(!sidebarClosed);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Set active menu item
  const handleMenuItemClick = (index) => {
    setActiveMenuItem(index);
    
    // Close mobile menu if open
    if (window.innerWidth <= 992) {
      setMobileMenuOpen(false);
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const sidebar = document.getElementById('sidebar');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      
      if (window.innerWidth <= 992 && 
          sidebar && !sidebar.contains(e.target) && 
          mobileMenuBtn && !mobileMenuBtn.contains(e.target) &&
          mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // Responsive adjustments
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <Leftnavi 
        closed={sidebarClosed} 
        mobileOpen={mobileMenuOpen}
        activeItem={activeMenuItem}
        onItemClick={handleMenuItemClick}
      />
      <Topmenu 
        onSidebarToggle={toggleSidebar}
        onMobileMenuToggle={toggleMobileMenu}
        mobileMenuOpen={mobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="content">
        <header className="main-header">
          <div className="header-left">
            <button className="sidebar-toggle" onClick={toggleSidebar}>
              <i className="fas fa-bars"></i>
            </button>
            <h1>M V Masala – Flour Mill Dashboard</h1>
          </div>
          <div className="header-right">
            <button className="notification-bell">
              <i className="fas fa-bell"></i>
              <span className="badge">3</span>
            </button>
            <div className="user-profile">
              <span>Admin</span>
              <div className="avatar">A</div>
            </div>
          </div>
        </header>

        {/* Summary Cards */}
        <section className="summary-cards">
          <div className="card product-card">
            <div className="card-icon">
              <i className="fas fa-box"></i>
            </div>
            <div className="card-content">
              <h3>12 Types</h3>
              <p>Products</p>
            </div>
          </div>

          <div className="card production-card">
            <div className="card-icon">
              <i className="fas fa-cogs"></i>
            </div>
            <div className="card-content">
              <h3>350 Units</h3>
              <p>Today's Production</p>
            </div>
          </div>

          <div className="card sales-card">
            <div className="card-icon">
              <i className="fas fa-rupee-sign"></i>
            </div>
            <div className="card-content">
              <h3>₹12,300</h3>
              <p>Today's Sales</p>
            </div>
          </div>

          <div className="card stock-card">
            <div className="card-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="card-content">
              <h3>3 Items</h3>
              <p>Low Stock</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        {/* <section className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn">
              <i className="fas fa-plus"></i> Add Production Entry
            </button>
            <button className="action-btn">
              <i className="fas fa-cash-register"></i> Go to POS
            </button>
            <button className="action-btn">
              <i className="fas fa-clipboard-list"></i> Inventory Overview
            </button>
            <button className="action-btn">
              <i className="fas fa-boxes"></i> Manage Products
            </button>
          </div>
        </section> */}

        {/* Recent Activity */}
        <section className="recent-activity">
          <div className="activity-section">
            <div className="section-header">
              <h3>Recent Notifications</h3>
              <a href="#">View All</a>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Message</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Low stock alert for Turmeric Powder</td>
                  <td>2 hours ago</td>
                </tr>
                <tr>
                  <td>Low stock alert for Chicken Masala</td>
                  <td>4 hours ago</td>
                </tr>
                <tr>
                  <td>Low stock alert for Pepper Powder</td>
                  <td>1 day ago</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="activity-section">
            <div className="section-header">
              <h3>Recent Sales</h3>
              <a href="#">View All</a>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Bill No.</th>
                  <th>Customer</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#1234</td>
                  <td>Rajesh Stores</td>
                  <td>₹2,450</td>
                </tr>
                <tr>
                  <td>#1233</td>
                  <td>Mohan Provisions</td>
                  <td>₹1,890</td>
                </tr>
                <tr>
                  <td>#1232</td>
                  <td>Cash Sale</td>
                  <td>₹850</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;