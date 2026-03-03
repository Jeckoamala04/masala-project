import React from 'react';
import Leftnavi from '../../components/Leftnavi';
import { Link } from 'react-router-dom';

function PosDashboard() {
  return (
    <div className="dashboard-container">
      <Leftnavi />
      <div className="posmain">
        <div className="pos-dashboard">
          {/* Header */}
          <div className="pos-header">
            <h2>M V Masala POS</h2>
            <input type="text" placeholder="Search products......" />
            <div className="header-icons">
              <span className="wifi-icon">📶</span>
              <button className="select-table">Select Table</button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            <div className="tab">Turmeric Powder</div>
            <div className="tab">Chilly Powder</div>
            <div className="tab active">Coriander Powder</div>
            <div className="tab">Chicken Masala</div>
            <div className="tab">Mutton Masala</div>
            <div className="tab">Pepper Powder</div>
            <div className="tab">White Pepper Powder</div>
            <div className="tab">White Pepper Powder</div>

            <div className="tab">White Pepper Powder</div>


          </div>

          {/* Body Section */}
          <div className="pos-body">
            {/* Product List */}
            <div className="product-list">
              <div className="product-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ECZPG1fSwdaMSdye9PI7VgLp_qzi5_0Tzw&s" alt="Turmeric" />
                <div className="product-details">
                  <div className="product-name">Turmeric Powder 100g</div>
                  <input type="text" className="product-price-input" defaultValue="$24.00" />
                </div>
                <div className="product-qty">
                  {/* <button>-</button>
                  <span>1</span>
                  <button>+</button> */}
                  <button className="cart-btn">🛒 Add</button>

                </div>
              </div>

              <div className="product-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCmGK2Iu35velukQLbtJzQCwIa5vb2qWEq6Q&s" alt="Chicken Masala" />
                <div className="product-details">
                  <div className="product-name">Pepper Powder 100g </div>
                  <input type="text" className="product-price-input" defaultValue="$35.00" />
                </div>
                <div className="product-qty">

                  <button className="cart-btn">🛒 Add</button>
                </div>
              </div>
              <div className="product-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtvW8X2T5b9Ns1FtMRRnYuu98LsylUuF0itA&s" alt="Turmeric" />
                <div className="product-details">
                  <div className="product-name">Chicken Masala 200g</div>
                  <input type="text" className="product-price-input" defaultValue="$24.00" />
                </div>
                <div className="product-qty">
                  {/* <button>-</button>
                  <span>1</span>
                  <button>+</button> */}
                  <button className="cart-btn">🛒 Add</button>


                </div>
              </div>

              <div className="product-item">
                <img src="https://static.vecteezy.com/system/resources/thumbnails/037/493/123/small/ai-generated-cayenne-pepper-free-png.png" alt="Chilly" />
                <div className="product-details">
                  <div className="product-name">Chilly Powder 300g</div>
                  <input type="text" className="product-price-input" defaultValue="$22.00" />
                </div>
                <div className="product-qty">

                  <button className="cart-btn">🛒 Add</button>
                </div>
              </div>
              
              <div className="product-item">
                <img src="https://static.vecteezy.com/system/resources/previews/033/459/656/non_2x/a-bucket-of-curry-powder-on-a-black-background-ai-generated-photo.jpg
" alt="Chilly" />
                <div className="product-details">
                  <div className="product-name">Sambar Powder 300g</div>
                  <input type="text" className="product-price-input" defaultValue="$22.00" />
                </div>
                <div className="product-qty">

                  <button className="cart-btn">🛒 Add</button>
                </div>
              </div>
              <div className="product-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ4dfS3YXDYztpwbYeIgAvYobrvIJOC5NaGQ&s" alt="Chilly" />
                <div className="product-details">
                  <div className="product-name">Coriander Powder 200g </div>
                  <input type="text" className="product-price-input" defaultValue="$22.00" />
                </div>
                <div className="product-qty">

                  <button className="cart-btn">🛒 Add</button>
                </div>
              </div>
              
            </div>



            <div className="cart-panel">
              <div className="cart-header">
                <input type="text" className="productprice-input" placeholder="Phone number" />
                <input type="text" className="productprice-input" placeholder="Customer name" />
                {/* <div className="cart-actions">
                  <button><i className="font-bi bi-plus-lg"></i></button>
                  <button><i className="font-bi bi-ui-checks-grid"></i></button>
                  <button><i className="font-bi bi-search"></i></button>
                </div> */}
              </div>

              <ul className="cart-items ">
                <li><span>1</span> Turmeric Powder 100g <input type="text" className="product-price-input" defaultValue="$35.00" /><span className='product-qty'><button >-</button>
                  <span>1</span>
                  <button>+</button></span><i className=" font-bi bi-x-circle ms-2 text-muted"></i></li>
                <li><span>2</span> Coriander Powder 200g<input type="text" className="product-price-input" defaultValue="$35.00" /><span className='product-qty'><button >-</button>
                  <span>1</span>
                  <button>+</button></span><i className="font-bi bi bi-x-circle ms-2 text-muted"></i></li>
                <li><span>3</span> Chilly Powder 200g <input type="text" className="product-price-input" defaultValue="$35.00" /><span className='product-qty'><button >-</button>
                  <span>1</span>
                  <button>+</button></span><i className="font-bi bi bi-x-circle ms-2 text-muted"></i></li>

                <li><span>4</span> Chilly Powder 200g <input type="text" className="product-price-input" defaultValue="$35.00" /><span className='product-qty'><button >-</button>
                  <span>1</span>
                  <button>+</button></span><i className="font-bi bi bi-x-circle ms-2 text-muted"></i></li>

                <li><span>5</span> Chilly Powder 200g<input type="text" className="product-price-input" defaultValue="$35.00" /><span className='product-qty'><button >-</button>
                  <span>1</span>
                  <button>+</button></span><i className="font-bi bi bi-x-circle ms-2 text-muted"></i></li>


              </ul>

              <div className="cart-footer">
                <div className="cart-tags">
                  <span>Add</span>
                  <span>Discount</span>
                  <span>Coupon Code</span>
                  <span>Note</span>
                </div>
                <div className="totals">
                  <div>Subtotal: <b>$200.00</b></div>
                  <div>Tax: <b>$45.00</b></div>
                  <div className="total">Payable Amount: <b>$195.00</b></div>
                </div>

                <div className="cart-buttons">
                  <select id="paymentMethod" className="payment-select">
                    <option value="">-- Select Method --</option>
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="card">Credit/Debit Card</option>
                  </select>
                  <button className="proceed"><Link to="/web/admin/billdtl"><i className="bi bi-check-circle-fill"></i>   Proceed</Link></button>
                </div>
                <div className="cartbuttons">
                  <button className="hold"><i className="bi bi-clock-fill"></i>  Hold Cart</button>

                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PosDashboard;
