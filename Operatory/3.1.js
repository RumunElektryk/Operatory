/* 1. Gdzie można zastosować operatory przypisania?

    W oryginale występują długie formy:



    kosztCalkowity = kosztCalkowity + (...) → można użyć +=

    kosztCalkowity = kosztCalkowity - (...) → można użyć -=

    kosztCalkowity = kosztCalkowity + doplataTransport → +=

    kosztCalkowity = kosztCalkowity * (...) → *=



    2. Przepisany kod z użyciem operatorów przypisania
    
     */
let kosztBazowy = 50;
let kosztPorcji = 15;
let liczbaPorcji = 8;

let kosztCalkowity = kosztBazowy;

// Dopisujemy koszt porcji
kosztCalkowity += kosztPorcji * liczbaPorcji;

let rabat = 10; // 10%

// Odejmujemy rabat
kosztCalkowity -= kosztCalkowity * (rabat / 100);

let doplataTransport = 25;

// Dodajemy dopłatę transportową
kosztCalkowity += doplataTransport;

let podatek = 23; // 23% VAT

// Mnożymy o podatek
kosztCalkowity *= 1 + (podatek / 100);

console.log("Koszt końcowy:", kosztCalkowity.toFixed(2));



/*
3. Ta wersja jest lepsza bo:
Jest krótsza
Operatory przypisania (+=, -=, *=, /=, %=) skracają zapi.

Mniejsza podatność na błędy (bo kod jest krótszy to wiadomo że będzie ciężej błąd popełnić

Nie powtarzają się nazwy zmiennych po obu stronach — mniejsza szansa na literówki
*/
