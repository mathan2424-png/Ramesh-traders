import React from 'react';
import PolicyLayout from '../components/PolicyLayout';

const ShippingPolicy = () => {
    return (
        <PolicyLayout title="Shipping Policy">
            <div className="policy-content">
                <p className="lead mb-4">
                    At Ramesh Traders, we are committed to delivering your orders in a timely and efficient manner. This Shipping Policy outlines our processes, timelines, and responsibilities regarding order fulfillment and delivery.
                </p>

                <h2 className="policy-subtitle">1. Order Processing</h2>
                <p>All orders are processed within 1-2 business days (Monday to Friday, excluding public holidays) after payment verification. Orders placed after 2:00 PM IST or on weekends will be processed on the next business day.</p>
                <p>Once your order is processed, you will receive a confirmation email with your order details and tracking information when available.</p>

                <h2 className="policy-subtitle">2. Shipping Methods & Carriers</h2>
                <p>We partner with reputable shipping carriers to ensure your orders are delivered safely and efficiently. Our primary shipping partners include:</p>
                <ul className="policy-list">
                    <li>India Post</li>
                    <li>Delhivery</li>
                    <li>Blue Dart</li>
                    <li>DTDC</li>
                    <li>Ecom Express</li>
                </ul>
                <p>The carrier used for your shipment will depend on your location and the nature of the products ordered.</p>

                <h2 className="policy-subtitle">3. Shipping Destinations</h2>
                <p>We currently ship to all major cities and towns across India. We are also expanding our services to include international shipping to select countries. Please contact our customer service for international shipping inquiries.</p>
                <p>Some remote locations may have limited shipping options or require additional delivery time.</p>

                <h2 className="policy-subtitle">4. Shipping Timeframes</h2>
                <p>Estimated delivery times vary based on your location:</p>
                <div className="table-responsive mt-3 mb-4">
                    <table className="table table-bordered">
                        <thead className="table-light">
                            <tr>
                                <th>Destination</th>
                                <th>Estimated Delivery Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Metro Cities (Delhi, Mumbai, Bangalore, etc.)</td>
                                <td>3-5 business days</td>
                            </tr>
                            <tr>
                                <td>Tier 2 Cities</td>
                                <td>5-7 business days</td>
                            </tr>
                            <tr>
                                <td>Tier 3 Cities & Towns</td>
                                <td>7-10 business days</td>
                            </tr>
                            <tr>
                                <td>Remote Areas</td>
                                <td>10-14 business days</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="small text-muted italic">Note: These are estimated timeframes and actual delivery may vary due to factors beyond our control such as weather conditions, transportation delays, or customs clearance for international orders.</p>

                <h2 className="policy-subtitle">5. Shipping Costs</h2>
                <p>Shipping costs are calculated based on delivery destination, package weight and dimensions, and shipping speed selected.</p>
                <p><strong>Free shipping is available on orders above ₹999.</strong> For orders below this amount, shipping charges will be applied at checkout based on your location.</p>

                <h2 className="policy-subtitle">6. Order Tracking</h2>
                <p>Once your order is shipped, you will receive a confirmation email with a tracking number and a link to track your package. You can also track your order by logging into your account on our website.</p>
                <p>If you experience any issues with tracking your order, please contact our customer support team for assistance.</p>

                <h2 className="policy-subtitle">7. Delivery Issues</h2>
                <p>In the event that your order is delayed, lost, or damaged during transit, please contact us immediately. We will work with the shipping carrier to resolve the issue promptly.</p>
                <ul className="policy-list">
                    <li><strong>Failed Delivery Attempts:</strong> If the carrier attempts delivery but is unsuccessful, they will typically try again or leave a notification. Please follow the instructions on the notification.</li>
                    <li><strong>Incorrect Address:</strong> Please ensure your shipping address is correct at the time of order placement. We are not responsible for orders shipped to incorrect addresses provided by customers.</li>
                    <li><strong>Refused Delivery:</strong> If you refuse delivery of your order, you will be responsible for the return shipping charges and any restocking fees.</li>
                </ul>

                <h2 className="policy-subtitle">8. International Shipping</h2>
                <p>For international orders, please note that additional customs fees, import duties, or taxes may apply and are the responsibility of the recipient. International delivery times may vary significantly based on destination country and customs processing.</p>

                <h2 className="policy-subtitle">9. Shipping Restrictions</h2>
                <p>Certain items may have special shipping requirements or restrictions, such as fragile items requiring special packaging, perishable goods with limited shipping options, or high-value items requiring signature confirmation.</p>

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

export default ShippingPolicy;
