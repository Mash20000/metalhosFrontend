import { SITE } from '../config/site';
import { formatDateLong, formatTime } from './format';

export const whatsappUrl = (message, number = SITE.whatsappNumber) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

// Builds the prefilled order message the customer sends to the center.
export const buildOrderMessage = (order) =>
  [
    'NEW SERVICE ORDER - MAISHA POWER COUNSELLING CENTER',
    '',
    `Order Reference: ${order.orderReference}`,
    '',
    `Customer Name: ${order.customerName}`,
    '',
    `Phone Number: ${order.phone}`,
    '',
    `Service Requested: ${order.serviceName} (${order.counsellingType})`,
    '',
    `Number of Participants: ${order.participants}`,
    '',
    `Preferred Date: ${formatDateLong(order.preferredDate)}`,
    '',
    `Preferred Time: ${formatTime(order.preferredTime)}`,
    '',
    `Preferred Location: ${order.location}`,
    '',
    `Additional Information: ${order.additionalInformation || 'None'}`,
    '',
    'Please contact the customer to confirm the appointment.',
  ].join('\n');

export const orderWhatsappUrl = (order) => whatsappUrl(buildOrderMessage(order));

export const enquiryUrl = (text) => whatsappUrl(text);

export const orderEnquiryUrl = (order) =>
  whatsappUrl(`Hello Maisha Power Guidance and Counselling Center, I would like to follow up on my order ${order.orderReference} (${order.serviceName}). Current status: ${order.status}.`);
