import React from 'react';
import Leftnavi from '../../components/Leftnavi';

function SalesProductionReport() {
  return (
    <div className="dashboard-container">
      <Leftnavi />
      <div className="content">

        <div className=" mt-5 sales-prod-report-container">
          <h2 className="mb-4 sales-prod-report-title">Sales vs Production Report</h2>

          <div className="sales-prod-filter-card">
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Select Month</label>
                <select className="form-select sales-prod-select">
                  <option>June 2025</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Product</label>
                <select className="form-select sales-prod-select">
                  <option>All</option>
                  <option>Turmeric Powder</option>
                  <option>Coriander Powder</option>
                  <option>Chicken Masala</option>
                  <option>Mutton Masala</option>
                  <option>Pepper Powder</option>
                  <option>Sambar Masala</option>
                  <option>White Pepper</option>

                </select>
              </div>
              <div className="col-md-4 d-flex align-items-end">
                <button className="btn btn-outline-primary w-100 sales-prod-export-btn">
                  <i className="bi bi-download me-2"></i> Filter
                </button>
              </div>
            </div>
          </div>

          <table className="table table-bordere sales-prod-table">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Product</th>
                <th>Units Produced</th>
                <th>Units Sold</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2025-06-01</td>
                <td>Turmeric Powder (500g)</td>
                <td>200</td>
                <td>180</td>
                <td className="positive-balance">+20</td>
              </tr>
              <tr>
                <td>2025-04-02</td>
                <td>Chilli Powder (250g)</td>
                <td>150</td>
                <td>110</td>
                <td className="negative-balance">-10</td>
              </tr>
              <tr>
                <td>2025-04-09</td>
                <td>Coriander Powder (20g)</td>
                <td>150</td>
                <td>130</td>
                <td className="negative-balance">-10</td>
              </tr>
              <tr>
                <td>2025-05-02</td>
                <td>Chicken Masala (350g)</td>
                <td>200</td>
                <td>160</td>
                <td className="positive-balance">+10</td>
              </tr>
              <tr>
                <td>2025-05-10</td>
                <td>Mutton Masala (250g)</td>
                <td>200</td>
                <td>100</td>
                <td className="negative-balance">-10</td>
              </tr>
              <tr>
                <td>2025-05-12</td>
                <td>Pepper Powder (150g)</td>
                <td>450</td>
                <td>360</td>
                <td className="positive-balance">+5</td>
              </tr>
              <tr>
                <td>2025-05-20</td>
                <td>Sambar Masala (200g)</td>
                <td>250</td>
                <td>160</td>
                <td className="negative-balance">-10</td>
              </tr>
              <tr>
                <td>2025-06-02</td>
                <td>White Pepper (250g)</td>
                <td>150</td>
                <td>100</td>
                <td className="positive-balance">+5</td>
              </tr>
            </tbody>
          </table>
          {/* Export Buttons */}
          <div className="table-exportbuttons">
            <button className="export-pdf-btn mt-5">
              <i className="pdf-icon"></i> Export as PDF
            </button>
            <button className="export-excel-btn">
              <i className="excel-icon"></i> Export as Excel
            </button>
          </div>
          

           <div className="pagination">
                        <button className="pagination-btn ">Previous</button>
                        <button className="pagination-btn active">1</button>
                        <button className="pagination-btn">2</button>
                          <button className="pagination-btn">3</button>

                        <button className="pagination-btn">Next</button>
                    </div>
        </div>

      </div>
      
    </div>

  );
}

export default SalesProductionReport;