'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center space-x-2 text-dairy-green hover:underline mb-8">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <p className="text-lg">
            Last updated: <span className="font-semibold">{new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Pavan Milk Dairy Products website ("Website") and services ("Services"),
              you accept and agree to be bound by these Terms and Conditions ("Terms"). If you do not agree
              with any part of these Terms, you may not use our Services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Services Description</h2>
            <p>
              Pavan Milk Dairy Products provides an online platform for ordering fresh dairy products including
              milk, curd, ghee, and other dairy items for doorstep delivery in Pune, Maharashtra.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>Daily fresh milk delivery (5:00 AM - 8:00 AM)</li>
              <li>Dairy products: branded milk, local milk, curd, ghee</li>
              <li>Subscription and one-time orders</li>
              <li>Cash on Delivery and online payment options</li>
              <li>WhatsApp ordering and customer support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Orders and Pricing</h2>
            <h3 className="font-semibold text-gray-900 mb-2">Order Placement</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Orders can be placed via website, WhatsApp, or phone</li>
              <li>Minimum order value may apply for certain delivery areas</li>
              <li>Delivery charges vary by area and order value</li>
              <li>Free delivery on orders above ₹999 (subject to change)</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-4 mb-2">Pricing</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All prices are in Indian Rupees (INR) and include applicable taxes</li>
              <li>Prices are subject to change without prior notice</li>
              <li>Promotional prices valid only for the specified period</li>
              <li>Price displayed at checkout is final</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-4 mb-2">Order Confirmation</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Orders are confirmed via WhatsApp/call within 30 minutes</li>
              <li>We reserve the right to reject or cancel any order</li>
              <li>Out of stock items will be communicated for substitution</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Delivery</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Daily delivery between 5:00 AM - 8:00 AM</li>
              <li>Delivery areas subject to availability (check at checkout)</li>
              <li>Customer must be available to receive or provide delivery instructions</li>
              <li>We are not liable for delays due to force majeure, traffic, or weather</li>
              <li>Failed delivery attempts: we'll contact you for rescheduling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Payment</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Cash on Delivery (COD) - pay at doorstep</li>
              <li>Online payments via secure payment gateways</li>
              <li>UPI payments via QR code or payment link</li>
              <li>Payment must be completed for order fulfillment</li>
              <li>We do not store full card details on our servers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Subscription Service</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Daily, alternate day, or custom schedules available</li>
              <li>Modify or pause subscription anytime via WhatsApp</li>
              <li>Billing: weekly or monthly as chosen</li>
              <li>No long-term contracts or cancellation fees</li>
              <li>Price changes notified 7 days in advance</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Quality Guarantee</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All products FSSAI certified and quality tested</li>
              <li>Report quality issues within 2 hours of delivery</li>
              <li>Replacement or refund for genuine quality concerns</li>
              <li>We stand behind the freshness and purity of our products</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Returns and Refunds</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Quality complaints: replacement or full refund</li>
              <li>Wrong item delivered: free replacement + apology gift</li>
              <li>Damaged packaging: immediate replacement</li>
              <li>Change of mind: not applicable for perishable items</li>
              <li>Refunds processed within 3-5 business days</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. User Responsibilities</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide accurate contact and delivery information</li>
              <li>Be available for delivery or provide clear instructions</li>
              <li>Make timely payments for COD orders</li>
              <li>Report issues promptly for quick resolution</li>
              <li>Use services for personal, non-commercial purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, and designs on this Website are the property of Pavan Milk Dairy Products
              or its licensors. You may not reproduce, distribute, or create derivative works without written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Pavan Milk Dairy Products shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Pavan Milk Dairy Products from any claims, damages, or expenses
              arising from your use of the Services, violation of these Terms, or infringement of any rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Termination</h2>
            <p>
              We may suspend or terminate your access to the Services at any time for violation of these Terms,
              fraudulent activity, or non-payment. You may discontinue use at any time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">14. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India.
              Any disputes shall be subject to the exclusive jurisdiction of courts in Pune, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">15. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective upon posting.
              Continued use of Services constitutes acceptance of updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">16. Contact Information</h2>
            <p>For questions about these Terms, contact us:</p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>Email: legal@pavanmilk.com</li>
              <li>Phone: +91 8522802935</li>
              <li>Address: Pune, Maharashtra, India</li>
            </ul>
          </section>
        </div>

        <div className="mt-12 p-6 bg-dairy-green/5 rounded-2xl text-center">
          <p className="text-gray-600">
            By placing an order or using our services, you acknowledge that you have read, understood,
            and agree to these Terms and Conditions.
          </p>
        </div>
      </div>
    </div>
  )
}