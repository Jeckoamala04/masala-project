import React from 'react';
import Leftnavi from '../../components/Leftnavi';

const CustomerDetails = () => {
  return (
    <div className="dashboard-container">
      <Leftnavi />
      <main className="contentdetail p-5">
        <div className="cust-details-container">
          <div className="cust-header">
            <h4>Customer Details</h4>
          </div>

          <div className="cust-info-box">
            <div><b>Customer ID:</b> CUST001</div>
            <div><b>Name:</b> Ramesh Kumar</div>
            <div><b>Mobile:</b> +91 98765 43210</div>
            <div><b>Address:</b> 22, Gandhi Street, Madurai</div>
          </div>

          <div className="filter-box">
            <div className="filter-group">
              <label>From Date</label>
              <input type="date" />
            </div>
            <div className="filter-group">
              <label>To Date</label>
              <input type="date" />
            </div>
            <div className="filter-group">
              <label>Month</label>
              <select>
                <option>All</option>
                <option>January</option>
                <option>February</option>
              </select>
            </div>
            <button className="filter-btn">🔍 Apply Filter</button>
          </div>

          <div className="purchase-section">
            <div className="purchase-header">
              <h5>📋 Purchase History</h5>
            </div>

            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Invoice ID</th>
                  <th>Products</th>
                  <th>Total (₹)</th>
                  <th>Payment Mode</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>2025-06-10</td>
                  <td>INV1001</td>
                  <td>
                    <div className="product-tag">Turmeric 500g × 2</div>
                    <div className="product-tag">Chilli 250g × 1</div>
                  </td>
                  <td>₹280</td>
                  <td>Cash</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>2025-05-22</td>
                  <td>INV0976</td>
                  <td>
                    <div className="product-tag">Masala Mix 1kg × 1</div>
                  </td>
                  <td>₹160</td>
                  <td>UPI</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>2025-04-30</td>
                  <td>INV0880</td>
                  <td>
                    <div className="product-tag">Turmeric 200g × 3</div>
                    <div className="product-tag">Chilli 250g × 2</div>
                  </td>
                  <td>₹400</td>
                  <td>Card</td>
                </tr>
              </tbody>
            </table>

            <div className="pagination">
              <button>Previous</button>
              <button className="active">1</button>
              <button>2</button>
              <button>Next</button>
            </div>
          </div>
        </div>
      </main>

    
    </div>
  );
};

export default CustomerDetails;
