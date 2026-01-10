import { SummerButton } from "@/components/ui/summer-button";
import { SummerCard, SummerCardContent, SummerCardHeader } from "@/components/ui/summer-card";
import Link from "next/link";
import { CheckCircle, Package, Truck, Mail, Phone, ArrowRight, Home } from "lucide-react";

export default function OrderConfirmationPage() {
  const orderNumber = "SF-2024-" + Math.random().toString(36).substr(2, 9).toUpperCase();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50 py-12">
      <div className="premium-container">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="premium-heading text-3xl md:text-4xl text-neutral-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Information */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-xl text-neutral-900">
                  Order Information
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-neutral-500 mb-1">Order Number</p>
                    <p className="font-semibold text-lg text-neutral-900">{orderNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 mb-1">Order Date</p>
                    <p className="font-semibold text-lg text-neutral-900">
                      {new Date().toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-neutral-500 mb-1">Email</p>
                    <p className="font-medium text-neutral-900">customer@example.com</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 mb-1">Shipping Method</p>
                    <p className="font-medium text-neutral-900">Standard Shipping (5-7 days)</p>
                  </div>
                </div>
              </SummerCardContent>
            </SummerCard>

            {/* Order Items */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-xl text-neutral-900">
                  Order Items
                </h3>
              </SummerCardHeader>
              <SummerCardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 py-4 border-b border-neutral-200">
                    <div className="w-20 h-20 bg-neutral-100 rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=80&h=80&fit=crop"
                        alt="Linen Blend Tank Top"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-neutral-900">Linen Blend Tank Top</h4>
                      <p className="text-sm text-neutral-600">Color: White | Size: M</p>
                      <p className="text-sm text-neutral-600">Quantity: 2</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-900">$99.98</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 py-4 border-b border-neutral-200">
                    <div className="w-20 h-20 bg-neutral-100 rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80&h=80&fit=crop"
                        alt="Floral Maxi Dress"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-neutral-900">Floral Maxi Dress</h4>
                      <p className="text-sm text-neutral-600">Color: Floral | Size: L</p>
                      <p className="text-sm text-neutral-600">Quantity: 1</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-900">$89.99</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 py-4">
                    <div className="w-20 h-20 bg-neutral-100 rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=80&h=80&fit=crop"
                        alt="High-Waist Bikini Set"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-neutral-900">High-Waist Bikini Set</h4>
                      <p className="text-sm text-neutral-600">Color: Coral | Size: M</p>
                      <p className="text-sm text-neutral-600">Quantity: 1</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-900">$69.99</p>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="border-t border-neutral-200 pt-6 mt-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-neutral-600">
                      <span>Subtotal</span>
                      <span>$259.96</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-$15.00</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>Shipping</span>
                      <span>FREE</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>Tax</span>
                      <span>$24.50</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-neutral-900 pt-2 border-t border-neutral-200">
                      <span>Total</span>
                      <span>$269.46</span>
                    </div>
                  </div>
                </div>
              </SummerCardContent>
            </SummerCard>

            {/* Shipping Address */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-xl text-neutral-900">
                  Shipping Address
                </h3>
              </SummerCardHeader>
              <SummerCardContent>
                <div className="bg-neutral-50 rounded-lg p-4">
                  <p className="font-medium text-neutral-900 mb-2">Jane Doe</p>
                  <p className="text-neutral-600">
                    123 Main Street<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                  <div className="mt-4 space-y-1">
                    <p className="text-sm text-neutral-600">
                      <strong>Phone:</strong> +1 (555) 123-4567
                    </p>
                    <p className="text-sm text-neutral-600">
                      <strong>Email:</strong> customer@example.com
                    </p>
                  </div>
                </div>
              </SummerCardContent>
            </SummerCard>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Next Steps */}
            <SummerCard variant="featured">
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  What's Next?
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900 mb-1">Confirmation Email</h4>
                    <p className="text-sm text-neutral-600">
                      We've sent a confirmation email with your order details to customer@example.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Package className="w-4 h-4 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900 mb-1">Order Processing</h4>
                    <p className="text-sm text-neutral-600">
                      Your order will be processed within 1-2 business days
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Truck className="w-4 h-4 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900 mb-1">Shipping</h4>
                    <p className="text-sm text-neutral-600">
                      You'll receive tracking information once your order ships
                    </p>
                  </div>
                </div>
              </SummerCardContent>
            </SummerCard>

            {/* Track Order */}
            <SummerButton variant="premium" size="lg" className="w-full">
              Track Your Order
              <ArrowRight className="w-5 h-5 ml-2" />
            </SummerButton>

            {/* Customer Support */}
            <SummerCard>
              <SummerCardHeader>
                <h3 className="font-semibold text-lg text-neutral-900">
                  Need Help?
                </h3>
              </SummerCardHeader>
              <SummerCardContent className="space-y-4">
                <p className="text-sm text-neutral-600">
                  Our customer support team is here to help with any questions about your order.
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-pink-600" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Phone Support</p>
                      <p className="text-sm text-neutral-600">1-800-SUMMER</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-pink-600" />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Email Support</p>
                      <p className="text-sm text-neutral-600">support@summerfashion.com</p>
                    </div>
                  </div>
                </div>

                <SummerButton variant="outline" size="sm" className="w-full">
                  Contact Support
                </SummerButton>
              </SummerCardContent>
            </SummerCard>

            {/* Continue Shopping */}
            <Link href="/">
              <SummerButton variant="outline" size="lg" className="w-full">
                <Home className="w-5 h-5 mr-2" />
                Continue Shopping
              </SummerButton>
            </Link>
          </div>
        </div>

        {/* Order Timeline */}
        <SummerCard>
          <SummerCardHeader>
            <h3 className="font-semibold text-xl text-neutral-900">
              Order Timeline
            </h3>
          </SummerCardHeader>
          <SummerCardContent>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-neutral-200"></div>
              
              <div className="relative flex items-start space-x-4 pb-8">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900">Order Placed</h4>
                  <p className="text-sm text-neutral-600">Your order has been successfully placed</p>
                  <p className="text-xs text-neutral-500 mt-1">{new Date().toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="relative flex items-start space-x-4 pb-8">
                <div className="w-8 h-8 bg-neutral-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div className="opacity-50">
                  <h4 className="font-medium text-neutral-900">Processing</h4>
                  <p className="text-sm text-neutral-600">Order is being prepared</p>
                  <p className="text-xs text-neutral-500 mt-1">Expected: Tomorrow</p>
                </div>
              </div>

              <div className="relative flex items-start space-x-4 pb-8">
                <div className="w-8 h-8 bg-neutral-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck className="w-4 h-4 text-white" />
                </div>
                <div className="opacity-50">
                  <h4 className="font-medium text-neutral-900">Shipped</h4>
                  <p className="text-sm text-neutral-600">Order is on its way</p>
                  <p className="text-xs text-neutral-500 mt-1">Expected: In 2-3 days</p>
                </div>
              </div>

              <div className="relative flex items-start space-x-4">
                <div className="w-8 h-8 bg-neutral-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-4 h-4 text-white" />
                </div>
                <div className="opacity-50">
                  <h4 className="font-medium text-neutral-900">Delivered</h4>
                  <p className="text-sm text-neutral-600">Order has been delivered</p>
                  <p className="text-xs text-neutral-500 mt-1">Expected: In 5-7 days</p>
                </div>
              </div>
            </div>
          </SummerCardContent>
        </SummerCard>
      </div>
    </div>
  );
}