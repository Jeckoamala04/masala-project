import React from 'react'
import Leftnavi from '../../components/Leftnavi'
import { Link } from 'react-router-dom';


function Editproduc() {
  return (
    <div>
        <div className="dashboard-container">
            <Leftnavi/>
             <div class="editproduc-main-content">
        <div class="editproduc-card">
            <div class="editproduc-card-header">
                <h4>Edit Production</h4>
                <Link to="/web/admin/production/listproduction">
                <button class="editproduc-btn">📋 List Production</button></Link>
            </div>

            <div class="editproduc-card-body">
                <form method="POST" action="#">
                    <div class="editproduc-form-section">
                        <div class="editproduc-form-row">
                            <div class="editproduc-form-group">
                                <label for="productionDate" class="editproduc-required-field">Production Date</label>
                                <input type="date" class="editproduc-form-control" name="production_date" placeholder ="2023-11-15"/>
                            </div>
                            <div class="editproduc-form-group">
                                <label for="productId" class="editproduc-required-field">Product</label>
                                <input type="text" class="editproduc-form-control" name="product_id" placeholder ="Turmeric Powder"/>
                            </div>
                        </div>

                        <div class="editproduc-form-row">
                            <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field">Quantity</label>
                                <input type="number" class="editproduc-form-control" name="quantity" placeholder ="50"/>
                            </div>
                            <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field"> Weight(Kg)</label>
                                <input type="number" class="editproduc-form-control" name="weight" placeholder ="50"/>
                            </div>
                            <div class="editproduc-form-group">
                                <label for="unit" class="editproduc-required-field">Unit</label>
                               <input type="number" class="editproduc-form-control" name="weight" placeholder ="600"/>
                            </div>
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

export default Editproduc