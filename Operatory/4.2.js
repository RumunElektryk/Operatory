class CreditEvaluation {
    constructor(profile) {
        this.age = profile.age;
        this.income = profile.income;
        this.creditHistoryDays = profile.creditHistoryDays;
        this.debtRatio = profile.debtRatio;
        this.employment = profile.employment;
        this.documents = profile.documents;
        this.score = profile.score;
        this.decision = null;
        this.reasons = [];
    }

    validateBasicRequirements() {
        let valid = true;
        if (this.age < 18 || this.age > 75) { valid = false; this.reasons.push('Wiek poza zakresem 18-75'); }
        if (this.income < 2000) { valid = false; this.reasons.push('Dochód poniżej 2000 PLN'); }
        if (this.creditHistoryDays > 90) { valid = false; this.reasons.push('Zaległości powyżej 90 dni'); }
        if (this.debtRatio > 0.4) { valid = false; this.reasons.push('Stosunek długu do dochodu > 40%'); }
        if (!(this.employment === 'stała' || this.employment === 'działalność')) { valid = false; this.reasons.push('Nieprawidłowy status zatrudnienia'); }
        if (!(this.documents.includes('dowód') && this.documents.includes('zarobki') && this.documents.includes('historia'))) { valid = false; this.reasons.push('Brak wymaganych dokumentów'); }
        return valid;
    }

    evaluate() {
        if (this.score < 300) { this.score = 300; }
        if (this.score > 850) { this.score = 850; }

        let basicValid = this.validateBasicRequirements();

        if (this.score < 500 || !basicValid) { this.decision = 'Odrzucony'; }
        else if (this.score >= 500 && this.score < 700) { this.decision = 'Warunkowo zaakceptowany'; }
        else if (this.score >= 700 && this.score < 800) { this.decision = 'Zaakceptowany'; }
        else if (this.score >= 800) { this.decision = 'Preferencyjny'; }

        if (!basicValid && this.decision !== 'Odrzucony') { this.decision = 'Odrzucony'; }

        return {
            score: this.score,
            decision: this.decision,
            reasons: this.reasons
        };
    }
}

const profiles = [
    { age: 25, income: 2500, creditHistoryDays: 0, debtRatio: 0.2, employment: 'stała', documents: ['dowód','zarobki','historia'], score: 720 },
    { age: 30, income: 1800, creditHistoryDays: 0, debtRatio: 0.3, employment: 'stała', documents: ['dowód','zarobki','historia'], score: 650 },
    { age: 40, income: 4000, creditHistoryDays: 100, debtRatio: 0.25, employment: 'działalność', documents: ['dowód','zarobki','historia'], score: 800 },
    { age: 50, income: 5000, creditHistoryDays: 0, debtRatio: 0.35, employment: 'stała', documents: ['dowód','zarobki'], score: 850 }
];

for (let p of profiles) {
    const evalSystem = new CreditEvaluation(p);
    console.log(evalSystem.evaluate());
}
