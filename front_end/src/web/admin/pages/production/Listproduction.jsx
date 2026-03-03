import React from 'react';
import Leftnavi from '../../components/Leftnavi';
import { Link } from 'react-router-dom';

function Listproduction() {
    return (
        <div className="dashboard-container">
            <Leftnavi />
            <main className="contentrep">

                <div className="production-report">
                    <h2 className="page-title">Production List</h2>

                    {/* Summary Cards */}
                    <div className="card-container">
                        <div className="summary-card blue-border">
                            <div className="summary-content">
                                <p className="summary-title">Today's Production</p>
                                <h3>950 Kg</h3>
                            </div>
                            <div className="summary-icon">📦</div>
                        </div>

                        <div className="summary-card green-border">
                            <div className="summary-content">
                                <p className="summary-title">Products Produced</p>
                                <h3>5 Items</h3>
                            </div>
                            <div className="summary-icon">📄</div>
                        </div>
                    </div>

                    {/* Filter Section */}
                    <div className="filter-section">
                        <div className="filter-row">
                            <div className="filter-col">
                                <label className="filter-label">From Date</label>
                                <input type="date" className="filter-input" />
                            </div>
                            <div className="filter-col">
                                <label className="filter-label">To Date</label>
                                <input type="date" className="filter-input" />
                            </div>
                            <div className="filter-col">
                                <label className="filter-label">All Month</label>
                                <select className="filter-select">
                                    <option value="">All Month</option>
                                    <option>January</option>
                                    <option>February</option>
                                    <option>March</option>
                                    <option>April</option>
                                    <option>May</option>
                                    <option>June</option>
                                    <option>July</option>
                                    <option>August</option>
                                    <option>September</option>
                                    <option>October</option>
                                    <option>November</option>
                                    <option>December</option>
                                </select>
                            </div>
                            <div className="filter-col">
                                <label className="filter-label">Select Product</label>
                                <select className="filter-select">
                                    <option value="">All Products</option>
                                    <option>Turmeric Powder 500g</option>
                                    <option>Chilli Powder 250g</option>
                                    <option>Masala Mix 100g</option>
                                </select>
                            </div>
                            <div className="filter-col">
                                <div className="export-buttons">
                                    <button className="expor-btn">
                                        <i className="download-icon"></i> Filter
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Table Section */}
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Product</th>
                                <th>Kg</th>
                                <th>Unit Count</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2025-04-11</td>
                                <td>Turmeric Powder 500g</td>
                                <td>10kg</td>
                                <td>600</td>
                                {/* <td className="actions-buttons">
                                    <button className="edits-btn">Edit</button>
                                    <button className="deletes-btn">Delete</button>
                                </td> */}
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-04-25</td>
                                <td>Coriander Powder 500g</td>
                                <td>40kg</td>
                                <td>600</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-05-11</td>
                                <td>Chicken Masala 500g</td>
                                <td>10kg</td>
                                <td>600</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-05-18</td>
                                <td>Mutton masala 500g</td>
                                <td>10kg</td>
                                <td>600</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-05-20</td>
                                <td>Pepper Powder 500g</td>
                                <td>0kg</td>
                                <td>600</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-06-08</td>
                                <td>Chilli Powder 250g</td>
                                <td>50kg</td>
                                <td>800</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-06-08</td>
                                <td>Chicken Masala 200g</td>
                                <td>50kg</td>
                                <td>800</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2025-06-08</td>
                                <td>Mutton Masala 250g</td>
                                <td>50kg</td>
                                <td>800</td>
                                <td className="table-actions">
                                    <Link to="/web/admin/production/editproduc">
                                        <button className='btn-edit'>Edit</button></Link>
                                    <button className='btn-delete'>Delete</button>
                                </td>
                            </tr>


                        </tbody>
                    </table>
                    <div className="table-export-buttons">
                        <button className="export-pdf-btn">
                            <i className="pdf-icon"></i> Export as PDF
                        </button>
                        <button className="export-excel-btn">
                            <i className="excel-icon"></i> Export as Excel
                        </button>
                    </div>

                    {/* Pagination */}
                    <div className="pagination">
                        <button className="pagination-btn ">Previous</button>
                        <button className="pagination-btn active">1</button>
                        <button className="pagination-btn">2</button>
                        <button className="pagination-btn">Next</button>
                    </div>

                </div>
            </main>
          
        </div>
    );
}

export default Listproduction;