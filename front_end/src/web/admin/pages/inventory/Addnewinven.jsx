import React, { Component } from 'react';
import Leftnavi from '../../components/Leftnavi';

class NewInventory extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inventoryData: [
        {
          id: 1,
          product: "Turmeric Powder",
          weight: "100g",
          stock: 120,
          threshold: 30,
          updated: "2025-06-12",
          history: [{ date: "2025-06-10", change: "+20", reason: "Restocked" }]
        },
        {
          id: 2,
          product: "Chilli Powder",
          weight: "250g",
          stock: 15,
          threshold: 20,
          updated: "2025-06-11",
          history: [{ date: "2025-06-09", change: "-10", reason: "Sold" }]
        },
        {
          id: 3,
          product: "Coriander Powder",
          weight: "500g",
          stock: 0,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Sold" }]
        },
        {
          id: 4,
          product: "Chicken Masala",
          weight: "500g",
          stock: 0,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Restocked" }]
        },
        {
          id: 5,
          product: "Mutton Masala",
          weight: "500g",
          stock: 14,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Sold" }]
        },
        {
          id: 6,
          product: "Pepper Powder",
          weight: "500g",
          stock: 0,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Restocked" }]
        },
        {
          id: 7,
          product: "White Pepper",
          weight: "500g",
          stock: 20,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Sold" }]
        },
        {
          id: 8,
          product: "Sambar Powder",
          weight: "500g",
          stock: 20,
          threshold: 5,
          updated: "2025-06-10",
          history: [{ date: "2025-06-08", change: "-5", reason: "Sold" }]
        },
      ],
      searchTerm: '',
      showModal: false,
      selectedHistory: [],
      stats: {
        totalProducts: 8,
        lowStockItems: 0,
        outOfStockItems: 0
      }
    };
  }

  componentDidMount() {
    this.calculateStats();
  }

  calculateStats = () => {
    let lowStock = 0;
    let outOfStock = 0;

    this.state.inventoryData.forEach(item => {
      if (item.stock === 0) {
        outOfStock++;
      } else if (item.stock <= item.threshold) {
        lowStock++;
      }
    });

    this.setState({
      stats: {
        totalProducts: this.state.inventoryData.length,
        lowStockItems: lowStock,
        outOfStockItems: outOfStock
      }
    });
  };

  viewHistory = (index) => {
    this.setState({
      selectedHistory: this.state.inventoryData[index].history,
      showModal: true
    });
  };


  filteredData = () => {
    return this.state.inventoryData.filter(item =>
      item.product.toLowerCase().includes(this.state.searchTerm) ||
      item.weight.toLowerCase().includes(this.state.searchTerm) ||
      item.stock.toString().includes(this.state.searchTerm) ||
      item.updated.toLowerCase().includes(this.state.searchTerm)
    );
  };

 
  closeModal = () => {
    this.setState({ showModal: false });
  };

  render() {
    const { stats, showModal, selectedHistory } = this.state;
    const filteredData = this.filteredData();

    return (
      <div className="dashboard-container">
        <Leftnavi />

        <main className="inventory-content">
          <div className="inventory-main-container">
            <h1 className="inventory-title">
              Inventory Management
            </h1>

            <div className="inventory-stats-container">
              <div className="inventory-stat-card inventory-stat-total">
                <div className="inventory-stat-content">
                  <h5 className="inventory-stat-title">Total Products</h5>
                  <p className="inventory-stat-value">{stats.totalProducts}</p>
                </div>
              </div>

              <div className="inventory-stat-card inventory-stat-low">
                <div className="inventory-stat-content">
                  <h5 className="inventory-stat-title">Low Stock Items</h5>
                  <p className="inventory-stat-value">{stats.lowStockItems}</p>
                </div>
              </div>

              <div className="inventory-stat-card inventory-stat-out">
                <div className="inventory-stat-content">
                  <h5 className="inventory-stat-title">Out of Stock</h5>
                  <p className="inventory-stat-value">{stats.outOfStockItems}</p>
                </div>
              </div>
            </div>

            <div className="inventory-actions-container">
              <input
                type="text"
                className="inventory-search-input"
                placeholder="Search..."
                
              />
              <div>
                <button
                  className="inventory-action-btn inventory-print-btn"
                  
                >
                  <span className="inventory-btn-icon">🖨️</span> Print
                </button>
                <button
                  className="inventory-action-btn inventory-download-btn"
  
                >
                  <span className="inventory-btn-icon">⬇️</span> Download CSV
                </button>
              </div>
            </div>

            <table id="inventoryTable" className="inventory-table">
              <thead className="inventory-table-header">
                <tr>
                  <th className="inventory-table-th">#</th>
                  <th className="inventory-table-th">Product</th>
                  <th className="inventory-table-th">Weight</th>
                  <th className="inventory-table-th">Stock</th>
                  <th className="inventory-table-th">Status</th>
                  <th className="inventory-table-th">Last Updated</th>
                  <th className="inventory-table-th">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => {
                  const status = item.stock === 0
                    ? "Out of Stock"
                    : item.stock <= item.threshold
                      ? "Low Stock"
                      : "In Stock";

                  const statusClass = status === 'Out of Stock' ? 'inventory-status-out' :
                    status === 'Low Stock' ? 'inventory-status-low' : 'inventory-status-in';

                  return (
                    <tr key={item.id} className="inventory-table-row">
                      <td className="inventory-table-td">{item.id}</td>
                      <td className="inventory-table-td">{item.product}</td>
                      <td className="inventory-table-td">{item.weight}</td>
                      <td className="inventory-table-td">{item.stock}</td>
                      <td className={`inventory-table-td ${statusClass}`}>{status}</td>
                      <td className="inventory-table-td">{item.updated}</td>
                      <td className="inventory-table-td">
                        <button
                          className="inventory-history-btn"
                          onClick={() => this.viewHistory(index)}
                        >
                          View History
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {showModal && (
              <div className="inventory-modal-overlay">
                <div className="inventory-modal">
                  <div className="inventory-modal-content">
                    <div className="inventory-modal-header">
                      <h2 className="inventory-modal-title">Product History</h2>
                      <button
                        className="inventory-modal-close"
                        onClick={this.closeModal}
                      >
                        &times;
                      </button>
                    </div>
                    
                    <table id="historyTable" className="inventory-history-table">
                      <thead>
                        <div className="inventory-summary">
                          <div className="inventory-info-row">
                            <span><b>Product Name:</b> Turmeric Powder</span>
                          </div>
                        </div>
                        <tr>
                          <th className="inventory-history-th">Date</th>
                          <th className="inventory-history-th">Change</th>
                          <th className="inventory-history-th">Reason</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedHistory.map((row, index) => (
                          <tr key={index} className="inventory-history-tr">
                            <td className="inventory-history-td">{row.date}</td>
                            <td className="inventory-history-td">{row.change}</td>
                            <td className="inventory-history-td">{row.reason}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <div className="inventory-modal-actions">
                      <button
                        className="inventory-modal-action-btn inventory-modal-print"
                  
                      >
                        <span className="inventory-modal-btn-icon">🖨️</span> Print
                      </button>
                      <button
                        className="inventory-modal-action-btn inventory-modal-download"
              
                      >
                        <span className="inventory-modal-btn-icon">⬇️</span> Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

       
      </div>
    );
  }
}

export default NewInventory;