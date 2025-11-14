let waga = 70;
let wzrost = 175;

let wzrostWMetrach = wzrost / 100;

let bmi1 = waga / (wzrostWMetrach * wzrostWMetrach);
let bmi2 = waga / Math.pow(wzrostWMetrach, 2);

bmi1 = Number(bmi1.toFixed(2));
bmi2 = Number(bmi2.toFixed(2));

let licznikPomiarow = 0;
licznikPomiarow += 1;
console.log("BMI:", bmi1, "Alternatywne BMI:", bmi2, "Pomiar nr:", licznikPomiarow);
