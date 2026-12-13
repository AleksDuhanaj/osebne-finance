# Osebne finance

Avtor projekta: Aleksander Duhanaj.

Odziven prototip za študente, mlade zaposlene in vse, ki želijo pregledati porabo ter načrtovati varčevanje. Zbrane informacije uporabniku pomagajo ugotoviti, kam odteka denar in koliko mu ostane za cilje.

## Kaj deluje v tej različici

Pregled uporablja temno temo, stransko navigacijo na širših zaslonih ter šestmesečni graf, ki se izračuna iz transakcij.

- Bančno stanje se izračuna iz ročno vnesenega začetnega stanja ter prihodkov in odhodkov do danes. Rezervo dopolniš ali sprostiš po posameznih zneskih. Takoj se spremeni stanje, ki je na voljo za porabo.
- Kalkulator vlaganja za enkratno vplačilo uporabi izbrano število let in sam izbere tri ponazoritvene letne stopnje glede na rok. Prikaže končno vrednost in razliko od vplačila. Vsak stolpec omogoča ogled podatkov z miško, dotikom ali tipkovnico.
- Načrt vlaganja od uporabnega presežka odšteje še manjkajoči del rezerve, nato prikaže modelni proračun in zneske za tri časovne scenarije. Seštevek razdelitve je posebej označen. Primeri so namenjeni primerjavi vrst naložb; aplikacija ne izvaja bančnih nakazil ali nakupov.
- Analitika primerja prihodke in odhodke s prejšnjim mesecem, izračuna stopnjo prihranka in prikaže deleže odhodkov po kategorijah. Predznačeni stolpci prikazujejo prihodke nad ničlo in odhodke pod njo. Pod grafom sta seznam največjih odhodkov in mesečni povzetek.
- Pregled opozori, ko poraba doseže 80 % proračuna, ter izpiše znesek prekoračitve.
- Na strani Transakcije lahko izvoziš trenutno filtriran seznam v CSV za Excel ali Numbers.
- Na Pregledu izbereš mesec in vidiš dejanski seštevek vnesenih prihodkov in odhodkov ter porabo po kategorijah.
- Pregled, Analitika, Transakcije, Proračuni, Bančno stanje in podrobnosti vlaganja uporabljajo skupna izbirnika leta in meseca.
- Pri transakcijah puščici prestavita prikaz za mesec nazaj ali naprej. Za starejši mesec lahko izbereš tudi datum neposredno in dodaš transakcijo za nazaj. Na vrhu sta seštevka prilivov in porabe izbranega meseca.
- Kategorijo lahko izbereš med predlogi ali jo vpišeš v isto polje. Privzeti predlogi so Hrana, Plača in Prevoz. Možnost »Samodejno ponovi vsak mesec« evidentira zapadle ponovitve ob uporabi aplikacije. Ustavitev ponavljanja ohrani že evidentirane transakcije.
- Pregled ciljev pokaže seštevek prihrankov in napredek. Pri prispevku lahko predizpolniš hiter znesek in ga potrdiš.
- Transakcije lahko dodaš, urediš, izbrišeš in filtriraš po mesecu, vrsti, opisu ter kategoriji.
- Proračun poveže mesečno omejitev s porabo po isti kategoriji. Če omejitev presežeš, kartica prikaže presežek.
- Pri varčevalnih ciljih lahko zabeležiš prispevke in spremljaš doseganje ciljnega zneska. Prispevki se vodijo ločeno od transakcij.
- Brez prijave lahko preizkusiš aplikacijo na vzorčnih podatkih. Registracija ustvari ločen, prazen lokalni profil.
- Lokalna registracija, prijava in odjava delujejo v istem brskalniku na istem naslovu. Podatki se shranjujejo v `localStorage`. Uporabi testni e-naslov in testno geslo. Za drugo napravo ali brskalnik je potreben nov lokalni profil.

## Načrtovane pravice za različico s strežnikom

| Vloga | Pravice |
|---|---|
| Obiskovalec | Dostop do informacij, prijave in registracije. |
| Uporabnik | Upravlja svoje transakcije, proračune in cilje. |
| Administrator | Upravlja račune in globalne kategorije. Privzeto nima vpogleda v osebne finančne zapise. |

## Predlagani podatkovni model

| Entiteta | Polja in povezave |
|---|---|
| Uporabnik | ID, ime, unikatni e-naslov, zgoščeno geslo, vloga. |
| Kategorija | ID, naziv, tip (prihodek ali odhodek). |
| Transakcija | ID, uporabnik, kategorija, opis, znesek v centih, valuta, datum. Uporabnik in kategorija imata lahko več transakcij. |
| Proračun | ID, uporabnik, kategorija odhodkov, mesec, omejitev v centih. Ena omejitev za kombinacijo uporabnika, kategorije in meseca. |
| Cilj | ID, uporabnik, naziv, ciljni znesek v centih, ciljni datum. Uporabnik ima lahko več ciljev. |
| Prispevek | ID, cilj, znesek v centih, datum. Prikaz prihrankov izhaja iz vsote prispevkov za cilj. |

## Zagon

Razširi ZIP in v Terminalu odpri mapo `osebne-finance`, v kateri je datoteka `package.json`. Potrebuješ Node.js 22.12+ (22.x) ali 24.x ter npm.

```bash
npm ci
npm start
```

Ko se strežnik zažene, v brskalniku odpri http://localhost:4200. Za ustavitev strežnika v Terminalu pritisni Ctrl+C. Produkcijski prevod zaženeš z `npm run build`.

## Nadaljnji razvoj

Node.js API bo ob registraciji zgoščeno shranil geslo, po prijavi upravljal sejo in ob odjavi zaključil sejo. Pri vsakem dostopu do finančnih zapisov bo preveril sejo in lastništvo. PostgreSQL bo z zunanjimi ključi zagotavljal povezave med entitetami. Obstoječe lokalne funkcije bo potem mogoče sinhronizirati med napravami. Dodati bo treba še upravljanje uporabnikov, obnovitev gesla in preverjanje e-naslova.

## Osnutki in načrt

- [Osnutki zaslonov](docs/osnutki.pdf)
- [Načrt dela s stanji](docs/nacrt-dela.md)

## Hierarhija komponent

- App → Header, RouterOutlet, Footer
  - Bank (Bančno stanje) – ročni vnos stanja, tekoči izračun in rezerva.
  - Investing (Načrt vlaganja) – modelni proračun in časovni scenariji.
  - Analytics (Analitika) – mesečna primerjava, sestava odhodkov, denarni tok.
  - Dashboard (Pregled) – Povzetek prihodkov, odhodkov in stanja.
  - Transactions (Transakcije) – Pregled posameznih prilivov in izdatkov.
  - Budgets (Proračuni) – Mesečne omejitve po kategorijah.
  - Goals (Cilji) – Napredek pri varčevanju.
  - About (O aplikaciji) – Namen projekta in kontakt.
  - Login (Prijava) – Dostop do osebnega računa.
  - Register (Registracija) – Ustvarjanje uporabniškega računa.
  - PageTitle (vse strani), MetricCard (kartice na Pregledu), Field (transakcije, proračuni, cilji, prijava in registracija).

## Tehnologije

Angular 20, Angular CLI, TypeScript, HTML, SCSS, Angular Material 20 in Font Awesome 7 z Angular integracijo.

## Tedenski dnevnik

[Podrobni zapiski za vseh šest tednov](docs/tedenski-dnevnik.md)

Zapisi so razdeljeni po razvojnih fazah. Predvideni datumi so v načrtu dela.

- [1. teden – Opredelitev projekta](docs/tedni/01.md)
- [2. teden – Osnovna struktura](docs/tedni/02.md)
- [3. teden – Razširjen vmesnik](docs/tedni/03.md)
- [4. teden – Ponovna uporaba](docs/tedni/04.md)
- [5. teden – Material in ikone](docs/tedni/05.md)
- [6. teden – Preverjanje in oddaja](docs/tedni/06.md)

## Gradivo za oddajo

- [Posnetki končnega vmesnika](docs/posnetki/)
- [Kratka predstavitev](docs/predstavitev.md)
- [Besedila za tedenske zapise in končno oddajo](docs/sporocila-za-oddajo.md)

## Preverjanje pred oddajo

Produkcijski prevod je uspel. V Chromiumu je bilo preverjenih vseh deset poti pri širinah 1440, 390 in 320 px ter prehod na Pregled prek glavne navigacije. Pri nadgradnji so dodatno preverjeni lokalna registracija in prijava, vnos in urejanje transakcij, seštevek porabe po kategoriji ter vnos varčevalnega prispevka po ponovnem nalaganju.

## Viri za knjižnice

- [Angular Material – teme](https://material.angular.dev/guide/theming)
- [Font Awesome – Angular integracija](https://github.com/FortAwesome/angular-fontawesome)
