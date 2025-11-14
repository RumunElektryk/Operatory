/*
1) Problemy w oryginalnym kodzie
Problem 1 — niebezpieczne porównanie loginu i hasła
if (login == "admin" && haslo == "123")


    Operator == wykonuje luźne porównanie (typy są konwertowane automatycznie).

Przykład: "123" == 123 → true.

    Skutkuje tym, że użytkownik może zalogować się podając liczbę zamiast stringa.

   Problem 2: nieprawidłowe sprawdzenie pustych wartości
if (login == null || haslo == "")


    Sprawdzenie nie obejmuje wartości " " (tylko pusty string), więc wpisanie spacji może ominąć blokadę.

2) Poprawiona funkcja
 */
function sprawdzLogowanie(login, haslo, wiek) {
    if (typeof login !== "string" || typeof haslo !== "string" || !login.trim() || !haslo.trim()) {
        return "Brak danych logowania";
    }

    if (login === "admin" && haslo === "123") {
        return "Administrator zalogowany";
    }

    if (typeof wiek !== "number") {
        wiek = Number(wiek);
    }

    if (!Number.isInteger(wiek) || wiek < 0) {
        return "Nieprawidłowy wiek";
    }

    if (wiek === 18) {
        return "Dostęp tylko dla osób w wieku 18 lat";
    }

    return "Błędne dane";
}

// Testy
console.log(sprawdzLogowanie("admin", "123", "18"));
console.log(sprawdzLogowanie("admin", "123", 19));
console.log(sprawdzLogowanie(null, "", 25));
console.log(sprawdzLogowanie("user", "pass", 18));
/*
3) Dlaczego ta wersja jest bezpieczniejsza

Ścisłe porównania ===

Wyklucza przypadkowe konwersje typów, np. "123" ≠ 123.

Walidacja typów i wartości

typeof login === "string" i !login.trim() chroni przed null, undefined, pustym stringiem lub spacjami.

    Bezpieczne przetwarzanie wieku

Konwertujemy na liczbę i sprawdzamy, czy jest całkowita i nieujemna.

    Zapobiega podaniu np. "18" (string) i niespodziewanej interpretacji.

    Kolejność sprawdzeń

Najpierw walidacja danych, potem sprawdzenie uprawnień, potem warunki wieku.

    Minimalizuje możliwość obejścia zabezpieczeń

 */