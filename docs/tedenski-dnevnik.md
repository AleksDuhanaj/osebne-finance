# Osebne finance – tedenski dnevnik razvoja

**Aleksander Duhanaj**
**Vaja 2 – Načrtovanje spletne aplikacije in izdelava komponentno zasnovanega čelnega dela**

Dnevnik sem razdelil na šest faz po tedenskem načrtu vaje. Pri vsaki fazi sem zapisal začetni namen, izvedbo, kako sem opazil posamezne težave, kaj je pri njihovem reševanju pomagalo in kaj je sledilo. Poznejše izboljšave so označene pri oblikovanju in komponentah, preizkusi delujoče aplikacije pa so zbrani v šestem zapisu.

## 1. teden – Izbira ideje in načrtovanje

### Kaj sem načrtoval in zakaj

Za projekt sem izbral aplikacijo **Osebne finance**. Zanimal me je preprost primer iz vsakdanjega življenja. Uporabnik dobi plačo ali drug priliv, skozi mesec plačuje najemnino, kupuje hrano in ima stroške s prevozom. Na bančnem izpisku so zneski sicer vidni, vendar mora sam izračunati, koliko je zapravil po posameznih kategorijah, koliko mu še ostane in ali napreduje pri varčevanju. Zato sem zasnoval aplikacijo, ki uporabniku omogoča, da podatke vnese na enem mestu in jih takoj vidi v mesečnem pregledu. Namenjena je predvsem študentom, mladim zaposlenim in drugim, ki želijo bolje spremljati svojo porabo.

Najprej sem določil štiri osnovna opravila. Uporabnik pregleda mesečne prihodke in odhodke, vnese transakcijo, določi omejitev porabe in shrani cilj za varčevanje. Iz teh opravil so nastale strani **Pregled**, **Transakcije**, **Proračuni** in **Cilji**. Dodal sem še predvidene zaslone za prijavo, registracijo in informacije o aplikaciji. Pri navigaciji sem si zamislil, da uporabnik najprej vidi povzetek, nato pa ima neposredno pot do mesta, kjer lahko vnos spremeni.

### Kako sem prišel do problema in kako sem ga rešil

Prva težava se je pokazala že pri načrtovanju prikazov. Na začetku sem želel na istem zaslonu pokazati stanje, vse transakcije, proračune in cilje. Ko sem te elemente razporedil v osnutek, je bilo hitro nejasno, kateremu opravilu je zaslon namenjen. Zato sem na Pregledu obdržal povzetek, vse obrazce in sezname pa postavil na namenske strani. Osnutke sem shranil v PDF, da je bil začetni načrt viden tudi ob poznejših spremembah.

Naslednje vprašanje je bilo, kako povezati podatke. Pri primeru več nakupov hrane v istem mesecu sem ugotovil, da morata biti **kategorija** in **transakcija** v načrtu podatkovnega modela ločeni. Kategorijo lahko uporablja več transakcij, proračun pa se nanaša na porabo v določeni kategoriji in mesecu. Podobno ima lahko en varčevalni cilj več prispevkov. Predvidel sem tudi vloge obiskovalca, uporabnika in administratorja. Uporabnik naj upravlja svoje zapise, administrator pa naj v prihodnji strežniški različici upravlja račune in skupne kategorije, brez privzetega dostopa do osebnih finančnih podatkov.

### Rezultat in naslednji korak

Pripravil sem začetni Angular projekt, README, osnutke zaslonov, predlog podatkovnega modela in seznam komponent. Faze in stanje nalog sem zapisal v načrt dela ter razvoj dokumentiral v Git zgodovini. Naslednji korak je bil povezati osnovne strani in preveriti, ali zamišljena navigacija deluje tudi v aplikaciji.

## 2. teden – Osnovna struktura in povezovanje komponent

### Kaj sem pripravil

Iz začetnega projekta sem sestavil osnovno ogrodje. Glavna komponenta vsebuje glavo z navigacijo, prostor za vsebino izbrane strani in nogo. Angular Router poveže naslove, kot sta `/pregled` in `/transakcije`, z ustreznimi komponentami. Glava in noga se pri menjavi strani ohranita, vsebina med njima pa se zamenja. Strani sem razdelil v lastne mape, tako da so predloga, TypeScript in SCSS za posamezno komponento skupaj.

V tej fazi sem dodal osnovne naslove in opise strani ter povezave do njih. Upošteval sem omejitev drugega tedna, zato je bila vsebina statična in v predlogah še nisem uporabljal `*ngIf`, `*ngFor`, `@if` ali `@for`. Najprej sem želel razumeti, kako manjše komponente sestavijo večji zaslon in kako se uporabnik med stranmi premika.

### Kako sem prišel do problema in kako sem ga rešil

Pri sestavljanju strani je postalo jasno, da bi lahko glavo in navigacijo prekopiral na vsak zaslon, vendar bi potem moral vsako spremembo povezave popraviti v več datotekah. Zato sem glavo in nogo postavil v skupno nadrejeno postavitev. Pri dodajanju nove strani je tako dovolj pripraviti njeno komponento, nastaviti pot ter po potrebi dodati povezavo v navigacijo.

Drugo vprašanje je bilo, kako naj uporabnik ve, na kateri strani je. Sami naslovi strani so bili dovolj le, dokler je bilo povezav malo. V navigaciji sem zato uporabil označitev aktivne poti. Začetni naslov aplikacije preusmeri na Pregled, da je tudi ob prvem odprtju takoj viden vsebinski zaslon. Pot do prijave sem povezal tudi z registracijo, saj uporabnik do novega računa verjetno pride prek prijavnega zaslona.

### Rezultat in naslednji korak

Na koncu faze je bilo mogoče prehajati med osnovnimi stranmi, vsaka stran pa je imela svojo vsebinsko komponento. Naslednji korak je bil, da te strani napolnim s konkretnimi podatki, obrazci in prikazi, ki bi bili razumljivi pri predstavitvi.

## 3. teden – Obrazci, vzorčne transakcije in vsebina

### Kaj sem pripravil

Na Pregled sem dodal kartice za prihodke, odhodke in razpoložljivo stanje. Za vzorčni mesec sem pripravil plačo, najemnino, nakup hrane in strošek prevoza. Isti primer sem uporabil na več straneh. Na Transakcijah je uporabnik videl posamezne zapise, pri Proračunih pa primer porabe v primerjavi z mesečno omejitvijo. Na Ciljih je bil prikazan napredek do želenega zneska. Pripravil sem še obrazce za novo transakcijo, omejitev, varčevalni cilj, prijavo in registracijo.

Pri izbiri polj za transakcijo sem izhajal iz tega, kaj moram pozneje vedeti o posameznem vnosu. Opis pove, za kaj je šlo, kategorija omogoča seštevanje podobnih izdatkov, datum določa mesec prikaza, znesek in vrsta pa določata vpliv na stanje. Obrazci so v tej fazi predstavljali vizualni prototip, kot je predvideno v navodilih.

### Kako sem prišel do problema in kako sem ga rešil

Ko sem pogledal strani kot celoto, sem opazil, da lahko uporabnika hitro zmede, če je isti znesek enkrat zapisan kot golo število, drugič z decimalami in tretjič z znakom za evro. Zato sem se odločil za enoten slovenski zapis denarnih vrednosti z decimalno vejico v prikazih. Pri prihodkih in odhodkih je bilo pomembno tudi, da ima uporabnik poleg barve še predznak, saj tako pomen zneska razbere že iz besedila.

Drugi problem je postal očiten pri izdelavi več obrazcev. Polje za znesek v transakciji, omejitev v proračunu in ciljni znesek so videti skoraj enako, prav tako se povsod ponovijo naslov, opis in kartica. Ko sem videl število ponovitev, sem si označil dele, ki jih je smiselno prenesti v skupne komponente. Tako sem imel za naslednjo fazo konkreten seznam stvari, ki jih je bilo vredno poenotiti.

### Rezultat in naslednji korak

Osnovne strani sem lahko pokazal z vsebinsko smiselnimi primeri. V naslednji fazi sem želel zmanjšati podvajanje in preveriti, ali isti elementi dobro delujejo tako na širokem kot na ozkem zaslonu.

## 4. teden – Ponovna uporaba komponent in odzivna postavitev

### Kaj sem pripravil

Ponavljajoče se dele sem razdelil v skupne komponente. `PageTitle` prejme naslov in opis strani, `MetricCard` prikaže oznako, vrednost in dodatno razlago, `Field` pa na več mestih zagotavlja enoten prikaz vnosnega polja. Na primer ista kartica se na Pregledu uporabi za več vrednosti, z drugim naslovom in zneskom. Skupno polje je uporabno tako za besedilni opis kot za datum ali denarni znesek.

S SCSS sem uredil skupne razmike, obliko kartic, tipografijo in pravila za ožje zaslone. Tako pri spremembi barve ali razmika ni treba popravljati vsake strani posebej. Posamezne komponente imajo še vedno svoje sloge tam, kjer jih potrebujejo, na primer pri postavitvi vrstice transakcije.

### Kako sem prišel do problema in kako sem ga rešil

Pri postavitvi treh kartic vzporedno je bilo na računalniku dovolj prostora. Na telefonu pa se območje za znesek in opis precej skrči. Pri ožjem prikazu sem zato kartice preuredil v en stolpec in poskrbel, da se vsebina lahko prilagodi širini. Pri tabeli sem prepoznal drugačen primer. Zaradi več stolpcev je pomembno ohraniti povezavo med datumom, opisom in zneskom. Pri zelo ozkem zaslonu je zato mogoče vodoravno premikati tabelo znotraj njenega območja.

Med poznejšim oblikovanjem sem si ogledal primere temnih finančnih nadzornih plošč. Prva zelena različica je bila pregledna, želel pa sem več kontrasta in bolj opazne podatke. Izbral sem grafitno ozadje, vijolične poudarke ter zeleno in rdečo za finančne vrednosti. Na širšem zaslonu sem navigacijo postavil ob stran. Pri preizkušanju sem opazil še, da se lahko kartica grafa v Analitiki pretirano raztegne in prekrije del noge. Višino sem zato vezal na vsebino kartice, graf skrajšal in barve kategorij bolj razločil.

### Rezultat in naslednji korak

Skupne komponente so dale stranem enoten videz in olajšale poznejše spremembe pri datumih, zneskih in karticah. Naslednji korak je bil uporabiti knjižnice za elemente, kjer pomagajo pri doslednosti in uporabnosti obrazcev.

## 5. teden – Angular Material, Font Awesome in usklajen videz

### Kaj sem pripravil

Vključil sem **Angular Material** za kartice, gumbe, vnosna polja, okvirje obrazcev, orodno vrstico in kazalnike napredka. Kartice sem uporabil za mesečne povzetke, gumbe za dejanja, kot je shranjevanje transakcije, kazalnike napredka pa pri proračunih in ciljih. Pri kategorijah sem v poznejši različici uporabil še samodokončanje, tako da je polje na pogled enako Opisu, ob kliku pa ponudi predloge.

Za navigacijo sem uporabil **Font Awesome**. Ikone, kot so denarnica, pregled, transakcije, analitika in cilj, so uvožene v TypeScriptu. V predlogi jih izriše komponenta `<fa-icon>`. Poleg vsake ikone je izpisano tudi ime strani, da je njen namen jasen ob prvem obisku.

### Kako sem prišel do problema in kako sem ga rešil

Ko sem Material elemente dodal v svojo postavitev, sem moral uskladiti privzete stile knjižnice s SCSS slogi aplikacije. Če imata dve polji različne robove, višine ali barve, je lahko videti, kot da opravljata različni nalogi. Skupno temo in lokalne sloge sem zato prilagodil tako, da se Material kartice in polja ujemajo s temnim ozadjem in ostalimi deli vmesnika.

Podobno se je izkazalo pri kategoriji transakcije. Prvi spustni seznam je vizualno odstopal od polja Opis, izbira za dodajanje nove kategorije pa je odprla dodatno polje. Med preizkusom je to povzročilo nepotreben korak. Zamenjal sem ga z enim poljem za vnos in izbiro. Prikaže tri privzete predloge, **Hrana**, **Plača** in **Prevoz**, uporabnik pa lahko v isto polje vpiše novo kategorijo. Po shranjevanju transakcije se uporabi tudi pri naslednjih vnosih. Na podoben način sem izbirnik leta in meseca oblikoval kot manjši, zaobljen Material element. Pri transakcijah je še vedno mogoče izbrati točen dan.

### Rezultat in naslednji korak

Vmesnik uporablja več vrst komponent Angular Material in več kot pet različnih ikon Font Awesome. Naslednji korak je bil preveriti projekt pri dejanski uporabi, saj se nekatere težave pokažejo šele pri vnosu, shranjevanju in spreminjanju podatkov.

## 6. teden – Preverjanje, povratne informacije in priprava oddaje

### Zagon in prvi preizkusi

Pripravil sem navodila za zagon, posnetke namiznega in mobilnega prikaza ter kratek opis za predstavitev. Pri prvem zagonu na MacBooku sem pot do mape najprej vnesel v svojo vrstico. Terminal jo je poskusil izvesti kot ukaz in zato izpisal `permission denied`. Popravek je bil, da sta bila `cd` in pot v isti vrstici. Nato je Terminal javil `command not found: npm`. Po namestitvi Node.js in ponovnem odprtju Terminala sem lahko namestil odvisnosti, zagnal Angular in odprl aplikacijo na `localhost:4200`.

Potem sem pri preizkusu kliknil Registracija in opazil, da je gumb onemogočen, saj je bil zaslon prvotno vizualni osnutek. Za bolj uporaben prototip sem dodal lokalno registracijo, prijavo in shranjevanje podatkov v brskalniku. Nov uporabniški profil dobi ločene podatke, obiskovalec pa lahko še vedno preizkusi vzorčni prikaz. Strežniška avtentikacija, prava uporabniška dovoljenja in podatkovna baza ostanejo predvideni za prihodnjo različico.

### Kaj sem odkril med uporabo in kako sem popravil

**Veliki zneski in negativne vrednosti.** Ko sem vnesel odhodek 10.000 €, se je dolg znesek na Pregledu razširil čez rob kartice. Spremenil sem odzivno velikost številk in omogočil, da se dolgi zneski zadržijo v kartici. Pri stopnji prihranka sem ohranil predznak. Izračun je razlika med prihodki in odhodki, deljena s prihodki, zato je rezultat lahko nižji od −100 %. V Analitiki prihodki segajo nad ničlo, odhodki pod njo, za vsako kategorijo pa se iz vnesenih podatkov oblikuje lasten stolpec.

**Pregled preteklih mesecev in ponavljajoča se plača.** Med uporabo sem želel pogledati starejši mesec in vanj vnesti strošek, ki sem ga pozabil. Dodal sem ločeno izbiro leta in meseca, v Transakcijah pa še smerna gumba. Pri novem vnosu v preteklem mesecu je privzeti datum v tem mesecu. Za redne prilive sem dodal možnost mesečnega ponavljanja. Po ponovnem odprtju lahko aplikacija doda zapadlo plačo, pri preverjanju pa sem pazil, da se isti ponavljajoči vnos ne podvoji.

**Začetno stanje in prihranki.** Pri preizkusu sem po vnosu začetnega stanja 115 € videl trenutno stanje 230 €. Izračun da tak rezultat, če aplikacija začetnemu stanju prišteje še 115 € neto priliva. Primer je pokazal, da morajo biti na zaslonu jasno ločeni začetno stanje, prilivi, odhodki in denar, ki je na voljo po varnostnih prihrankih. Bančno stran sem razdelil na **Tekoči račun** in **Varnostne prihranke**. Ko uporabnik da denar na stran, se zmanjša razpoložljivi znesek za porabo. Ta premik ostane v lokalni evidenci aplikacije.

**Vlaganje in pomen številk v grafu.** Pri razdelitvi 39 € so bili prikazani trije manjši zneski, zato ni bilo takoj jasno, da seštevek še vedno znaša 39 €. Dodal sem skupni znesek in ločen izračun možne vrednosti po določenem času. Prvotno je bilo treba vpisati tudi odstotek donosa. Ker uporabnik na začetku verjetno ne ve, kateri odstotek izbrati, sta zdaj potrebna samo vplačilo in rok. Model sam izbere tri ilustrativne scenarije. Ob prehodu z miško, dotiku ali uporabi tipkovnice graf pokaže, kaj izbrani stolpec pomeni in kakšna bi bila razlika glede na vplačilo.

**Vnos zneskov.** Pri uporabi denarnih obrazcev se mi je zdelo nepotrebno vedno znova tipkati decimalno ločilo. Zato sem želel vnos, podoben bančni aplikaciji. Najprej sem ga preizkusil pri začetnem stanju, nato pa sem enako obnašanje uporabil v vseh osmih denarnih poljih. Pri začetni vrednosti `0.00` zaporedje tipk `5`, `0`, `0`, `0` pokaže `0.05`, `0.50`, `5.00` in `50.00`. Preveril sem tudi brisanje števke, popravljanje proračuna in izbiro hitrega prispevka pri cilju.

### Rezultat in naslednji korak

Produkcijski prevod je uspel. Med razvojem sem preveril prikaz pri širinah 1440, 390 in 320 slikovnih pik, pozneje pa še ključne poteke, kot so registracija, vnos za nazaj, mesečno ponavljanje, shranjevanje zneskov in izračun vlaganja. V dokumentaciji so navodila za zagon, osnutki zaslonov, načrt dela, posnetki in opis komponent. Za oddajo je treba dodati povezavo do dostopnega Git repozitorija v Moodle. Pri nadaljnjem razvoju bi lahko lokalno shranjevanje nadomestilo zaledje v Node.js s podatkovno bazo, strežniško prijavo in pravicami.
