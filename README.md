# CineDay

Polski kalendarz filmowy. Aplikacja statyczna, bez instalowania pakietów, serwera i konta.

## Publikacja na GitHub Pages

1. Utwórz publiczne repozytorium `cineday` na https://github.com/new.
2. Rozpakuj ZIP. Prześlij **zawartość** archiwum do głównego katalogu repozytorium: `index.html`, `style.css`, `navigation.js`, `app.js`, `icon.svg`, `manifest.webmanifest`, `README.md`. Nie umieszczaj ich w dodatkowym podfolderze. Plik `.nojekyll` jest opcjonalny.
3. Zatwierdź pliki (Commit changes).
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, folder: /(root) → Save.
5. Po opublikowaniu GitHub pokaże właściwy adres w Settings → Pages. Będzie podobny do `https://NAZWA.github.io/cineday/`.
6. Otwórz adres w Safari lub Chrome, nie w podglądzie kodu na GitHub ani w podglądzie aplikacji Pliki. Na iPadzie możesz użyć Udostępnij → Dodaj do ekranu początkowego.

## Funkcje
- Kalendarz, seanse i ich edycja, godzina zakończenia (również po północy), przekąski, platformy, oznaczanie obejrzanych, ostrzeżenia o nakładaniu seansów.
- 15 gotowych maratonów; wybór części i platform osobno; rozłożenie na dni.
- Lokalna baza filmów + wyszukiwanie iTunes Search API bez klucza. Katalog Apple nie obejmuje wszystkich filmów. Ręczne wprowadzanie tytułu i czasu zawsze dostępne.
- Aktualną dostępność w Polsce można sprawdzić linkiem do wyszukania filmu w JustWatch. Lista platform do wyboru nie jest potwierdzeniem dostępności filmu.
- Opcjonalny własny klucz/token odczytu TMDB w ustawieniach rozszerza wyszukiwanie i pozwala wyświetlać oferty JustWatch bezpośrednio w aplikacji. Klucz jest przechowywany tylko w bieżącej stronie; nie umieszczaj go w publicznym repozytorium. Nie ma po stronie klienta sposobu na ukrycie wspólnego klucza API.
- Dane planów pozostają lokalnie w przeglądarce. Nie synchronizują się automatycznie między urządzeniami; użyj eksportu/importu JSON. Można importować plany z KinoPlan.

## Weryfikacja
Sprawdzono składnię JavaScript przez Node oraz logikę w Chromium w trzech rozmiarach ekranu (390×844, 820×1180, 1280×800), w tym cztery zakładki, seans po północy, edycję, przekąski, platformy, oznaczanie obejrzanych, zapis do testowej pamięci lokalnej i maratony. Test przeglądarkowy załadował pliki bezpośrednio do strony testowej; rzeczywisty hosting i zewnętrzne API nie zostały przetestowane z powodu ograniczeń sieci środowiska. Nie testowano fizycznego iPada ani Safari.

Źródła katalogu: Apple iTunes Search API, opcjonalnie TMDB. CineDay korzysta z TMDB API, ale nie jest zatwierdzony ani certyfikowany przez TMDB. Dane dostępności z JustWatch za pośrednictwem TMDB. Czasy filmów w gotowych seriach są orientacyjne i zależą od wersji filmu.
