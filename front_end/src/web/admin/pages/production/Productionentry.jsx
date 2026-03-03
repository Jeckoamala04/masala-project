import React  from 'react';
import Leftnavi from '../../components/Leftnavi';

function Productentry() {
  
  return (
    <div className="dashboard-container">
      <Leftnavi />


      <main className="content">
        <div className="container">
    <div className="page-header">
      <h1>Production Entry</h1>
      <p className="subtext">Enter daily production quantities for each product</p>
    </div>

    <div className="date-fields-container">
      <label className="date-label">Production Date:</label>
      <input type="date" className="date-picker"  />
    </div>

    

    <div className="search-container">
      <input type="text" className="search-input" placeholder="Search product..." />
    </div>

    <div className="product-grid">
      <div className="product-card">
        <div className="product-name">Turmeric Powder 100gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>

      <div className="product-card">
        <div className="product-name">Turmeric Powder 250gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>

      <div className="product-card">
        <div className="product-name">Chilli Powder 100gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>

      <div className="product-card">
        <div className="product-name">Chilli Powder 250gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>

      <div className="product-card">
        <div className="product-name">Coriander Powder 500gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>
      <div className="product-card">
        <div className="product-name">Coriander Powder 500gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>
      <div className="product-card">
        <div className="product-name">White Pepper Powder 500gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>
      <div className="product-card">
        <div className="product-name">Pepper Powder 500gm</div>
        <div className="product-controls">
          <input type="number" className="quantity-input" placeholder="Qty" />
          <button className="add-btn">Add</button>
        </div>
      </div>
    </div>

</div>

        
      </main>
    


    </div>
  );
}

export default Productentry;