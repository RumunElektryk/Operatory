function normalizeOrder(order) {
    return {
        value: Number(order?.value ?? 0),
        products: Number(order?.products ?? 0),
        hasPremium: Boolean(order?.hasPremium ?? false),
        promoCode: order?.promoCode ?? "",
        shippingCost: Number(order?.shippingCost ?? 15) // domyślna dostawa 15 PLN
    };
}

function calculateDiscount(order) {
    const eligibleForDiscount =
        order.promoCode === "PROMO10" || order.products > 5;

    const discount = eligibleForDiscount ? order.value * 0.10 : 0;

    return discount;
}

function checkFreeShipping(order) {
    return order.value > 100 && order.hasPremium;
}

function calculateFinalValue(order) {
    const discount = calculateDiscount(order);
    const freeShipping = checkFreeShipping(order);

    const shipping = freeShipping ? 0 : order.shippingCost;

    let finalValue = order.value - discount + shipping;


    finalValue = Number(finalValue.toFixed(2));

    return {
        finalValue,
        discount,
        freeShipping
    };
}

function verifyOrder(orderData) {
    const order = normalizeOrder(orderData);

    return calculateFinalValue(order);
}
