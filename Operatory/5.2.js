class OfferComparison {
    constructor(offerA, offerB) {
        this.offerA = offerA;
        this.offerB = offerB;
        this.similarity = 0;
        this.differences = {};
        this.anomalies = [];
    }

    validateOffer(offer) {
        if (typeof offer.price !== 'number' || offer.price <= 0) throw new Error('Nieprawidłowa cena');
        if (typeof offer.currency !== 'string') throw new Error('Nieprawidłowa waluta');
        if (!offer.date) throw new Error('Brak daty ważności');
        if (offer.supplier && typeof offer.supplier !== 'string') throw new Error('Nieprawidłowy dostawca');
    }

    parseDate(date) {
        if (date instanceof Date) return date;
        return new Date(date);
    }

    fuzzyCompare(valueA, valueB, tolerance=0.01) {
        if (typeof valueA === 'number' && typeof valueB === 'number') {
            return Math.abs(valueA - valueB) / ((valueA + valueB) / 2) <= tolerance;
        }
        return valueA === valueB;
    }

    compare() {
        this.validateOffer(this.offerA);
        this.validateOffer(this.offerB);

        let fields = ['price','currency','date','supplier'];
        let matches = 0;

        for (let field of fields) {
            let valA = this.offerA[field];
            let valB = this.offerB[field];
            if (field === 'date') {
                valA = this.parseDate(valA);
                valB = this.parseDate(valB);
            }
            if (valA === valB) {
                matches++;
            } else if (this.fuzzyCompare(valA,valB)) {
                matches++;
                this.differences[field] = {a: valA, b: valB};
            } else {
                this.differences[field] = {a: valA, b: valB};
            }
        }

        this.similarity = Math.round((matches / fields.length) * 100);

        if (this.offerA.price < 0.5 * this.offerB.price) this.anomalies.push('Cena A znacznie niższa');
        if (this.offerA.price > 2 * this.offerB.price) this.anomalies.push('Cena A znacznie wyższa');

        if (this.similarity === 100) return 'Identyczne';
        if (this.similarity >= 75) return 'Podobne';
        return 'Różne';
    }

    report() {
        return {
            similarity: this.similarity,
            differences: this.differences,
            anomalies: this.anomalies,
            classification: this.compare()
        };
    }
}

const offer1 = { price: 1000, currency: 'PLN', date: '2025-12-31', supplier: 'DostawcaA' };
const offer2 = { price: 1005, currency: 'PLN', date: new Date('2025-12-31'), supplier: 'DostawcaA' };
const offer3 = { price: 500, currency: 'PLN', date: '2025-11-30', supplier: 'DostawcaB' };

const comp1 = new OfferComparison(offer1, offer2);
console.log(comp1.report());

const comp2 = new OfferComparison(offer1, offer3);
console.log(comp2.report());