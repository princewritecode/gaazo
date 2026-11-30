function roundCurrency(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

export function calcPrices(orderItems) {
  const itemsPrice = roundCurrency(
    orderItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );
  const shippingPrice = roundCurrency(itemsPrice > 100 ? 0 : 10);
  const taxPrice = roundCurrency(0.15 * itemsPrice);
  const totalPrice = roundCurrency(itemsPrice + shippingPrice + taxPrice);

  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
}
