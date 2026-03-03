import React from 'react';
import Leftnavi from '../../components/Leftnavi';

function MonthlyReport() {
  return (
    <div className="dashboard-container">
      <Leftnavi/>
      <div className="content">
         <div className="monthly-report-page">
      <h2 className="report-title">Monthly Sales Report</h2>

      <div className="salesfilter-bar">
        <div className="salesfilter-item">
          <label>Select Month</label>
          <select className="salesfilter-input">
            <option>January</option>
            <option>February</option>
            <option>March</option>
            {/* Add more months */}
          </select>
        </div>
        <div className="salesfilter-item">
          <label>Year</label>
          <input type="text" value="2025" className="salesfilterinput" />
        </div>
        <button className="generate-btn">Filter</button>
        <div className="export-actions">
          <button className="saleexport-btn">📤 Export</button>
          <button className="saleprint-btn">🖨️ Print</button>
        </div>
      </div>

      <div className="sales-table-wrapper">
        <table className="sales-data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Client(s)</th>
              <th>Turmeric Powder (kg)</th>
              <th>Chilli Powder (kg)</th>
              <th>Masala Mix (kg)</th>
              <th>Total (kg)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 Jun 2025</td>
              <td>Arun, Priya</td>
              <td>25</td>
              <td>10</td>
              <td>5</td>
              <td>40</td>
            </tr>
            <tr>
              <td>2 Jun 2025</td>
              <td>Ravi</td>
              <td>15</td>
              <td>8</td>
              <td>3</td>
              <td>26</td>
            </tr>
            <tr>
              <td>3 Jun 2025</td>
              <td>-</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
            <tr>
              <td>3 Jun 2025</td>
              <td>-</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
            <tr>
              <td>3 Jun 2025</td>
              <td>-</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
            <tr>
              <td>3 Jun 2025</td>
              <td>-</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              
              <th colSpan="2">Total</th>
              <td>300</td>
              <td>180</td>
              <td>90</td>
              <td>570</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="summary-boxes">
        <div className="workdays-box">🟩 Working Days: 22 Days</div>
        <div className="leavedays-box">🟥 Leave/No Sales Days: 8 Days</div>
      </div>
    </div>
      </div>
      
    </div>
   
  );
}

export default MonthlyReport;
