import React, { useState } from 'react';
import Leftnavi from '../../components/Leftnavi';

function SalesReport() {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  return (
    <div className="dashboard-container">
      <Leftnavi />
      <main className="sales-report-content">
        <div className="sales-report-container">
          <h2 className="sales-report-title">Sales Report</h2>

          {/* Summary Cards */}
          <div className="summarycards-row">
            <div className="summarycard-col">
              <div className="summarycard primarycard">
                <div className="cardcontent">
                  <div>
                    <h6>Total Sales</h6>
                    <h4>₹1,25,000</h4>
                  </div>
                  <i className="summary-icon rupee-icon"></i>
                </div>
              </div>
            </div>
            <div className="summarycard-col">
              <div className="summarycard successcard">
                <div className="cardcontent">
                  <div>
                    <h6>Total Orders</h6>
                    <h4>350</h4>
                  </div>
                  <i className="summary-icon receipt-icon"></i>
                </div>
              </div>
            </div>
            <div className="summarycard-col">
              <div className="summarycard warningcard">
                <div className="cardcontent">
                  <div>
                    <h6>Best Seller</h6>
                    <h4>Turmeric Powder</h4>
                  </div>
                  <i className="summary-icon star-icon"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="filter-section">
            <div className="filter-row">
              <div className="filter-col">
                <label className="filter-label">From Date</label>
                <input type="date" className="filter-input"/>
              </div>
              <div className="filter-col">
                <label className="filter-label">To Date</label>
                <input type="date" className="filter-input"/>
              </div>
              <div className="filter-col">
                <label className="filter-label">Customer</label>
                <select className="filter-select">
                  <option value="">All Customers</option>
                  <option>Arun</option>
                  <option>Divya</option>
                  <option>Ravi</option>
                  <option>Lakshmi</option>
                </select>
              </div>
              <div className="filter-col">
                <label className="filter-label">Product</label>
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

          {/* Sales Table */}
          <div className="sales-table-container">
            <table className="sales-table">
              <thead>
                <tr className='thead'>
                  <th>Invoice ID</th>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Products</th>
                  <th>Total Amount</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#INV001</td>
                  <td>2025-06-01</td>
                  <td>Arun</td>
                  <td>Turmeric (500g), Masala (250g)</td>
                  <td>₹1,200</td>
                  <td>Cash</td>
                  <td>
                    <button className="view-invoice-btn" onClick={toggleModal}>
                      <i className="view-icon"></i> View
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>#INV002</td>
                  <td>2025-06-02</td>
                  <td>Divya</td>
                  <td>Chilli Powder (250g)</td>
                  <td>₹350</td>
                  <td>Card</td>
                  <td>
                    <button className="view-invoice-btn" onClick={toggleModal}>
                      <i className="view-icon"></i> View
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>#INV003</td>
                  <td>2025-06-03</td>
                  <td>Ravi</td>
                  <td>Turmeric (500g), Masala (100g)</td>
                  <td>₹1,100</td>
                  <td>Cash</td>
                  <td>
                    <button className="view-invoice-btn" onClick={toggleModal}>
                      <i className="view-icon"></i> View
                    </button>
                  </td>
                </tr>
                 <tr>
                  <td>#INV003</td>
                  <td>2025-06-03</td>
                  <td>Ravi</td>
                  <td>Turmeric (500g), Masala (100g)</td>
                  <td>₹1,100</td>
                  <td>Cash</td>
                  <td>
                    <button className="view-invoice-btn" onClick={toggleModal}>
                      <i className="view-icon"></i> View
                    </button>
                  </td>
                </tr>
                 <tr>
                  <td>#INV003</td>
                  <td>2025-06-03</td>
                  <td>Ravi</td>
                  <td>Turmeric (500g), Masala (100g)</td>
                  <td>₹1,100</td>
                  <td>Cash</td>
                  <td>
                    <button className="view-invoice-btn" onClick={toggleModal}>
                      <i className="view-icon"></i> View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Export Buttons */}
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
                          <button className="pagination-btn">3</button>

                        <button className="pagination-btn">Next</button>
                    </div>
        </div>
      </main>

      {/* Invoice Modal */}
      {showModal && (
        <div className="invoice-modal-overlay">
          <div className="invoice-modal">
            <div className="modal-header">
              <h3>Invoice Details - #INV001</h3>
              <button className="close-btn" onClick={toggleModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="invoice-summary">
                
                
                <div className="customer-info">
                  <div className="info-row">
                    <span><b>Customer:</b> Arun</span>
                  </div>
                  <div className="info-row">
                    <span><b>Date:</b> 2025-06-01</span>
                  </div>
                </div>
              </div>

              <div className="products-table">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Turmeric Powder (500g)</td>
                      <td>2</td>
                      <td>₹500</td>
                      <td>₹1,000</td>
                    </tr>
                    <tr>
                      <td>Masala Mix (250g)</td>
                      <td>1</td>
                      <td>₹200</td>
                      <td>₹200</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="3" className="grand-total-label">Grand Total</td>
                      <td className="grand-total">₹1,200</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* <div className="additional-details">
                <div className="detail-section">
                  <h5>Payment Method</h5>
                  <p>Cash</p>
                </div>
              </div> */}
            </div>

            <div className="modal-footer">
              <button className="print-btn">
                <i className="print-icon"></i> Print
              </button>
              <button className="close-modal-btn" onClick={toggleModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      
    </div>
  );
}

export default SalesReport;