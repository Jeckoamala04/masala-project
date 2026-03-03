import React from 'react';

import { Link } from 'react-router-dom';
import Leftnavi from '../../components/Leftnavi';

function Billdtl() {
    const handlePrint = () => {
        const billHtml = document.querySelector('.bill').outerHTML;

        const printWindow = window.open('', '', 'width=600,height=600');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Bill Print</title>
                    <style>
                        body {
                            padding: 20px;
                            font-family: Arial, sans-serif;
                        }
                        .bill {
                            max-width: 550px;
                            border: 2px solid #006400;
                            padding: 15px;
                            margin: 0 auto;
                            color: #006400;
                        }
                        .header {
                            border-bottom: 2px dashed #006400;
                            padding-bottom: 10px;
                            position: relative;
                        }
                        .header-content {
                            display: flex;
                            align-items: flex-start;
                        }
                        .header img {
                            width: 70px;
                            height: 140px;
                            margin-right: 15px;
                        }
                       .header-text {
                    flex: 1;
                    margin-right: 89px;
                }
                        .fssai {
                            text-align: center;
                            position: relative;
                            margin-bottom: 5px;
                        }
                        .fssai span {
                            position: absolute;
                            left: 0;
                            font-size: 14px;
                        }
                        .subhead {
                            text-align: center;
                            margin: 2px 0;
                            font-weight: bold;
                        }
                        .bill-info {
                            display: flex;
                            justify-content: space-between;
                            margin: 10px 0;
                            padding: 5px;
                        }
                        .bill-info div {
                            flex: 1;
                        }
                        .bill-no {
                            text-align: left;
                        }
                        .bill-type {
                            text-align: center;
                            background-color: #006400 !important;
                            color: #fff !important;
                            font-weight: 700;
                            padding: 4px 2px;
                            border-radius: 3px;
                            width: 120px;
                            margin: 0 auto;
                        }
                        .bill-date {
                            text-align: right;
                        }
                        .shop-name {
                            text-align: center;
                            margin: 5px 0;
                            font-weight: bold;
                            font-size: 24px;
                            width: 100%;
                        }
                        .shopname{
                         text-align: center;
                            margin: 5px 0;
                            font-weight:600;
                            }
                        .address,
                        .contact {
                            text-align: center;
                            margin: 5px 0;
                        }
                        table {
                            width: 100%;
                            border-collapse: collapse;
                            margin-top: 15px;
                            font-size: 16px;
                        }
                        .thead th {
                            background-color: #fff !important;
                            color: #006400 !important;
                            font-weight: bold;
                        }
                        th, td {
                            border: 2px solid #006400;
                            padding: 8px;
                            text-align: center;
                            color: #006400;
                        }
                        .footer {
                            margin-top: 15px;
                            text-align: center;
                            font-size: 14px;
                            font-weight: bold;
                        }
                        .customer-line {
                            margin: 15px 0;
                            text-align: left;
                            font-size: 16px;
                        }

                        @media print {
                            .bill-type {
                                background-color: #006400 !important;
                                color: #fff !important;
                                -webkit-print-color-adjust: exact;
                                print-color-adjust: exact;
                            }
                        }
                    </style>
                </head>
                <body>
                    ${billHtml}
                    <script>
                        window.onload = function() {
                            setTimeout(() => {
                                window.print();
                                window.close();
                            }, 300);
                        };
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <>
        <div className="dashboard-container">
            <Leftnavi/>
            
       
        <div className="content">
            <div className="container">
            <div className="bill  bg-white">
                <div className="header">
                    <div className="fssai">உ <span>Fssai: 22419042000245</span></div>
                    <div className="subhead">ஸ்ரீ வீரக்குமார் துணை</div>

                    <div className="bill-info">
                        <div className="bill-no">No: 408</div>
                        <div className="bill-type">ரொக்க பில்</div>
                        <div className="bill-date">தேதி:_________</div>
                    </div>

                    <div className="header-content">
                        <img src="../../assets/images/godimg.png" alt="God Image" />
                        <div className="header-text">
                            <div className="shop-name"><b>M. V. குமார் மசாலா</b></div>
                            <div className="shopname">வீரக்குமார் பிளவர் மில்</div>
                            <div className="address">சக்தி நகர், முடக்கு ராஜக்காப்பட்டி,<br />செட்டிநாயக்கன்பட்டி P.O, <b>திண்டுக்கல் - 4.</b></div>
                            <div className="contact">📞 99409-05919 / 88255-80810</div>
                        </div>
                    </div>

                    <div className="customer-line">திரு________________________________________</div>
                </div>

                <table>
                    <thead className='thead'>
                        <tr>
                            <th>விலை</th>
                            <th>பொருள்</th>
                            <th>எண்ணம்</th>
                            <th>ரூ.</th>
                            <th>பை.</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr><td>1.</td><td>மஞ்சள் தூள்</td><td>100gm</td><td>70</td><td></td></tr>
                        <tr><td>2.</td><td>மிளகாய் தூள்</td><td>200gm</td><td>160</td><td></td></tr>
                        <tr><td>3.</td><td>மல்லி தூள்</td><td>400gm</td><td>290</td><td></td></tr>
                        <tr><td>4.</td><td>சிக்கன் மசாலா</td><td>50gm</td><td>40</td><td></td></tr>
                        <tr><td>5.</td><td>மட்டன் மசாலா</td><td>60gm</td><td>70</td><td></td></tr>
                        <tr><td>6.</td><td>மிளகு தூள்</td><td>90gm</td><td>60</td><td></td></tr>
                        <tr><td>7.</td><td>வெள்ளை மிளகு</td><td>40gm</td><td>30</td><td></td></tr>
                        <tr><td>8.</td><td>சாம்பார் தூள்</td><td>300gm</td><td>220</td><td></td></tr>
                        <tr><td>9.</td><td></td><td></td><td></td><td></td></tr>
                        <tr><td>10.</td><td></td><td></td><td></td><td></td></tr>
                    </tbody>
                </table>

                <div className="footer">
                    குடிசை தொழில் பதிவு எண். T.No. 640005262<br />
                    UAN T.N 06A0005243
                </div>
            </div>

            <div className="container text-center mt-3 mb-5">
                <button 
                    onClick={handlePrint} 
                    className="btn btn-success"
                    style={{
                        padding: '10px 30px',
                        fontSize: '17px',
                        fontWeight: 'bold'
                    }}
                >
                    Print Bill
                </button>
            </div>
            </div>
        </div>
            

            <style jsx>{`
              
                .bill {
                    max-width: 540px;
                    border: 2px solid #006400;
                    padding: 15px;
                    margin: auto;
                }
                .header {
                    border-bottom: 2px dashed #006400;
                    padding-bottom: 10px;
                    position: relative;
                }
                .header-content {
                    display: flex;
                    align-items: flex-start;
                    color:#006400;
                }
                .header img {
                    width: 90px;
                    height: 140px;
                    margin-right: 15px;
                }
                .header-text {
                    flex: 1;
                    margin-right: 89px;
                }
                .fssai {
                    text-align: center;
                    position: relative;
                    margin-bottom: 5px;
                    color:#006400;
                }
                .fssai span {
                    position: absolute;
                    left: 0;
                    color:#006400;
                    font-size: 14px;
                }
                .subhead {
                    text-align: center;
                    margin: 2px 0;
                    font-weight: bold;
                    color:#006400;
                }
                .bill-info {
                    display: flex;
                    justify-content: space-between;
                    margin: 10px 0;
                    padding: 5px;
                    color: #006400;
                }
                .bill-info div {
                    flex: 1;
                }
                .bill-no {
                    text-align: left;
                }
                .bill-type {
                    text-align: center;
                    background-color: #006400 !important;
                    color: #fff !important;
                    font-weight: 700;
                    padding: 4px 2px;
                    border-radius: 3px;
                    width: 120px;
                    margin: 0 auto;
                }
                .bill-date {
                    text-align: right;
                }
                .shop-name {
                    text-align: center;
                    margin: 5px 0;
                    font-weight: bold;
                    font-size: 24px;
                    width: 100%;
                    color:#006400;
                }
                .shopname {
                    text-align: center;
                    margin: 5px 0;
                    font-weight: bold;
                    font-size: 16px;
                    color:#006400;
                }
                .address {
                    text-align: center;
                    margin: 5px 0;
                    color:#006400;
                }
                .contact {
                    text-align: center;
                    margin: 5px 0;
                    color:#006400;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                    font-size: 16px;
                    color:#006400;
                }
                .thead tr th {
                    background-color:rgb(255, 255, 255) !important;
                }
                table tr th {
                    color: #006400 !important;
                    background-color:white !important;
                    font-weight:700;
                }
                th, td {
                    border: 2px solid #006400;
                    padding: 8px;
                    text-align: center;
                    color:#006400 !important;
                }
                .footer {
                    margin-top: 15px;
                    text-align: center;
                    font-size: 14px;
                    font-weight: bold;
                    color:#006400;
                }
                .customer-line {
                    margin: 15px 0;
                    text-align: left;
                    font-size: 16px;
                    color:#006400;
                }
            `}</style>
        </div>
        </>
    )
}

export default Billdtl