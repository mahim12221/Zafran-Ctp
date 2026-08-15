import React from 'react';
import {
  X,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Package,
  ArrowRight,
  Printer,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

export const OrderTrackingModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    selectedOrderForTracking,
    orders,
    setSelectedOrderForTracking,
    updateOrderStatus,
    formatBDT,
  } = useStore();

  if (activeModal !== 'order-tracking') return null;

  const currentOrder = selectedOrderForTracking || (orders.length > 0 ? orders[0] : null);

  if (!currentOrder) {
    return (
      <div
        id="order-tracking-modal-overlay"
        className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={() => setActiveModal(null)}
      >
        <div
          className="bg-[#FAF9F6] rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-2xl border border-[#E5E0D8]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center mx-auto text-[#7D7971] border border-[#E5E0D8]">
            <Truck className="w-8 h-8 text-[#5A5A40]" />
          </div>
          <h3 className="text-lg font-bold text-[#2C2C2C]">No Orders Placed Yet</h3>
          <p className="text-xs text-[#7D7971]">
            Place your first order with Cash on Delivery or bKash to start tracking parcel journey in real time.
          </p>
          <button
            onClick={() => setActiveModal(null)}
            className="px-6 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-[#FAF9F6] text-xs font-bold rounded-xl cursor-pointer"
          >
            Go Shopping
          </button>
        </div>
      </div>
    );
  }

  const steps: Array<{ status: OrderStatus; label: string; icon: any }> = [
    { status: 'placed', label: 'Order Placed', icon: Clock },
    { status: 'confirmed', label: 'Vendor Confirmed', icon: Package },
    { status: 'processing', label: 'Packed & Dispatched', icon: ShieldCheck },
    { status: 'shipped', label: 'In Courier Transit', icon: Truck },
    { status: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
    { status: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  const statusOrderIndex = steps.findIndex((s) => s.status === currentOrder.status);

  // Demo simulation trigger to advance status
  const handleAdvanceStatus = () => {
    const nextIndex = statusOrderIndex + 1;
    if (nextIndex < steps.length) {
      const nextStatus = steps[nextIndex].status;
      updateOrderStatus(currentOrder.id, nextStatus);
    }
  };

  return (
    <div
      id="order-tracking-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="order-tracking-modal-content"
        className="bg-[#FAF9F6] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E5E0D8] flex items-center justify-between bg-[#F4F1EA]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl text-[#2C2C2C]">
                Live Order Tracker
              </span>
              <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black uppercase rounded-full">
                {currentOrder.status.replace(/_/g, ' ')}
              </span>
            </div>
            <p className="text-xs text-[#7D7971] mt-0.5">
              Order ID: <strong className="text-[#2C2C2C]">{currentOrder.orderNumber}</strong> • Placed on{' '}
              {currentOrder.orderDate}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-xl transition-colors hidden sm:block cursor-pointer"
              title="Print Order Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Visual Progress Stepper */}
          <div className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8]">
            <div className="relative flex items-center justify-between">
              {/* Connecting Bar */}
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-[#E5E0D8] -z-0" />
              <div
                className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-[#5A5A40] transition-all duration-500 -z-0"
                style={{
                  width: `${Math.max(0, (statusOrderIndex / (steps.length - 1)) * 100)}%`,
                }}
              />

              {steps.map((step, idx) => {
                const isPassed = idx <= statusOrderIndex;
                const isCurrent = idx === statusOrderIndex;
                const IconComponent = step.icon;

                return (
                  <div key={step.status} className="flex flex-col items-center relative z-10">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all ${
                        isCurrent
                          ? 'bg-[#5A5A40] text-[#FAF9F6] ring-4 ring-[#EDE8DF] shadow-md scale-110'
                          : isPassed
                          ? 'bg-[#484833] text-[#FAF9F6]'
                          : 'bg-white border-2 border-[#D8D2C2] text-[#A8A295]'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold mt-2 text-center max-w-[65px] leading-tight ${
                        isCurrent
                          ? 'text-[#5A5A40] font-extrabold'
                          : isPassed
                          ? 'text-[#2C2C2C]'
                          : 'text-[#A8A295]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Advance Status Button for Demo Testing */}
            {statusOrderIndex < steps.length - 1 && (
              <div className="mt-6 pt-3 border-t border-[#E5E0D8] flex items-center justify-between">
                <span className="text-[11px] text-[#7D7971]">
                  Simulation test: Advance parcel to next step
                </span>
                <button
                  onClick={handleAdvanceStatus}
                  className="px-3 py-1 bg-[#2C2C2C] hover:bg-[#1E2319] text-[#FAF9F6] text-xs font-bold rounded-lg flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                >
                  <span>Simulate Next Status</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Courier & Delivery OTP Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Courier Dispatch Card */}
            <div className="p-4 bg-[#242A1D] text-[#FAF9F6] border border-[#383E31] rounded-2xl space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#2E3626] border border-[#4A543E] flex items-center justify-center text-[#D8D2C2]">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#A8A295]">Assigned Logistics</div>
                    <div className="text-sm font-black text-[#FAF9F6]">
                      {currentOrder.courierDetails.name}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 bg-[#2E3626] text-[#FAF9F6] rounded border border-[#4A543E]">
                  Express BD
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-[#D8D2C2] pt-1">
                <div className="flex justify-between">
                  <span>Tracking Consignment:</span>
                  <strong className="text-[#FAF9F6] font-mono">
                    {currentOrder.courierDetails.trackingId}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Rider:</span>
                  <strong className="text-[#FAF9F6]">
                    {currentOrder.courierDetails.riderName || 'Md. Al-Amin'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Rider Mobile:</span>
                  <a
                    href={`tel:${currentOrder.courierDetails.riderPhone}`}
                    className="text-[#FAF9F6] font-bold hover:underline flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3 text-[#D8D2C2]" />
                    {currentOrder.courierDetails.riderPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Delivery OTP & Payment Verification Card */}
            <div className="p-4 bg-[#F4F1EA] border border-[#E5E0D8] rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[#2C2C2C]">Security OTP & Payment</div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] rounded">
                  {currentOrder.paymentMethod.toUpperCase()} ({currentOrder.paymentStatus.toUpperCase()})
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#E5E0D8]">
                <div>
                  <div className="text-[10px] font-semibold text-[#7D7971]">
                    Handover Delivery OTP
                  </div>
                  <div className="text-xs text-[#2C2C2C]">Show to rider upon delivery</div>
                </div>
                <div className="text-xl font-black font-mono tracking-widest text-[#5A5A40] bg-[#EDE8DF] px-3 py-1 rounded-lg border border-[#D8D2C2]">
                  {currentOrder.courierDetails.deliveryOtp || '7492'}
                </div>
              </div>

              <div className="text-[11px] text-[#6E6A61]">
                {currentOrder.paymentMethod === 'cod' ? (
                  <span className="text-[#8C3E3E] font-semibold">
                    Amount to Pay Rider: {formatBDT(currentOrder.totalAmount)}
                  </span>
                ) : (
                  <span className="text-[#5A5A40] font-semibold">
                    Payment Verified (TXN: {currentOrder.transactionId || 'PAID-ONLINE'})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Real-time Tracking Events Log */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#2C2C2C]">
              Live Activity Timeline (ট্র্যাকিং বিবরণ)
            </h4>
            <div className="space-y-3 border-l-2 border-[#5A5A40] ml-3 pl-4">
              {currentOrder.trackingHistory.map((event, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-[#5A5A40] ring-4 ring-[#FAF9F6]" />
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-[#2C2C2C]">{event.title}</span>
                    <span className="text-[11px] text-[#7D7971]">{event.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#6E6A61]">{event.description}</p>
                  <div className="text-[11px] text-[#7D7971] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#5A5A40]" />
                    <span>{event.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Address & Ordered Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E0D8] text-xs">
            {/* Address */}
            <div className="p-3.5 bg-[#F4F1EA] rounded-xl border border-[#E5E0D8] space-y-1.5">
              <div className="font-bold text-[#2C2C2C] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>Delivery Address (বাংলাদেশ)</span>
              </div>
              <div className="text-[#2C2C2C] font-semibold">
                {currentOrder.deliveryAddress.receiverName} ({currentOrder.deliveryAddress.phone})
              </div>
              <div className="text-[#6E6A61]">{currentOrder.deliveryAddress.streetAddress}</div>
              <div className="text-[#7D7971] font-medium">
                {currentOrder.deliveryAddress.upazila}, {currentOrder.deliveryAddress.district},{' '}
                {currentOrder.deliveryAddress.division}
              </div>
              {currentOrder.deliveryAddress.landmark && (
                <div className="text-[#A8A295] text-[11px]">
                  Landmark: {currentOrder.deliveryAddress.landmark}
                </div>
              )}
            </div>

            {/* Items Summary */}
            <div className="p-3.5 bg-[#F4F1EA] rounded-xl border border-[#E5E0D8] space-y-2">
              <div className="font-bold text-[#2C2C2C] flex items-center justify-between">
                <span>Order Summary</span>
                <span className="text-[#5A5A40] font-black">
                  {formatBDT(currentOrder.totalAmount)}
                </span>
              </div>
              <div className="space-y-1 max-h-24 overflow-y-auto">
                {currentOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-[11px] text-[#6E6A61]">
                    <span className="truncate max-w-[180px]">
                      {item.quantity}x {item.product.title}
                    </span>
                    <span className="font-semibold text-[#2C2C2C]">
                      {formatBDT(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
