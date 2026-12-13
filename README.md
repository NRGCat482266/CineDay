# CineDay 2.0

## Aktualizacja GitHub Pages
Podmień `index.html` w głównym katalogu obecnego repozytorium. To samodzielny plik zawierający cały kod. Nie zmieniaj adresu strony, jeśli chcesz zachować poprzednie plany. Przed aktualizacją możesz wykonać eksport w ustawieniach. Zapis lokalny używa tego samego klucza `kinoplan-v1` co poprzednia wersja. Nie przechodzi między różnymi domenami, przeglądarkami lub trybem prywatnym. 

## Dni wolne
Maratony → wybierz serię → ustaw dzień startu → Dni bez filmów → wybierz datę → Pomiń dzień. Daty pozostają w tej przeglądarce. Kliknięcie daty z × usuwa wyjątek. Ustawienie dotyczy nowych maratonów; już zapisane seanse możesz edytować ręcznie.

## Dostępność platform
Ustawienia → Rozszerzona baza filmów TMDB → wklej własny klucz API v3 lub token odczytu. https://www.themoviedb.org/settings/api. Klucz pozostaje w przeglądarce, nie umieszczaj go w publicznym repozytorium. Wybierz film i platformę. W maratonach wybór platformy dla serii uruchamia weryfikację poszczególnych filmów. Możesz także użyć przycisku Sprawdź wszystkie platformy. Wyniki są danymi JustWatch przez TMDB dla Polski, nie gwarantują aktualności katalogu. Brak danych nie jest potwierdzeniem niedostępności. Bez klucza można otworzyć wyszukiwanie JustWatch.

## Konta Supabase – projekt już wpisany do index.html
1. Otwórz istniejący projekt Supabase. W SQL Editor → New query wklej `supabase.sql` i kliknij Run.
2. W Authentication → URL Configuration ustaw Site URL na opublikowany adres GitHub Pages i dodaj go do Redirect URLs. Upewnij się, że Email provider jest włączony. Pozostaw włączone potwierdzenie adresu e-mail.
3. Podmień `index.html` na GitHub. Projekt URL i publiczny klucz są już wpisane. Nie używaj klucza secret ani service_role.
4. W aplikacji otwórz Ustawienia → Konto CineDay. Połączenie uruchamia się automatycznie.
5. Załóż konto, potwierdź e-mail i zaloguj się. Jeśli to pierwsze logowanie, aplikacja może zaproponować skopiowanie lokalnych planów do nowego konta. Status informuje, czy zapis dotarł do chmury. Dni wolne oraz klucz TMDB pozostają lokalne; seanse zsynchronizują się z kontem. Przed zmianą urządzenia upewnij się, że widzisz komunikat o zapisaniu w chmurze. W razie konfliktu wersji użyj Synchronizuj i wybierz właściwą kopię. 

Testy: interfejs Chromium z symulowaną pamięcią lokalną, klasyfikacja ofert na przykładowych danych, pomijanie dni i przejście przez północ. Nie testowano połączeń z rzeczywistymi projektami Supabase/TMDB ani Safari na iPadzie. Konfiguracja Supabase używa biblioteki pobieranej przez CDN; bez konta aplikacja nie potrzebuje tej biblioteki.
