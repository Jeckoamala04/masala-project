import React from 'react'
import Leftnavi from '../../components/Leftnavi'
import { Link } from 'react-router-dom';


function Editcustomer() {
  return (
    <div>
        <div className="dashboard-container">
            <Leftnavi/>
             <div class="editproduc-main-content">
        <div class="editproduc-card">
            <div class="editproduc-card-header">
                <h4>Edit Customer</h4>
                <Link to="/web/admin/customermang/listcustomer">
                <button class="editproduc-btn">📋 List Customer</button></Link>
            </div>

            <div class="editproduc-card-body">
                <form method="POST" action="#">
                    <div class="editproduc-form-section">
                        <div class="editproduc-form-row">
                           <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field"> Customer Id</label>
                                <input type="number" class="editproduc-form-control" name="quantity" placeholder ="CS50"/>
                            </div>
                            <div class="editproduc-form-group">
                                <label for="productionDate" class="editproduc-required-field">Mobile Number</label>
                                <input type="number" class="editproduc-form-control" name="product_name"placeholder="9898549874"/>
                            </div>

                             
                        </div>

                        <div class="editproduc-form-row">
                            
                            <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field">Customer Name</label>
                                <input type="text" class="editproduc-form-control" name="quantity" placeholder ="Arun Kumar"/>
                            </div>
                            <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field">Email</label>
                                <input type="text" class="editproduc-form-control" name="weight" placeholder ="customer@gmail.com"/>
                            </div>
                           
                        </div>
                        <div class="editproduc-form-group">
                                <label for="quantity" class="editproduc-required-field">Address</label>
                                <textarea type="number" class="editproduc-form-control" name="weight" placeholder ="50"/>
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

export default Editcustomer