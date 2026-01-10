import { SummerButton } from "@/components/ui/summer-button";
import { SummerCard, SummerCardContent, SummerCardHeader } from "@/components/ui/summer-card";
import { CreditCard, Truck, Shield, ArrowLeft, ArrowRight } from "lucide-react";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50 py-12">
      <div className="premium-container">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <SummerButton variant="ghost" size="sm" className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cart
            </SummerButton>
          </div>
          <h1 className="premium-heading text-3xl md:text-4xl text-neutral-900 mb-2">
            Checkout
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <span className="ml-2 text-sm font-medium">Information</span>
            </div>
            <div className="w-8 h-px bg-neutral-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-neutral-300 text-neutral-600 rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <span className="ml-2 text-sm text-neutral-500">Shipping</span>
            </div>
            <div className="w-8 h-px bg-neutral-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-neutral-300 text-neutral-600 rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <span className="ml-2 text-sm text-neutral-500">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  Contact Information
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </SummerCardContent>
            </SummerCard>

            {/* Shipping Address */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  Shipping Address
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      State
                    </label>
                    <select className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300">
                      <option>NY</option>
                      <option>CA</option>
                      <option>TX</option>
                      <option>FL</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="10001"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="same-as-billing"
                    className="w-4 h-4 text-pink-500 border-neutral-300 rounded focus:ring-pink-400"
                  />
                  <label htmlFor="same-as-billing" className="text-sm text-neutral-600">
                    Same as billing address
                  </label>
                </div>
              </SummerCardContent>
            </SummerCard>

            {/* Shipping Method */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  Shipping Method
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-3">
                <label className="flex items-center justify-between p-4 border-2 border-pink-200 rounded-lg bg-pink-50 cursor-pointer">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="shipping"
                      defaultChecked
                      className="w-4 h-4 text-pink-500 border-neutral-300 focus:ring-pink-400"
                    />
                    <div className="ml-3">
                      <p className="font-medium text-neutral-900">Standard Shipping</p>
                      <p className="text-sm text-neutral-600">5-7 business days</p>
                    </div>
                  </div>
                  <span className="font-medium text-green-600">FREE</span>
                </label>

                <label className="flex items-center justify-between p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-neutral-300">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="shipping"
                      className="w-4 h-4 text-pink-500 border-neutral-300 focus:ring-pink-400"
                    />
                    <div className="ml-3">
                      <p className="font-medium text-neutral-900">Express Shipping</p>
                      <p className="text-sm text-neutral-600">2-3 business days</p>
                    </div>
                  </div>
                  <span className="font-medium text-neutral-900">$15.00</span>
                </label>

                <label className="flex items-center justify-between p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:border-neutral-300">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="shipping"
                      className="w-4 h-4 text-pink-500 border-neutral-300 focus:ring-pink-400"
                    />
                    <div className="ml-3">
                      <p className="font-medium text-neutral-900">Overnight Shipping</p>
                      <p className="text-sm text-neutral-600">Next business day</p>
                    </div>
                  </div>
                  <span className="font-medium text-neutral-900">$35.00</span>
                </label>
              </SummerCardContent>
            </SummerCard>

            {/* Payment Method */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  Payment Method
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                {/* Credit Card Form */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full px-4 py-3 pr-12 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="1234 5678 9012 3456"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300"
                      placeholder="123"
                    />
                  </div>
                </div>

                {/* Alternative Payment Methods */}
                <div className="border-t pt-4">
                  <p className="text-sm font-medium text-neutral-700 mb-3">
                    Or pay with
                  </p>
                  <div className="flex space-x-4">
                    <button className="flex-1 py-3 px-4 border-2 border-neutral-200 rounded-lg hover:border-neutral-300 transition-colors font-medium">
                      PayPal
                    </button>
                    <button className="flex-1 py-3 px-4 border-2 border-neutral-200 rounded-lg hover:border-neutral-300 transition-colors font-medium">
                      Apple Pay
                    </button>
                    <button className="flex-1 py-3 px-4 border-2 border-neutral-200 rounded-lg hover:border-neutral-300 transition-colors font-medium">
                      Google Pay
                    </button>
                  </div>
                </div>
              </SummerCardContent>
            </SummerCard>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <SummerCard variant="featured">
              <SummerCardHeader>
                <h3 className="font-semibold text-xl text-neutral-900">
                  Order Summary
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                {/* Order Items Summary */}
                <div className="space-y-3 pb-4 border-b border-neutral-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-600">Linen Blend Tank Top × 2</span>
                    <span className="font-medium">$99.98</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-600">Floral Maxi Dress × 1</span>
                    <span className="font-medium">$89.99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-600">Bikini Set × 1</span>
                    <span className="font-medium">$69.99</span>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-medium">$259.96</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-$15.00</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span className="font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Tax</span>
                    <span className="font-medium">$24.50</span>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-neutral-200 pt-4">
                  <div className="flex justify-between text-lg font-semibold text-neutral-900">
                    <span>Total</span>
                    <span>$269.46</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <SummerButton variant="premium" size="lg" className="w-full">
                  Place Order
                  <ArrowRight className="w-5 h-5 ml-2" />
                </SummerButton>

                {/* Trust Badges */}
                <div className="text-center space-y-3 pt-4">
                  <div className="flex items-center justify-center space-x-6 text-sm text-neutral-500">
                    <div className="flex items-center">
                      <Truck className="w-4 h-4 mr-1" />
                      <span>Free Shipping</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="w-4 h-4 mr-1" />
                      <span>Secure Payment</span>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400">
                    By placing your order, you agree to our Terms & Conditions
                  </p>
                </div>
              </SummerCardContent>
            </SummerCard>
          </div>
        </div>
      </div>
    </div>
  );
}