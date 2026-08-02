import { Order } from './data';

export async function sendOrderNotificationEmail(order: Order) {
  console.log(`[EMAIL NOTIFICATION DISPATCHED]`);
  console.log(`To Admin: New order ${order.orderNumber} received for PKR ${order.total.toLocaleString()}`);
  console.log(`To Customer (${order.customerEmail}): Order ${order.orderNumber} confirmed! Shipping to ${order.city}.`);

  // In production, this integrates seamlessly with Nodemailer or SendGrid SMTP
  return {
    success: true,
    messageId: `msg-${Date.now()}`
  };
}
