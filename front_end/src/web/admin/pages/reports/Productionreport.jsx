import React from 'react';
import Leftnavi from '../../components/Leftnavi';

function ProductionReport() {
    // Table data
    const productionData = [
        { date: '2025-04-11', product: 'Turmeric Powder 500g', quantity: 200, unitCount: 400 },
        { date: '2025-04-25', product: 'Coriander Powder 400g', quantity: 100, unitCount: 200 },
        { date: '2025-05-11', product: 'Chilly Powder 200g', quantity: 200, unitCount: 400 },
        { date: '2025-05-20', product: ' Pepper Powder 400g', quantity: 100, unitCount: 200 },
        { date: '2025-06-08', product: 'Chicken Masala 200g', quantity: 100, unitCount: 200 },
        { date: '2025-06-11', product: 'Mutton Masala 200g', quantity: 100, unitCount: 200 },
        { date: '2025-06-18', product: 'Sambar Powder 300g', quantity: 150, unitCount: 300 }
    ];

    // Calculate totals
    const totalQuantity = productionData.reduce((sum, item) => sum + item.quantity, 0);
    const totalUnitCount = productionData.reduce((sum, item) => sum + item.unitCount, 0);

    return (
        <div className="dashboard-container">
            <Leftnavi />
            <main className="contentrep">
                <div className="production-report">
                    <h2 className="page-title">Production Report</h2>

                    {/* Summary Cards */}
                    <div className="card-container">
                        <div className="summary-card blue-border">
                            <div className="summary-content">
                                <p className="summary-title">Today's Production</p>
                                <h3>{totalQuantity} Kg</h3>
                            </div>
                            <div className="summary-icon">📦</div>
                        </div>

                        <div className="summary-card green-border">
                            <div className="summary-content">
                                <p className="summary-title">Products Produced</p>
                                <h3>{productionData.length} Items</h3>
                            </div>
                            <div className="summary-icon">📄</div>
                        </div>
                    </div>

                    {/* Filter Section */}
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
                                <th>Quantity (Kg)</th>
                                <th>Unit Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productionData.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.date}</td>
                                    <td>{item.product}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.unitCount}</td>
                                </tr>
                            ))}
                            {/* Total Row */}
                            {/* Total Row */}
<tr className="total-row">
  <td colSpan="2" style={{ textAlign: 'right' }} className="total-value-cell"><strong>Grand Total:</strong></td>
  <td className="total-value-cell" colSpan="2"><strong>{totalQuantity} Kg</strong></td>
  
</tr>
                        </tbody>
                    </table>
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
        </div>
    );
}

export default ProductionReport;