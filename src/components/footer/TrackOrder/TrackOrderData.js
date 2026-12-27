export const TRACK_ORDER_STATUS_STEPS = [
  "Order Placed",
  "In Transit",
  "Delivered",
];

export const SAMPLE_ORDERS = {
  "OFG-2026-8841": {
    id: "OFG-2026-8841",
    email: "client@offgrid.studio",
    status: "In Transit",
    eta: "Tue, 29 Dec 2026",
    carrier: "BlueDart Atelier Express",
    trackingNumber: "BD99482710IN",
    shippingTo: "DLF Cyber City, Gurugram, HR",
    placedOn: "25 Dec 2026",
    progressPercent: 68,
    items: [
      {
        name: "Obsidian Heavyweight Hoodie",
        variant: "Size L • Matte Black",
        qty: 1,
        price: "₹8,900",
      },
      {
        name: "Noir Utility Cargo Trousers",
        variant: "Size 32 • Charcoal",
        qty: 1,
        price: "₹7,400",
      },
    ],
    timeline: [
      {
        title: "Order Confirmed",
        desc: "Your order has been received at our New Delhi atelier.",
        date: "25 Dec, 11:20 AM",
        done: true,
      },
      {
        title: "Quality Check & Packed",
        desc: "Hand-inspected and sealed in archival OFFGRID packaging.",
        date: "26 Dec, 03:45 PM",
        done: true,
      },
      {
        title: "In Transit",
        desc: "Dispatched from New Delhi Hub towards Gurugram facility.",
        date: "27 Dec, 09:10 AM",
        done: true,
        active: true,
      },
      {
        title: "Out for Delivery",
        desc: "Courier will contact you prior to arrival.",
        date: "Expected 29 Dec",
        done: false,
      },
    ],
  },
  "OFG-2026-7710": {
    id: "OFG-2026-7710",
    email: "atelier@offgrid.studio",
    status: "Delivered",
    eta: "Delivered on 24 Dec 2026",
    carrier: "DHL Express Priority",
    trackingNumber: "DHL77104422",
    shippingTo: "Bandra West, Mumbai, MH",
    placedOn: "20 Dec 2026",
    progressPercent: 100,
    items: [
      {
        name: "Raw Selvedge Denim Jacket",
        variant: "Size M • Indigo Wash",
        qty: 1,
        price: "₹14,500",
      },
    ],
    timeline: [
      {
        title: "Order Confirmed",
        desc: "Your order has been received at our atelier.",
        date: "20 Dec, 10:05 AM",
        done: true,
      },
      {
        title: "Quality Check & Packed",
        desc: "Hand-inspected and sealed in archival OFFGRID packaging.",
        date: "21 Dec, 01:30 PM",
        done: true,
      },
      {
        title: "In Transit",
        desc: "Cleared Mumbai sorting facility.",
        date: "23 Dec, 06:15 AM",
        done: true,
      },
      {
        title: "Delivered",
        desc: "Signed and received at front desk.",
        date: "24 Dec, 02:40 PM",
        done: true,
        active: true,
      },
    ],
  },
};

export const TRACK_SUPPORT_INFO = {
  eyebrow: "Delivery Assistance",
  title: "Issue with your shipment?",
  description:
    "Our logistics concierges are available 24 hours a day to help with delays, address changes, or express rerouting.",
  email: "concierge@offgrid.studio",
  phoneHref: "tel:+918009906343",
  phoneLabel: "Call Support",
};
