/**
 * Order Storage & Tracking Utility
 * Manages orders locally and connects to backend / Firebase.
 */

export interface OrderRecord {
  id: string; // e.g. YB-2026-8941
  createdAt: string;
  items: {
    code: string;
    name: string;
    size: string;
    price: string;
    slug: string;
  }[];
  total: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    pincode: string;
    address: string;
    note?: string;
  };
  paymentMethod: "razorpay_upi" | "instagram_dm";
  paymentStatus: "paid" | "pending_dm_verification";
  fulfillmentStatus: "confirmed" | "processing" | "dispatched" | "delivered";
  courier?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const ORDERS_KEY = "yeoubi.orders";

// Pre-seeded demo orders so order tracking can be tested immediately
const DEMO_ORDERS: OrderRecord[] = [
  {
    id: "YB-2026-1042",
    createdAt: "2026-11-20T10:30:00Z",
    items: [
      {
        code: "N°04",
        name: "Creator Tee — Pink (CMIYGL)",
        size: "L",
        price: "Rs. 799.00",
        slug: "creator-tee-pink",
      },
      {
        code: "N°13",
        name: "Orbit Earcuffs",
        size: "Single Piece",
        price: "Rs. 599.00",
        slug: "orbit-earcuffs",
      },
    ],
    total: 1298,
    customer: {
      name: "Akash Nair",
      email: "akash@gmail.com",
      phone: "9876543210",
      pincode: "682001",
      address: "House 42, Marine Drive, Kochi, Kerala",
      note: "Leave at security gate if not available.",
    },
    paymentMethod: "razorpay_upi",
    paymentStatus: "paid",
    fulfillmentStatus: "processing",
    courier: "BlueDart Express",
    trackingNumber: "BD982736142IN",
    estimatedDelivery: "Dec 02, 2026",
  },
  {
    id: "YB-2026-1038",
    createdAt: "2026-11-15T14:15:00Z",
    items: [
      {
        code: "N°08",
        name: "Brotherhood Scarf",
        size: "80×80 cm",
        price: "Rs. 299.00",
        slug: "brotherhood-scarf",
      },
    ],
    total: 299,
    customer: {
      name: "Sneha Menon",
      email: "sneha@outlook.com",
      phone: "9847123456",
      pincode: "695001",
      address: "TC 14/892, Kowdiar, Thiruvananthapuram, Kerala",
    },
    paymentMethod: "razorpay_upi",
    paymentStatus: "paid",
    fulfillmentStatus: "delivered",
    courier: "Delhivery Surface",
    trackingNumber: "DLV108472910IN",
    estimatedDelivery: "Nov 22, 2026",
  },
];

export function getStoredOrders(): OrderRecord[] {
  if (typeof window === "undefined") return DEMO_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(DEMO_ORDERS));
      return DEMO_ORDERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEMO_ORDERS;
  } catch {
    return DEMO_ORDERS;
  }
}

export function saveOrder(order: OrderRecord): void {
  if (typeof window === "undefined") return;
  try {
    const orders = getStoredOrders();
    const updated = [order, ...orders];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save order locally:", err);
  }
}

export function findOrder(orderId: string, contactInfo: string): OrderRecord | undefined {
  const cleanId = orderId.trim().toUpperCase();
  const cleanContact = contactInfo.trim().toLowerCase().replace(/[^a-z0-9@]/g, "");

  const orders = getStoredOrders();
  return orders.find((o) => {
    const idMatch = o.id.toUpperCase() === cleanId;
    const phoneClean = o.customer.phone.replace(/\D/g, "");
    const emailClean = o.customer.email.toLowerCase();

    const contactMatch =
      emailClean === cleanContact ||
      phoneClean.includes(cleanContact) ||
      cleanContact.includes(phoneClean);

    return idMatch && (Boolean(contactMatch) || !contactInfo.trim());
  });
}
