import React from 'react';
import Leftnavi from '../../components/Leftnavi';
import { Link } from 'react-router-dom';

function Listproduct() {
  return (
    <div className="dashboard-container">
      <Leftnavi />
      <main className='content'>
        <div className="product-container">
          {/* Filter Section */}
          <div className="npcard">
            <div className="customer-header">
              <h4>Product List</h4>
              <Link to="/web/admin/productmang/addnewproduct">
                <button className="add-customer-btn">➕ Add Product</button></Link>
            </div>
            <div className="np-filter-section">
              <div className="np-filter-row">
                <div className="np-filter-col-6">
                  <label htmlFor="filterProduct" className="np-filter-label mt-4">Product Name</label>
                  <select
                    id="filterProduct"
                    className="np-filter-input"
                    style={{
                      height: '26px',
                      fontSize: '13px',
                      padding: '1px 18px',
                      minWidth: '250px'
                    }}
                  >
                    <option value="">All Products</option>
                    <option value="Product 1">Chicken Masala</option>
                    <option value="Product 2">Turmeric Powder</option>
                    <option value="Product 3">Mutton Masala</option>
                    <option value="Product 4">Chilli Powder</option>
                    <option value="Product 5">Pepper Powder</option>
                    <option value="Product 6">Coriander Powder</option>
                  </select>
                </div>
                <div className="np-filter-col">
                  <button
                    className="np-filter-btn"
                    style={{
                      height: '27px',
                      padding: '0 25px',
                      fontSize: '13px'
                    }}
                  >
                    Filter
                  </button>
                </div>
              </div>
            </div>

            {/* Products Table */}
            <div className="np-table-container">
              <table className="np-table">
                <thead>
                  <tr>
                    <th className="np-table-header">Product Id</th>
                    <th className="np-table-header">Image</th> {/* 🆕 Image column */}
                    <th className="np-table-header">Product Name</th>
                    <th className="np-table-header">Weight</th>
                    <th className="np-table-header">Price (₹)</th>
                    <th className="np-table-header">Low Stock Alert</th>
                    <th className="np-table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="np-table-cell">MVOO1</td>
                    <td className="np-table-cell">
                      <img src="/images/logo.png" alt="Turmeric" className="product-img" />
                    </td>
                    <td className="np-table-cell">Turmeric Powder</td>
                    <td className="np-table-cell">100g</td>
                    <td className="np-table-cell">30</td>
                    <td className="np-table-cell">20</td>
                    <td className="table-actions">
                      <Link to="/web/admin/productmang/editproduct">
                        <button className='btn-edit'>Edit</button>
                      </Link>
                      <button className='btn-delete'>Delete</button>
                    </td>
                  </tr>

                  <tr>
                       <td className="np-table-cell">MVOO1</td>
                    <td className="np-table-cell">

                      <img src="/images/pepper.png" alt="Pepper" className="product-img" />
                    </td>
                    <td className="np-table-cell">Mutton Masala</td>
                    <td className="np-table-cell">250g</td>
                    <td className="np-table-cell">70</td>
                    <td className="np-table-cell">10</td>
                    <td className="table-actions">
                      <Link to="/web/admin/productmang/editproduct">
                        <button className='btn-edit'>Edit</button>
                      </Link>
                      <button className='btn-delete'>Delete</button>
                    </td>
                  </tr>

                  <tr>
                       <td className="np-table-cell">MVOO1</td>
                    <td className="np-table-cell">
                                       

                      <img src="/images/pepper.png" alt="Pepper" className="product-img" />
                    </td>
                    <td className="np-table-cell">White Pepper</td>
                    <td className="np-table-cell">250g</td>
                    <td className="np-table-cell">70</td>
                    <td className="np-table-cell">10</td>
                    <td className="table-actions">
                      <Link to="/web/admin/productmang/editproduct">
                        <button className='btn-edit'>Edit</button>
                      </Link>
                      <button className='btn-delete'>Delete</button>
                    </td>
                  </tr>

                  <tr>
                   <td className="np-table-cell">MVOO1</td>

                    <td className="np-table-cell">
                      <img src="/images/pepper.png" alt="Pepper" className="product-img" />
                    </td>
                    <td className="np-table-cell">Chicken Masala</td>
                    <td className="np-table-cell">250g</td>
                    <td className="np-table-cell">70</td>
                    <td className="np-table-cell">10</td>
                    <td className="table-actions">
                      <Link to="/web/admin/productmang/editproduct">
                        <button className='btn-edit'>Edit</button>
                      </Link>
                      <button className='btn-delete'>Delete</button>
                    </td>
                  </tr>

                  <tr>
                      <td className="np-table-cell">MVOO1</td>

                    <td className="np-table-cell">
                      <img src="/images/pepper.png" alt="Pepper" className="product-img" />
                    </td>
                    <td className="np-table-cell"> Pepper masala</td>
                    <td className="np-table-cell">200g</td>
                    <td className="np-table-cell">60</td>
                    <td className="np-table-cell">10</td>
                    <td className="table-actions">
                      <Link to="/web/admin/productmang/editproduct">
                        <button className='btn-edit'>Edit</button>
                      </Link>
                      <button className='btn-delete'>Delete</button>
                    </td>
                  </tr>

                  {/* ...other rows ... */}

                </tbody>

              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Listproduct;