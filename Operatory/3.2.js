class LoyaltySystem {
    constructor(name) {
        this.name = name;
        this.totalSpent = 0;
        this.points = 0;
        this.usedPoints = 0;
        this.history = [];
        this.level = "Brąz";
    }

    updateLevel() {
        if (this.points >= 5000) this.level = "Złoto";
        else if (this.points >= 1000) this.level = "Srebro";
        else this.level = "Brąz";
    }

    earnPoints(amount, { weekend=false, vip=false, promo=false }={}) {
        this.totalSpent += amount;

        let base = Math.floor(amount / 10);
        let mult = 1;
        mult += weekend ? 0.5 : 0;
        mult += vip ? 1 : 0;
        mult += promo ? 2 : 0;

        base *= mult;
        this.points += base;

        this.history.push({ type: "earn", amount, points: base });
        this.updateLevel();
    }

    spendPoints(pointsToUse) {
        if (pointsToUse > this.points) return false;

        this.points -= pointsToUse;
        this.usedPoints += pointsToUse;

        let discount = (pointsToUse / 100) * 10;

        this.history.push({ type: "spend", points: pointsToUse, discount });
        this.updateLevel();

        return discount;
    }

    decayPoints(months) {
        for (let i = 0; i < months; i++) {
            if ((i + 1) % 6 === 0) {
                this.points *= 0.5;
                this.points = Math.floor(this.points);
                this.history.push({ type: "decay", month: i + 1, remaining: this.points });
            }
        }
        this.updateLevel();
    }

    simulateYear(purchases) {
        for (let p of purchases) {
            this.earnPoints(p.amount, p.bonus || {});
        }

        this.decayPoints(12);
    }

    report() {
        return {
            klient: this.name,
            wydatki: this.totalSpent,
            punktyAktualne: this.points,
            punktyWydane: this.usedPoints,
            poziom: this.level,
            historia: this.history
        };
    }
}

const klient = new LoyaltySystem("Jan");
klient.simulateYear([
    { amount: 120, bonus: { weekend: true } },
    { amount: 300, bonus: { vip: true } },
    { amount: 80 },
    { amount: 500, bonus: { promo: true } },
    { amount: 50 }
]);

klient.spendPoints(400);

console.log(klient.report());
