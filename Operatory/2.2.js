
const BASE_SHIPPING = 15;
const Stats = {
    totalShipments: 0,
    totalCost: 0,
    operationsCount: 0,
    incrementOp() { this.operationsCount++; },
    addShipment(cost) {
        this.totalShipments++;
        this.totalCost += cost;
    },
    removeLastShipment(cost) {
        if (this.totalShipments > 0) {
            this.totalShipments--;
            this.totalCost -= cost;
        }
    },
    averageCost() {
        return this.totalShipments === 0 ? 0 : this.totalCost / this.totalShipments;
    }
};
function normalizeInput(order = {}) {

    const weight = Number(order.weight ?? 0);
    const distance = Number(order.distance ?? 0);
    const value = Number(order.value ?? 0);
    const isExpress = Boolean(order.isExpress ?? false);
    return { weight: Math.max(0, weight), distance: Math.max(0, distance), value: Math.max(0, value), isExpress };
}

function weightSurcharge(weight) {

    const extraKg = weight - 2;
    const surcharge = (extraKg > 0) ? extraKg * 2 : 0;
    return Math.max(0, surcharge);
}

function distanceDiscountFactor(distance) {

    const fullHundreds = Math.floor(distance / 100);
    const rawDiscount = fullHundreds * 0.05;
    const discount = Math.min(rawDiscount, 0.50);
    const remainderKm = distance % 100;
    return { discount, fullHundreds, remainderKm };
}

function expressSurcharge(isExpress, baseCost) {
    return isExpress ? (2 * BASE_SHIPPING) : 0;
}

function insuranceCost(value) {

    const raw = value * 0.01;
    return raw < 5 ? 5 : raw;
}

function roundToGrosze(amount) {

    const factor = 10 ** 2;
    return Math.round(amount * factor) / factor;
}


function calculateDeliveryCost(orderInput) {
    Stats.incrementOp();

    const order = normalizeInput(orderInput);


    const base = BASE_SHIPPING;
    const weightCharge = weightSurcharge(order.weight);
    const expressCharge = expressSurcharge(order.isExpress, base);
    const preDiscountDelivery = base + weightCharge + expressCharge;

    const { discount, fullHundreds, remainderKm } = distanceDiscountFactor(order.distance);

    const deliveryAfterDiscount = preDiscountDelivery * (1 - discount);

    const insurance = insuranceCost(order.value);

    let final = deliveryAfterDiscount + insurance;

    final = roundToGrosze(final);

    // Statystyki
    Stats.addShipment(final);

    const costWithoutDiscounts = (base + weightCharge + 0) + insurance;
    const savings = roundToGrosze(costWithoutDiscounts - final);
    return {
        final,
        breakdown: {
            base,
            weightCharge,
            expressCharge,
            preDiscountDelivery,
            discountPercent: discount * 100,
            fullHundreds,
            remainderKm,
            deliveryAfterDiscount,
            insurance
        },
        costWithoutDiscounts,
        savings
    };
}
function compareOptions(orderInput, options) {
    const results = options.map(opt => {
        const modified = Object.assign({}, orderInput, { isExpress: opt.isExpress });
        const res = calculateDeliveryCost(modified);
        return { label: opt.label, ...res };
    });
    return results;
}
