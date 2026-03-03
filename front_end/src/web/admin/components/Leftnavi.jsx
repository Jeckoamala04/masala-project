import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

function Leftnavi() {
    const location = useLocation();
    const [openDropdown, setOpenDropdown] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setIsMobileMenuOpen(false);

        if (location.pathname.startsWith("/web/admin/customermang")) {
            setOpenDropdown("customer-dropdown");
        }
        if (location.pathname.startsWith("/web/admin/productmang")) {
            setOpenDropdown("product-dropdown");
        }
        if (location.pathname.startsWith("/web/admin/report")) {
            setOpenDropdown("report-dropdown");
        }
        if (location.pathname.startsWith("/web/admin/production")) {
            setOpenDropdown("production-dropdown");
        }
        if (location.pathname.startsWith("/web/admin/reset")) {
            setOpenDropdown("reset-dropdown");
        }
    }, [location.pathname]);

    const toggleDropdown = (dropdownId) => {
        if (openDropdown === dropdownId) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(dropdownId);
        }
    };

    const handleLinkClick = (e) => {
        e.stopPropagation();
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <>
            <div className="dashboard-container">
                {/* Mobile menu toggle button */}
                <button
                    className="mobile-menu-toggle"
                    onClick={toggleMobileMenu}
                    aria-expanded={isMobileMenuOpen}
                    aria-label="Toggle navigation"
                >
                    <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
                </button>

                <aside className={`sidebar ${isMobileMenuOpen ? "mobile-open" : ""}`} id="sidebar">
                    <div className="brand">
                        <h2>M V K Masala</h2>
                    </div>

                    <nav style={{ overflowY: 'auto', height: 'calc(100vh - 60px)' }}>
                        <ul>
                            {/* Dashboard */}
                            <li className={location.pathname === "/web/admin/dashboard" ? "active" : ""}>
                                <NavLink to="/web/admin/dashboard" end className={({ isActive }) => isActive ? "active" : ""}>
                                    <i className="fas fa-home"></i> <span>Dashboard</span>
                                </NavLink>
                            </li>

                            {/* Product Management Dropdown */}
                            <li className={`dropdown ${location.pathname.startsWith("/web/admin/productmang") ? "active" : ""} ${openDropdown === "product-dropdown" ? "open" : ""}`}>
                                <div className="dropdown-header" onClick={() => toggleDropdown("product-dropdown")}>
                                    <i className="fas fa-box"></i> <span>Product Mang </span>
                                    <i className={`fas fa-angle-down dropdown-arrow ${openDropdown === "product-dropdown" ? "rotate" : ""}`}></i>
                                </div>
                                <ul className="dropdown-menu" style={{ display: openDropdown === "product-dropdown" ? "block" : "none" }}>
                                    <li className={location.pathname === "/web/admin/productmang/addnewproduct" ? "active" : ""}>
                                        <NavLink to="/web/admin/productmang/addnewproduct" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-plus-circle"></i> Add Product
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/productmang/listproduct" ? "active" : ""}>
                                        <NavLink to="/web/admin/productmang/listproduct" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-list-ul"></i> Product List
                                        </NavLink>
                                    </li>
                                </ul>
                            </li>

                            {/* Inventory */}
                            <li className={location.pathname === "/web/admin/inventory/addnewinven" ? "active" : ""}>
                                <NavLink to="/web/admin/inventory/addnewinven" className={({ isActive }) => isActive ? "active" : ""}>
                                    <i className="fas fa-database"></i> <span>Inventory</span>
                                </NavLink>
                            </li>

                            {/* Production */}
                            <li className={`dropdown ${location.pathname.startsWith("/web/admin/production") ? "active" : ""} ${openDropdown === "production-dropdown" ? "open" : ""}`}>
                                <div className="dropdown-header" onClick={() => toggleDropdown("production-dropdown")}>
                                    <i className="fas fa-industry"></i> <span>Production</span>
                                    <i className={`fas fa-angle-down dropdown-arrow ${openDropdown === "production-dropdown" ? "rotate" : ""}`}></i>
                                </div>
                                <ul className="dropdown-menu" style={{ display: openDropdown === "production-dropdown" ? "block" : "none" }}>
                                    <li className={location.pathname === "/web/admin/production/productionentry" ? "active" : ""}>
                                        <NavLink to="/web/admin/production/productionentry" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-pen-alt"></i> Production Entry
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/production/listproduction" ? "active" : ""}>
                                        <NavLink to="/web/admin/production/listproduction" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-list-ol"></i> Production List
                                        </NavLink>
                                    </li>
                                </ul>
                            </li>

                            {/* POS */}
                            <li className={location.pathname === "/web/admin/pos" ? "active" : ""}>
                                <NavLink to="/web/admin/pos" className={({ isActive }) => isActive ? "active" : ""}>
                                    <i className="fas fa-cash-register"></i> <span>POS / Billing</span>
                                </NavLink>
                            </li>

                            {/* Reports */}
                            <li className={`dropdown ${location.pathname.startsWith("/web/admin/report") ? "active" : ""} ${openDropdown === "report-dropdown" ? "open" : ""}`}>
                                <div className="dropdown-header" onClick={() => toggleDropdown("report-dropdown")}>
                                    <i className="fas fa-file-alt"></i> <span>Report Mang</span>
                                    <i className={`fas fa-angle-down dropdown-arrow ${openDropdown === "report-dropdown" ? "rotate" : ""}`}></i>
                                </div>
                                <ul className="dropdown-menu" style={{ display: openDropdown === "report-dropdown" ? "block" : "none" }}>
                                    <li className={location.pathname === "/web/admin/reports/salesreport" ? "active" : ""}>
                                        <NavLink to="/web/admin/reports/salesreport" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-shopping-cart"></i> Sales Report
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/reports/productionreport" ? "active" : ""}>
                                        <NavLink to="/web/admin/reports/productionreport" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-industry"></i> Production Report
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/reports/monthsalereport" ? "active" : ""}>
                                        <NavLink to="/web/admin/reports/monthsalereport" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-chart-line"></i> Monthly Sale Rep
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/reports/salesvsproduction" ? "active" : ""}>
                                        <NavLink to="/web/admin/reports/salesvsproduction" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-exchange-alt"></i> Sales & Production
                                        </NavLink>
                                    </li>
                                </ul>
                            </li>

                            {/* Customers */}
                            <li className={`dropdown ${location.pathname.startsWith("/web/admin/customermang") ? "active" : ""} ${openDropdown === "customer-dropdown" ? "open" : ""}`}>
                                <div className="dropdown-header" onClick={() => toggleDropdown("customer-dropdown")}>
                                    <i className="fas fa-users"></i> <span>Customers</span>
                                    <i className={`fas fa-angle-down dropdown-arrow ${openDropdown === "customer-dropdown" ? "rotate" : ""}`}></i>
                                </div>
                                <ul className="dropdown-menu" style={{ display: openDropdown === "customer-dropdown" ? "block" : "none" }}>
                                    <li className={location.pathname === "/web/admin/customermang/addcustomer" ? "active" : ""}>
                                        <NavLink to="/web/admin/customermang/addcustomer" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-user-plus"></i> Add Customer
                                        </NavLink>
                                    </li>
                                    <li className={location.pathname === "/web/admin/customermang/listcustomer" ? "active" : ""}>
                                        <NavLink to="/web/admin/customermang/listcustomer" className={({ isActive }) => isActive ? "active" : ""} onClick={handleLinkClick}>
                                            <i className="fas fa-list"></i> Customer List
                                        </NavLink>
                                    </li>
                                </ul>
                            </li>
                            <li className={location.pathname === "/web/admin/reset" ? "active" : ""}>
                                <NavLink to="/web/admin/reset" className={({ isActive }) => isActive ? "active" : ""}>
                                    <i className="fas fa-key"></i> <span>Reset Password

                                    </span>
                                </NavLink>
                            </li>

                            <Link to="/"><li className="logout">
                                <div>

                                    <i className="fas fa-sign-out-alt"></i> <span>Logout</span>
                                </div>
                            </li></Link>
                        </ul>

                        {/* Notifications */}
                        {/* <li className={location.pathname === "/web/admin/notifications" ? "active" : ""}>
                                <div>
                                    <i className="fas fa-bell"></i> <span>Notifications</span>
                                </div>
                            </li> */}

                        {/* Logout */}

                    </nav>
                </aside>

                {/* Mobile menu overlay */}
                {isMobileMenuOpen && (
                    <div
                        className="mobile-menu-overlay"
                        onClick={toggleMobileMenu}
                    />
                )}
            </div>
        </>
    )
}

export default Leftnavi;