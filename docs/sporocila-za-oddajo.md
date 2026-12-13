# Sporočila za tedenske oddaje

## 1. teden – Načrtovanje projekta

Pozdravljeni,

za projekt pri Vaji 2 sem izbral aplikacijo Osebne finance. Namenjena je predvsem študentom in mladim zaposlenim, ki želijo na enem mestu spremljati prihodke, izdatke in prihranke. V prvem tednu sem opredelil osnovne funkcionalnosti, pripravil osnutke glavnih zaslonov ter zasnoval vloge obiskovalca, uporabnika in administratorja. V dokumentaciji sem opisal tudi, kako bodo v poznejši različici povezani uporabniki, transakcije, proračuni in varčevalni cilji.

Pripravil sem začetni Angular projekt in načrt dela po tednih. V naslednji fazi bom izdelal skupno postavitev in povezal glavne strani.

Lep pozdrav,
Aleksander Duhanaj

## 2. teden – Osnovne komponente in navigacija

Pozdravljeni,

v drugem tednu sem izdelal osnovno strukturo aplikacije. Skupna glava vsebuje navigacijo do pregleda, transakcij, proračunov in ciljev, noga pa povezavo do informacij o aplikaciji. Dodal sem tudi ločeni strani za prijavo in registracijo. Za preklapljanje med stranmi sem uporabil Angular Router.

V tej fazi sem pripravil osnovne statične prikaze brez pogojnih predlog in zank. Naslednji korak je, da strani dopolnim z vzorčnimi podatki in obrazci, da bo iz prikaza razvidno, kako naj bi potekala uporaba aplikacije.

Lep pozdrav,
Aleksander Duhanaj

## 3. teden – Obrazci in vzorčni podatki

Pozdravljeni,

v tretjem tednu sem razširil vsebino glavnih strani. Na pregledu so zdaj prikazani prihodki, odhodki in razpoložljivo stanje za vzorčni mesec. Dodal sem seznam transakcij, prikaz porabe glede na omejitve po kategorijah in stanje varčevalnih ciljev.

Pripravil sem obrazce za prijavo, registracijo, novo transakcijo, mesečno omejitev in varčevalni cilj. Obrazci so del vizualnega prototipa, shranjevanje in delo z uporabniškimi računi pa sta načrtovana za nadaljevanje. Pri urejanju zaslonov sem prepoznal več ponavljajočih se elementov, ki jih bom v naslednji fazi prestavil v skupne komponente.

Lep pozdrav,
Aleksander Duhanaj

## 4. teden – Ponovna uporaba komponent in odzivna postavitev

Pozdravljeni,

v četrtem tednu sem pregledal strukturo projekta in izločil ponavljajoče se dele vmesnika. Pripravil sem skupno komponento za naslove strani, komponento za kartice z vrednostmi in komponento za vnosna polja. Skupna vnosna polja se uporabljajo v finančnih obrazcih ter pri prijavi in registraciji.

S SCSS sem poenotil barve, tipografijo in razmike. Na manjših zaslonih se kartice in polja razporedijo v en stolpec, da ostanejo berljivi. Posodobil sem dokumentacijo in pripravil vmesnik za vključitev Angular Material in Font Awesome.

Lep pozdrav,
Aleksander Duhanaj

## 5. teden – Angular Material in Font Awesome

Pozdravljeni,

v petem tednu sem v projekt vključil Angular Material. Uporabil sem orodno vrstico, kartice, gumbe, komponente za vnosna polja in indikatorje napredka. Indikatorji so uporabljeni pri prikazu porabe glede na mesečno omejitev in napredka pri varčevalnih ciljih. Material temo sem uskladil z obstoječimi SCSS slogi.

V navigacijo sem dodal šest ikon Font Awesome. Ikone sem uvozil v TypeScript in jih v Angular predlogi prikazal s komponento `fa-icon`. Sledi končni pregled prevoda, navigacije in postavitve pri različnih širinah zaslona.

Lep pozdrav,
Aleksander Duhanaj

## 6. teden – Preverjanje in priprava oddaje

Pozdravljeni,

v šestem tednu sem preveril produkcijski prevod, navigacijo in prikaz vseh sedmih strani pri širinah 1440, 390 in 320 slikovnih pik. Na najožjem zaslonu sem opazil, da je tabela transakcij segla čez rob strani. Prilagodil sem širino stolpca in ponovil preverjanje.

Dopolnil sem README z navodili za zagon, opisom komponent in načrtom nadaljnjega razvoja. Pripravil sem tudi posnetke namiznega in mobilnega vmesnika, kratko predstavitev ter pregled opravljenih nalog. Izvorna koda in gradivo so pripravljeni za oddajo prek povezave do GitHub repozitorija.

Lep pozdrav,
Aleksander Duhanaj

## Končna oddaja v Moodle

Pozdravljeni,

oddajam Vajo 2 s projektom Osebne finance. Aplikacija je zasnovana za pregled mesečnih prihodkov in odhodkov ter spremljanje proračunov in varčevalnih ciljev. Čelni del je izdelan v Angularju, za oblikovanje sem uporabil SCSS in Angular Material, za ikone pa Font Awesome z Angular integracijo.

V repozitoriju so izvorna koda, navodila za zagon, opis komponent, načrt podatkovnega modela in dnevnik vseh šestih razvojnih faz. Dodal sem tudi osnutke zaslonov, načrt dela in posnetke končnega vmesnika. Preveril sem produkcijski prevod ter prikaz vseh strani na računalniškem in mobilnem zaslonu.

Zadnja različica omogoča lokalno registracijo in prijavo, dodajanje in urejanje transakcij, mesečne proračune ter beleženje prispevkov za varčevalne cilje. Podatki se ohranijo v istem brskalniku. Za sinhronizacijo med napravami in preverjanje uporabniških pravic sem v dokumentaciji predvidel zaledje v Node.js in podatkovno bazo.

Povezava do GitHub repozitorija: [vstavi povezavo]

Lep pozdrav,
Aleksander Duhanaj
