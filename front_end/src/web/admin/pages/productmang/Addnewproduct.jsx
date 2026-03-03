import React, { useState } from 'react';

import Leftnavi from '../../components/Leftnavi';
import axios from 'axios';
import CONFIG from '../../../../config';


function AddNewProduct() {
   const [message, setMessage] = useState('');
  
  
      const [formData, setFormData] = useState({
           product_id: '',
          product_name: '',
           price: '',
            alert: '',
            weight: '',
             name: '',
          productpic: null,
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
               product_id: '',
          product_name: '',
           price: '',
            alert: '',
            weight: '',
             name: '',
          productpic: null,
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
      <main className='content'>
        <div className="container">
          <div className="np-card">
            <h1 className="np-title">Add New Product</h1>
            <form onSubmit={handleSubmit} >
             
              <div className="np-form-grid">

                {/* Image Upload Field */}


                <div>
                  <label className="np-label" htmlFor="productId">Product ID</label>
                  <input className="np-input" type="text" id="productId"name='product_id' 
                  value={formData.product_id}
                  onChange={handleChange}
                                            
                  placeholder="e.g., MV001" />
                </div>
                <div>
                  <label className="np-label" htmlFor="productName">Product Name</label>
                  <input className="np-input" type="text" id="productName"
                  name='product_name' 
                  value={formData.product_name}
                  onChange={handleChange} placeholder="e.g., Turmeric Powder" />
                </div>
                <div>
                  <label className="np-label" htmlFor="price">Default Price (₹)</label>
                  <input className="np-input" type="number" id="price" placeholder="e.g., 120"
                  name='price' 
                  value={formData.price}
                  onChange={handleChange} />
                </div>
                <div>
                  <label className="np-label" htmlFor="lowAlert">Low Stock Alert Threshold</label>
                  <input className="np-input" type="number" id="lowAlert" placeholder="e.g., 50" 
                  name='alert' 
                  value={formData.alert}
                  onChange={handleChange}/>
                </div>


              </div>


              <label className="np-label" htmlFor="weightInput">Weight Variant</label>
              <div className="npn-input-group">
                <input
                  type="number"
                  className="np-input npn-input-left"
                  id="weightInput"
                  placeholder="Enter weight"
                  name='weight' 
                  value={formData.weight}
                  onChange={handleChange}
                />
                <select id="weightUnit" className="np-input npn-input-right"
                >
                  <option value="g">g</option>
                  <option value="kg">kg</option>
                </select>
              </div>
               <div>
                <label className="np-label" htmlFor="productImage">Product Image</label>
                <input className="np-input" type="file" id="productpic" accept="image/*"
                
              name="productpic"
              onChange={handleChange}
              />
              </div>

              <div className="np-btn-row">
                <button className="np-btn np-btn--primary">Save</button>
                <button className="np-btn np-btn--secondary">Cancel</button>

              </div>
                 {message && <p className=" text-center text-info">{message}</p>}
            </form>
          </div>
        </div>
      </main>


    </div>
  );
}

export default AddNewProduct;
