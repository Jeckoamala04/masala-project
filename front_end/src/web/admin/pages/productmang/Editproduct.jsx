import React from 'react'
import Leftnavi from '../../components/Leftnavi'
import { Link } from 'react-router-dom';


function Editproduct() {
    return (
        <div>
            <div className="dashboard-container">
                <Leftnavi />
                <div class="editproduc-main-content">
                    <div class="editproduc-card">
                        <div class="editproduc-card-header">
                            <h4>Edit Product</h4>
                            <Link to="/web/admin/productmang/listproduct">
                                <button class="editproduc-btn">📋 List Product</button></Link>
                        </div>

                        <div class="editproduc-card-body">
                            <form method="POST" action="#">
                                <div class="editproduc-form-section">
                                    <div class="editproduc-form-row">

                                        <div class="editproduc-form-group">
                                            <label for="productionDate" class="editproduc-required-field">Product Id</label>
                                            <input type="text" class="editproduc-form-control" name="product_name" value="MV001" />
                                        </div>
                                        <div class="editproduc-form-group">
                                            <label for="quantity" class="editproduc-required-field">Product Name</label>
                                            <input type="number" class="editproduc-form-control" name="quantity" placeholder="TurmericPowder" />
                                        </div>


                                    </div>
                                    <div class="editproduc-form-row">

                                        <div class="editproduc-form-group">
                                            <label for="productionDate" class="editproduc-required-field">Default Price</label>
                                            <input type="text" class="editproduc-form-control" name="product_name" placeholder="30" />
                                        </div>
                                        <div class="editproduc-form-group">
                                            <label for="quantity" class="editproduc-required-field">Low Stock Alert</label>
                                            <input type="number" class="editproduc-form-control" name="quantity" placeholder="10" />
                                        </div>


                                    </div>
                  
                                    <label for="quantity" class="editproduc-required-field">Weight</label>

                                    <div class="editproduc-form-row">


                                        <div className="npn-input-group">

                                            <input
                                                type="number"
                                                className="np-input npn-input-left"
                                                id="weightInput"
                                                placeholder="Enter weight"/>
                                            <select id="weightUnit" className="np-input npn-input-right">
                                                <option value="g">g</option>
                                                <option value="kg">kg</option>
                                            </select>
                                        </div>

                                    </div>

                                    <div>
                                        <label className="np-label" htmlFor="productImage">Product Image</label>
                                        <input className="np-input" type="file" id="productImage" accept="image/*" />
                                    </div>
                                </div>

                                <div class="editproduc-form-actions">
                                    <button type="button" class="editproduc-btn editproduc-btn-secondary">Cancel</button>
                                    <button type="submit" class="editproduc-btn editproduc-btn-primary">Update </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Main Content --> */}

        </div>
    )
}

export default Editproduct