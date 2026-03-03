import { Route, Routes } from 'react-router-dom';

/** Web **/
import Login from './Login';
import Dashboard from './admin/Dashboard';
import Productionentry from './admin/pages/production/Productionentry';
import Pos from './admin/pages/pos/Pos';
import Addcustomer from './admin/pages/customermang/Addcustomer';
import Addnewproduct from './admin/pages/productmang/Addnewproduct';
import Listproduct from './admin/pages/productmang/Listproduct';
import Editproduc from './admin/pages/production/editproduc';



import Addnewinven from './admin/pages/inventory/Addnewinven';
import SalesReport from './admin/pages/reports/Salesreport';
import Listcustomer from './admin/pages/customermang/Listcustomer';
import Productionreport from './admin/pages/reports/Productionreport';
import Viewdtl from './admin/pages/customermang/Viewdtl';
import Listproduction from './admin/pages/production/Listproduction';
import Salesvsproduction from './admin/pages/reports/Salesvsproduction';
import Monthsalerep from './admin/pages/reports/Monthsalerep';
import Billdtl from './admin/pages/pos/Billdtl';
import Editproduct from './admin/pages/productmang/Editproduct';
import Editcustomer from './admin/pages/customermang/Editcustomer';
import Reset from './admin/pages/resetpassword/Reset';



function Web() {
  return (
    <div>

      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/admin/dashboard" element={<Dashboard />}></Route>
        <Route path="/admin/production/productionentry" element={<Productionentry />}></Route>
        <Route path="/admin/production/listproduction" element={<Listproduction />}></Route>

        <Route path="/admin/pos" element={<Pos />}></Route>
        <Route path="/admin/pos" element={<Pos />}></Route>
        <Route path="/admin/reset" element={<Reset />}></Route>



        <Route path="/admin/billdtl" element={<Billdtl />}></Route>


        <Route path="/admin/customermang/addcustomer" element={<Addcustomer />}></Route>
        <Route path="/admin/productmang/addnewproduct" element={<Addnewproduct />}></Route>
        <Route path="/admin/production/editproduc" element={<Editproduc />}></Route>

        <Route path="/admin/inventory/addnewinven" element={<Addnewinven />}></Route>
        <Route path="/admin/productmang/listproduct" element={<Listproduct />}></Route>
        <Route path="/admin/productmang/editproduct" element={<Editproduct />}></Route>

        <Route path="/admin/reports/salesreport" element={<SalesReport />}></Route>
        <Route path="/admin/customermang/listcustomer" element={<Listcustomer />}></Route>
        <Route path="/admin/customermang/editcustomer" element={<Editcustomer />}></Route>

        <Route path="/admin/reports/productionreport" element={<Productionreport />}></Route>
        <Route path="/admin/reports/salesvsproduction" element={<Salesvsproduction />}></Route>

        <Route path="/admin/customermang/viewdtl" element={<Viewdtl />}></Route>
        <Route path="/admin/reports/monthsalereport" element={<Monthsalerep />}></Route>














      </Routes>


    </div>
  )
}

export default Web