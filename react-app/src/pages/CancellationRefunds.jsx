import React from 'react';
import PolicyLayout from '../components/PolicyLayout';

const CancellationRefunds = () => {
    return (
        <PolicyLayout title="Cancellation and Refunds">
            <div className="policy-content">
                <p className="lead mb-4">
                    At Ramesh Traders, we strive to ensure complete customer satisfaction. This policy outlines the terms and conditions for order cancellations and refunds. Please read this policy carefully before making a purchase.
                </p>

                <h2 className="policy-subtitle">1. Order Cancellation</h2>
                <p>You can cancel your order under the following circumstances:</p>
                <ul className="policy-list">
                    <li><strong>Before Shipment:</strong> Orders can be cancelled free of charge if the cancellation request is made before the order is processed for shipping.</li>
                    <li><strong>After Shipment:</strong> Once the order has been shipped, cancellation is not possible. In this case, you can choose to return the product after delivery as per our return policy.</li>
                </ul>
                <p>To cancel an order, please contact our customer support team with your order details at <strong>PH : 7550223510,11,12,13</strong>.</p>

                <h2 className="policy-subtitle">2. Eligibility for Refunds</h2>
                <p>Refunds are issued in the following cases:</p>
                <ul className="policy-list">
                    <li>Product received is damaged, defective, or incorrect</li>
                    <li>Return of the product as per our return policy</li>
                    <li>Order cancellation before shipment</li>
                    <li>Non-delivery of the product due to reasons attributable to Ramesh Traders or our shipping partners</li>
                </ul>
                <p className="small text-muted italic">Note: Refunds are not provided for products that are damaged due to misuse, normal wear and tear, or if the product is not in the same condition as when delivered.</p>

                <h2 className="policy-subtitle">3. Return Process</h2>
                <p>To initiate a return, please follow these steps:</p>
                <ol className="policy-list">
                    <li>Contact our customer support within 7 days of delivery to request a return</li>
                    <li>Provide your order number and details of the issue</li>
                    <li>Our team will verify the eligibility and provide a Return Authorization Number</li>
                    <li>Package the product securely in its original packaging with all accessories</li>
                    <li>Ship the product to the address provided by our customer support team</li>
                </ol>
                <p>Once we receive and inspect the returned product, we will process your refund within 5-7 business days.</p>

                <h2 className="policy-subtitle">4. Refund Methods</h2>
                <p>Refunds are processed using the original payment method:</p>
                <div className="table-responsive mt-3 mb-4">
                    <table className="table table-bordered">
                        <thead className="table-light">
                            <tr>
                                <th>Payment Method</th>
                                <th>Refund Processing Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Credit/Debit Card</td>
                                <td>7-10 business days</td>
                            </tr>
                            <tr>
                                <td>Net Banking</td>
                                <td>5-7 business days</td>
                            </tr>
                            <tr>
                                <td>UPI</td>
                                <td>3-5 business days</td>
                            </tr>
                            <tr>
                                <td>Wallet Payments</td>
                                <td>24-48 hours</td>
                            </tr>
                            <tr>
                                <td>Cash on Delivery (COD)</td>
                                <td>Bank transfer (bank details required)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="policy-subtitle">5. Non-Returnable Products</h2>
                <p>Certain products cannot be returned or exchanged for hygiene and safety reasons:</p>
                <ul className="policy-list">
                    <li>Perishable goods (food items, flowers, etc.)</li>
                    <li>Personal care products</li>
                    <li>Items marked as "Non-returnable" on the product page</li>
                    <li>Digital products and software</li>
                    <li>Products with damaged packaging due to customer mishandling</li>
                </ul>

                <h2 className="policy-subtitle">6. Partial Refunds</h2>
                <p>Partial refunds may be issued if only part of your order is returned, if the product has minor defects, or if the original packaging is missing or damaged.</p>

                <h2 className="policy-subtitle">7. Exchange Policy</h2>
                <p>We offer exchanges for size/color (apparel/footwear), defective products, or wrong items delivered. Exchanges are subject to product availability.</p>

                <h2 className="policy-subtitle">8. Shipping Charges for Returns</h2>
                <p>Return shipping charges are handled as follows:</p>
                <ul className="policy-list">
                    <li><strong>Free Returns:</strong> For defective, damaged, or incorrect products.</li>
                    <li><strong>Customer-Paid Returns:</strong> For change of mind or wrong size/color selection.</li>
                    <li><strong>Pickup Services:</strong> In major cities, we offer pickup services for returns at no additional cost.</li>
                </ul>

                <h2 className="policy-subtitle">9. Timeframe for Refunds</h2>
                <p>The complete process involves 1-2 business days for return processing and refund initiation within 24 hours of approval. You will receive email notifications at each stage.</p>

                <h2 className="policy-subtitle">Contact Us</h2>
                <div className="contact-card text-start">
                    <p className="mb-2"><strong>Address:</strong> RAMESH TRADERS 442, A.V.G. COMPLEX, RANGAI GOWDER STREET, COIMBATORE - 641001</p>
                    <p className="mb-2"><strong>Email:</strong> support@rameshtrader.com</p>
                    <p className="mb-2"><strong>Phone:</strong> 7550223510,11,12,13</p>
                    <p className="mb-0"><strong>Hours:</strong> Mon–Sun, 9:00 AM to 9:00 PM IST (Open 7 Days)</p>
                </div>
            </div>
        </PolicyLayout>
    );
};

export default CancellationRefunds;
