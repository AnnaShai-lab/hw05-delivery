// delivery.js - Calculates delivery fee and free-delivery status for an order.
// Rules: Free delivery for members or orders >= 50; otherwise 3 + 0.5 per km.

// data
const orderTotal = 65;
const distanceKm = 4;
const isMember = false;

// calculation
const baseFee = 3;
const perKmRate = 0.5;
const freeDeliveryThreshold = 50;
const calculatedFee = baseFee + distanceKm * perKmRate;

// decision
let deliveryFee;
let isFreeDelivery;

if (isMember || orderTotal >= freeDeliveryThreshold) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  deliveryFee = calculatedFee;
  isFreeDelivery = false;
}

// result
const statusText = isFreeDelivery ? "Free delivery" : "Paid delivery";
console.log(
  `${statusText}: order ${orderTotal}, distance ${distanceKm} km, member=${isMember} -> fee ${deliveryFee}`
);
