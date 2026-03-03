import React from 'react';
import Leftnavi from '../../components/Leftnavi';
import { Link } from 'react-router-dom';

function CustomerList() {
  return (
    <div className="dashboard-container">
      <Leftnavi />
      <main className="contentmain">
        <div className="pos-customer-main">
          <div className="customercard">
            <div className="customer-header">
              <h4><i className="bi bi-people-fill"></i>Customer List</h4>
              <Link to="/web/admin/customermang/addcustomer">
                <button className="add-customer-btn">➕ Add Customer</button></Link>
            </div>
            <div className="card-header">
              <span>Customer Records</span>
              <div className="header-actions">
                <button className="export-btn">🖨️ Print</button>

                <button className="export-btn">📄 CSV</button>
                <button className="export-btn">📊 Excel</button>
              </div>
            </div>

            <div className="card-body">
              <div className="table-controls">
                <div className="entries-control">
                  <label>Show</label>
                  <select>
                    <option>25</option>
                    <option>50</option>
                  </select>
                  <span>entries</span>
                </div>

                <div className="search-control">
                  <label>Search:</label>
                  <input type="text" />
                </div>
              </div>

              <div className="table-container">
                <table className="customer-table">
                  <thead>
                    <tr>
                      <th>Customer ID</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Last Purchase</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>CUST-1001</td>
                      <td>Rajesh Kumar</td>
                      <td>9876543210</td>
                      <td>rajesh.kumar@example.com</td>
                      <td>123, Gandhi Nagar, Madurai</td>
                      <td>2023-05-15</td>
                      
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                    
                      </td>
                    </tr>
                    <tr>
                      <td>CUST-1002</td>
                      <td> Kumar</td>
                      <td>9876235310</td>
                     <td>rajesh.kumar@example.com</td>

                      <td>123, Annai Nagar, Chennai</td>
                      <td>2023-06-24</td>
                     
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                    
                      </td>
                    </tr>
                    <tr>
                      <td>CUST-1003</td>
                      <td>Ram Kumar</td>
                      <td>8976543780</td>
                       <td>rajesh.kumar@example.com</td>

                      <td>114, Nerugi Nagar, Coimbatore</td>
                      <td>2023-06-29</td>
                     
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                      </td>
                     
                    </tr>
                    <tr>
                      <td>CUST-1004</td>
                      <td> Suresh</td>
                      <td>2376509875</td>
                         <td>rajesh.kumar@example.com</td>
  
                      <td>17, Kalam, Chennai</td>
                      <td>2023-06-25</td>
                      {/* <td className="action-cell">
                        <div className="action-buttons">
                          <Link to="/web/admin/customermang/viewdtl">
                            <button className="action-btn view-btn" title="View"><i className="bi bi-eye"></i></button></Link>
                          <Link to="/web/admin/customermang/editcustomer">
                            <button className="action-btn edit-btn" title="Edit"><i className="bi bi-pencil-square"></i></button></Link>
                          <button className="action-btn delete-btn" title="Delete"><i className="bi bi-trash-fill"></i></button>

                        </div>
                      </td> */}
                      
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                     
                      </td>
                    </tr>
                    <tr>
                      <td>CUST-1005</td>
                      <td>Joshep</td>
                      <td>3425643210</td>
                        <td>rajesh.kumar@example.com</td>

                      <td>7, westnagar, Madurai</td>
                      <td>2023-08-15</td>
                     
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                      </td>
                     
                    </tr>
                    <tr>
                      <td>CUST-1006</td>
                      <td>Rahul Ram</td>
                      <td>9234543267</td>
                                            <td>rajesh.kumar@example.com</td>

                      <td>123, Gandhi Nagar, Dindigul</td>
                      <td>2023-08-25</td>
                      
                          {/* <Link to="/web/admin/customermang/viewdtl">
                            <button className="action-btn view-btn" title="View"><i className="bi bi-eye"></i></button></Link>
                          <button className="action-btn edit-btn" title="Edit"><i className="bi bi-pencil-square"></i></button>
                          <button className="action-btn delete-btn" title="Delete"><i className="bi bi-trash-fill"></i></button> */}
                            
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                          <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                      
                      </td>
                    </tr>
                    <tr>
                      <td>CUST-1007</td>
                      <td>Senthil</td>
                      <td>7689043210</td>
                                            <td>rajesh.kumar@example.com</td>

                      <td>03, Gomathi Nagar, Dindigul</td>
                      <td>2023-09-10</td>
                     
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                 
                      </td>
                    </tr>
                    <tr>
                      <td>CUST-1008</td>
                      <td>Paul Raj</td>
                      <td>8987657845</td>
                                            <td>rajesh.kumar@example.com</td>

                      <td>58, vadapalani, Chennai</td>
                      <td>2023-09-15</td>
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                      </td>
                     
                    </tr>
                    <tr>
                      <td>CUST-1009</td>
                      <td>Ramesh</td>
                      <td>9876556784</td>
                                            <td>rajesh.kumar@example.com</td>

                      <td>153, abc Nagar, Coimbatore</td>
                      <td>2023-09-25</td>
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                      </td>
                      
                    </tr>
                    <tr>
                      <td>CUST-1010</td>
                      <td>Selvam</td>
                      <td>8976543789</td>
                                            <td>rajesh.kumar@example.com</td>

                      <td>153, kalam Nagar, Dindigul</td>
                      <td>2023-10-15</td>
                     
                        <td className="table-actions">
                           <Link to="/web/admin/customermang/viewdtl">
                              <button className='btn-viewdtl'>View</button></Link>
                           <Link to="/web/admin/customermang/editcustomer">
                              <button className='btn-edit'>Edit</button></Link>
                          <button className='btn-delete'>Delete</button>
                     
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                <div className="entries-info">Showing 1 to 10 of 10 entries</div>
                <div className="pagination">
                  <button >Previous</button>
                  <button className="active">1</button>
                  <button>Next</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>


    </div>
  );
}

export default CustomerList;