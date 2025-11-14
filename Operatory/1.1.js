/*
Problemy:

a + b łączy stringi zamiast dodawać liczby.

a == 5 porównuje z rzutowaniem typu (może dać nieoczekiwany wynik).

wynik3 = licznik++ zapisuje wartość przed inkrementacją, więc wynik to stara wartość.

Poprawiony kod:

let a = 5;
let b = 3;

let wynik1 = a + b;
let wynik2 = a === 5;
let licznik = 0;

licznik++;
let wynik3 = ++licznik;

console.log("Wynik1:", wynik1, "Wynik2:", wynik2, "Wynik3:", wynik3);

Korzyści:

Operacje matematyczne działają prawidłowo dzięki użyciu typów liczbowych.

Porównanie ścisłe (===) eliminuje błędy konwersji typów.

Użycie ++licznik zwraca aktualną wartość po zwiększeniu, co jest bardziej intuicyjne w tym przypadku.
 */