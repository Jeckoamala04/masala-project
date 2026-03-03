
import React, { useState } from 'react';
import Leftnavi from '../../components/Leftnavi';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CONFIG from '../../../../config';

function AddCustomer() {
  const [message, setMessage] = useState('');


  const [formData, setFormData] = useState({
    customer_id: '',
          customer_name: '',
          mobile: '',
          email: '',
          address: '',
    //subby: storedUser.profile_id,
  });


  /** Handlechange */
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,  // Use lowercase `formData`
      //[e.target.name]: e.target.value,
      [name]: type === "file" ? files[0] : value,
    });
  };



  /** HandleSubmit */
  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      const response = await axios.post(`${CONFIG.MASALA_URL}/addproduct`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.status === 1) {
        setMessage(response.data.message);
        setFormData({
          customer_id: '',
          customer_name: '',
          mobile: '',
          email: '',
          address: '',
          
          
          //subby: storedUser.profile_id
        });

      } else {
        setMessage(response.data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error occurred while submitting the form");
    }
  };


  return (
    <div className="dashboard-container">
      <Leftnavi />
      <main className="pos-main-area">
        <div className="customercard">
          <div className="customer-header">
            <h2 className="card-title">Add Customer</h2>

            <Link to="/customers" className="view-customers-btn">
              <i className="bi bi-list-ul"></i> View Customers
            </Link>

          </div>
        </div>
        <form onSubmit={handleSubmit} >

          <div className="customercard">
            <h3 className="section-title">Customer Information</h3>

            <div className="form-row">
              <div className="form-col">
                <div className="form-field">
                  <label className="field-label">Customer ID<span className="required-star">*</span></label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      className="text-field"
                      name="customer_id"
                      value={formData.customer_id}
                      onChange={handleChange}

                    />

                  </div>
                </div>

                <div className="form-field">
                  <label className="field-label">Customer Name <span className="required-star">*</span></label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      className="text-field"
                      name='customer_name'
                  
                      value={formData.customer_name}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="form-col">
                <div className="form-field">
                  <label className="field-label">Mobile Number <span className="required-star">*</span></label>
                  <div className="input-wrapper">
                    <input
                      type="tel"
                      className="text-field"
                   
                      name='mobile'
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label className="field-label">Email</label>
                  <div className="input-wrapper">
                    <input
                      type="email"
                      className="text-field"
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-field">
              <label className="field-label">Address <span className="required-star">*</span></label>
              <div className="input-wrapper">
                <textarea
                  className="textarea-field"
                  rows="3"
                  
                  name='address'
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button type="reset" className="action-button reset-button">
                Reset
              </button>
              <button type="submit" className="action-button submit-button">
                Save Customer
              </button>
            </div>

          </div>
          {message && <p className=" text-center text-info">{message}</p>}

        </form >

      </main>
    </div>
  );
}

export default AddCustomer;