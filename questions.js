window.QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Nawigacja i astronawigacja",
    title: "1.1. Loksodroma",
    question: "Które stwierdzenie poprawnie opisuje loksodromę?",
    choices: [
      "Przecina wszystkie południki pod stałym kątem i na mapie Merkatora jest linią prostą.",
      "Jest zawsze najkrótszym łukiem koła wielkiego między dwoma punktami.",
      "Przebiega równolegle do równika i zachowuje stałą szerokość geograficzną.",
      "Wymaga ciągłej zmiany kursu, aby zachować najmniejszą odległość."
    ],
    answer: 0,
    explanation: "Loksodroma jest krzywą na powierzchni Ziemi, która przecina wszystkie południki pod stałym kątem. Oznacza to żeglugę po stałym kursie. Na mapie Merkatora przedstawia się jako linia prosta. Poza równikiem i południkiem nie jest najkrótszą drogą między punktami."
  },
  {
    id: 2,
    category: "Nawigacja i astronawigacja",
    title: "1.2. Elementy ortodromy",
    question: "Czym jest ortodroma i jak zachowuje się kurs podczas żeglugi po niej?",
    choices: [
      "Jest krótszym łukiem koła wielkiego, a kurs zazwyczaj zmienia się wzdłuż drogi.",
      "Jest linią stałego kursu, która na globie zawsze ma kształt spirali.",
      "Jest łukiem małego koła, a kurs i szerokość pozostają niezmienne.",
      "Jest serią równoległych odcinków, dla których nie wyznacza się wierzchołka."
    ],
    answer: 0,
    explanation: "Ortodroma jest krótszym łukiem koła wielkiego przechodzącego przez dwa punkty. Jej elementy to punkty początkowy i końcowy, długość łuku, kurs początkowy i końcowy, wierzchołek o największej bezwzględnej szerokości oraz punkty przecięcia równika. Kurs na ortodromie zazwyczaj zmienia się wzdłuż drogi."
  },
  {
    id: 3,
    category: "Nawigacja i astronawigacja",
    title: "1.3. Trójkąty loksodromiczne, mapa Merkatora i powiększona szerokość",
    question: "Co występuje w trójkącie Merkatora zamiast różnicy szerokości?",
    choices: [
      "Różnica powiększonych szerokości, a zboczenie odpowiada różnicy długości.",
      "Różnica azymutów, a zboczenie odpowiada różnicy kursów.",
      "Wysokość metacentryczna, a zboczenie odpowiada wyporności.",
      "Różnica deklinacji, a zboczenie odpowiada kątowi godzinnemu."
    ],
    answer: 0,
    explanation: "W żegludze loksodromicznej używa się pomocniczych trójkątów obliczeniowych. W trójkącie drogowym występują droga, różnica szerokości i zboczenie. W trójkącie Merkatora różnicę szerokości zastępuje różnica powiększonych szerokości, a zboczenie odpowiada różnicy długości. Powiększona szerokość zależy przede wszystkim od szerokości geograficznej oraz przyjętego modelu Ziemi."
  },
  {
    id: 4,
    category: "Nawigacja i astronawigacja",
    title: "1.4. Problemy żeglugi po ortodromie",
    question: "Dlaczego najkrótsza ortodroma nie zawsze jest najlepszą trasą eksploatacyjną?",
    choices: [
      "Może prowadzić przez wysokie szerokości, lód, silne wiatry lub ląd, a kurs ulega zmianie.",
      "Ponieważ zawsze jest dłuższa od loksodromy i nie da się jej przedstawić na żadnej mapie.",
      "Ponieważ wymaga stałego kursu, który uniemożliwia omijanie przeszkód.",
      "Ponieważ można ją stosować wyłącznie na równiku oraz na południkach."
    ],
    answer: 0,
    explanation: "Ortodroma jest najkrótsza geometrycznie, ale nie zawsze najbezpieczniejsza ani najszybsza. Kurs zmienia się, trasa może wejść w wysokie szerokości, lód, silne wiatry lub ląd, a jej kreślenie na mapie Merkatora wymaga punktów pośrednich. W praktyce prowadzi się serię odcinków loksodromicznych albo żeglugę mieszaną z ograniczeniem szerokości."
  },
  {
    id: 5,
    category: "Nawigacja i astronawigacja",
    title: "1.6. Pozycja zliczona, wiatr i prąd",
    question: "Czym pozycja estymowana różni się od pozycji zliczonej DR?",
    choices: [
      "Uwzględnia przewidywany wpływ prądu, wiatru i innych czynników, a DR opiera się na pozycji, kursie, prędkości i czasie.",
      "DR uwzględnia prąd i wiatr, natomiast pozycja estymowana wykorzystuje wyłącznie kurs żyrokompasowy.",
      "Pozycja estymowana pochodzi wyłącznie z GNSS, a DR wyłącznie z obserwacji astronomicznych.",
      "Nie ma między nimi różnicy; są to dwa określenia pozycji obserwowanej."
    ],
    answer: 0,
    explanation: "Pozycja zliczona DR wynika z ostatniej znanej pozycji, kursu, prędkości i czasu. Pozycja estymowana dodatkowo uwzględnia przewidywane oddziaływanie prądu, wiatru i innych czynników. Prąd należy dodawać wektorowo: wektor ruchu nad dnem jest sumą ruchu statku względem wody i wektora prądu."
  },
  {
    id: 6,
    category: "Nawigacja i astronawigacja",
    title: "1.7. Nawigacyjne linie pozycyjne i pozycja obserwowana",
    question: "Jaki układ linii pozycyjnych daje najkorzystniejsze przecięcie?",
    choices: [
      "Dwie niezależne linie przecinające się pod dużym kątem, najlepiej zbliżonym do 90°.",
      "Dwie linie prawie równoległe, ponieważ zmniejszają wpływ błędu pomiaru.",
      "Jedna dokładna linia, ponieważ sama zawsze wyznacza jednoznaczną pozycję.",
      "Dowolna liczba linii przecinających się pod kątem mniejszym niż 10°."
    ],
    answer: 0,
    explanation: "Linia pozycyjna jest zbiorem punktów, z których dana obserwacja miałaby tę samą wartość. Jedna obserwacja daje linię, dwie niezależne linie dają pozycję, a trzy lub więcej pozwalają ocenić rozrzut i błędy. Najlepsze przecięcie powstaje przy dużym kącie, zwykle zbliżonym do 90°."
  },
  {
    id: 7,
    category: "Nawigacja i astronawigacja",
    title: "1.8. Astronawigacja - układy współrzędnych",
    question: "Który zestaw poprawnie opisuje położenie ciała niebieskiego i trójkąt astronomiczny?",
    choices: [
      "Deklinacja i kąt godzinny opisują ciało na sferze, wysokość i azymut względem obserwatora, a wierzchołki trójkąta to P, Z i GP.",
      "Szerokość i długość opisują ciało na sferze, a wierzchołki trójkąta to G, M i B.",
      "GHA i zanurzenie opisują ciało względem obserwatora, a wierzchołki to N, E i S.",
      "Wyporność i wolna burta opisują ciało, a trójkąt tworzą bieguny magnetyczne."
    ],
    answer: 0,
    explanation: "Położenie ciała na sferze niebieskiej opisuje się deklinacją i kątem godzinnym, a jego położenie względem obserwatora - wysokością i azymutem. Trójkąt astronomiczny łączy biegun niebieski P, zenit Z i punkt podgwiezdny GP. Jego boki to 90°-φ, 90°-δ i 90°-Hc."
  },
  {
    id: 8,
    category: "Nawigacja i astronawigacja",
    title: "1.10. Sekstant i błędy pomiaru",
    question: "Co mierzy sekstant i od czego zależy dokładność obserwacji?",
    choices: [
      "Kąt między kierunkiem do ciała a widnokręgiem; znaczenie mają poprawki, dokładny czas, horyzont, kołysanie i identyfikacja ciała.",
      "Wyłącznie azymut ciała; wysokość oka i czas obserwacji nie mają znaczenia.",
      "Odległość do punktu podgwiezdnego; wynik nie wymaga żadnych poprawek.",
      "Kąt przechyłu statku; podstawową poprawką jest wolna powierzchnia cieczy."
    ],
    answer: 0,
    explanation: "Sekstant mierzy kąt między kierunkiem do ciała a widnokręgiem. Odczyt Hs wymaga poprawki indeksu, depresji widnokręgu, refrakcji, półśrednicy oraz paralaksy. Dokładność zależy również od czasu, widoczności horyzontu, prawidłowego kołysania sekstantu i identyfikacji ciała."
  },
  {
    id: 9,
    category: "Nawigacja i astronawigacja",
    title: "1.11. Poprawienie Hs do Ho",
    question: "Która kolejność znaków poprawek prowadzi od Hs do Ho w przyjętej procedurze?",
    choices: [
      "Dodać IC, odjąć dip i refrakcję, uwzględnić SD zależnie od limbu oraz dodać paralaksę.",
      "Odjąć IC, dodać dip i refrakcję, zawsze dodać SD oraz odjąć paralaksę.",
      "Dodać wyłącznie refrakcję i dip; pozostałe poprawki dotyczą tylko Hc.",
      "Odjąć wszystkie poprawki niezależnie od limbu i rodzaju obserwowanego ciała."
    ],
    answer: 0,
    explanation: "Do Hs dodaje się poprawkę indeksu, odejmuje dip, odejmuje refrakcję, dodaje lub odejmuje SD zależnie od limbu i dodaje paralaksę. Wynikiem jest Ho - wysokość obserwowana środka ciała nad widnokręgiem rzeczywistym."
  },
  {
    id: 10,
    category: "Nawigacja i astronawigacja",
    title: "1.12. Obliczenie Hc i Zn",
    question: "Z jakich danych wyznacza się wysokość obliczoną Hc i azymut Zn?",
    choices: [
      "Z pozycji przyjętej, deklinacji i LHA przez rozwiązanie trójkąta astronomicznego.",
      "Wyłącznie z Hs i wysokości oka, bez danych almanachu.",
      "Z wyporności, zanurzenia i wolnej burty statku.",
      "Z kursu COG, prędkości SOG i poprawki kompasu."
    ],
    answer: 0,
    explanation: "Z pozycji przyjętej, deklinacji i LHA rozwiązuje się trójkąt astronomiczny. Otrzymuje się wysokość obliczoną Hc oraz azymut Zn. Hc jest wysokością, jaką ciało miałoby dla pozycji przyjętej w idealnym modelu."
  },
  {
    id: 11,
    category: "Nawigacja i astronawigacja",
    title: "1.13. Metoda interceptowa Marcq Saint-Hilaire",
    question: "Jak interpretuje się intercept w metodzie Marcq Saint-Hilaire?",
    choices: [
      "Ma wartość 60(Ho-Hc) w NM; dodatni odkłada się w stronę Zn, ujemny przeciwnie, a LOP prowadzi prostopadle do azymutu.",
      "Ma wartość Hc-Ho bez przeliczenia; dodatni odkłada się przeciwnie do Zn, a LOP równolegle do azymutu.",
      "Jest różnicą GHA i LHA, zawsze odkładaną na północ od pozycji przyjętej.",
      "Jest odległością między dwiema pozycjami DR i nie zależy od wysokości ciała."
    ],
    answer: 0,
    explanation: "Porównuje się Ho z Hc. Różnica w stopniach pomnożona przez 60 daje intercept w milach morskich. Dodatni intercept odkłada się od pozycji przyjętej w stronę azymutu ciała, ujemny - przeciwnie. Przez otrzymany punkt prowadzi się linię prostopadłą do azymutu."
  },
  {
    id: 12,
    category: "Budowa i stateczność statku",
    title: "2.2. Wymiary główne, masy i pojemności",
    question: "Które stwierdzenie poprawnie rozróżnia DWT, GT i NT?",
    choices: [
      "DWT to różnica między wypornością załadowaną a lightship, natomiast GT i NT są bezwymiarowymi miarami pojemności.",
      "GT to masa statku brutto, NT to masa ładunku netto, a DWT jest objętością podwodzia.",
      "DWT jest pełną wypornością statku, a GT i NT podaje się w tonach metrycznych.",
      "GT, NT i DWT są trzema nazwami tej samej masy eksploatacyjnej."
    ],
    answer: 0,
    explanation: "Podstawowe wymiary to długość całkowita LOA, długość między pionami LBP, szerokość B, wysokość boczna D, zanurzenie T i wolna burta F. Wyporność jest masą statku, nośność DWT - różnicą między wypornością załadowaną a masą statku lekkiego, natomiast GT i NT są bezwymiarowymi miarami pojemności, a nie masą."
  },
  {
    id: 13,
    category: "Budowa i stateczność statku",
    title: "2.3. Geometria kadłuba i współczynniki pełnotliwości",
    question: "Jakie linie teoretyczne służą do przedstawienia kształtu kadłuba?",
    choices: [
      "Wrężnice, wodnice i wzdłużnice.",
      "Wyłącznie linia stępki i linia pokładowa.",
      "Izobary, izotermy i loksodromy.",
      "Linie ładunkowe, linie cumownicze i linie wału."
    ],
    answer: 0,
    explanation: "Kształt kadłuba przedstawia się za pomocą linii teoretycznych: wrężnic, wodnic i wzdłużnic. Z geometrii wynikają objętość podwodzia, położenie środka wyporu, powierzchnia wodnicy, momenty bezwładności i parametry hydrostatyczne. Współczynniki pełnotliwości porównują rzeczywisty kształt z prostymi bryłami odniesienia."
  },
  {
    id: 14,
    category: "Budowa i stateczność statku",
    title: "2.4. Konstrukcja kadłuba - co przenosi obciążenia",
    question: "Który opis konstrukcji i obciążeń kadłuba jest prawidłowy?",
    choices: [
      "Poszycie i elementy usztywniające tworzą przestrzenny ustrój przenoszący lokalne ciśnienia oraz globalne zginanie i ścinanie.",
      "Kadłub przenosi tylko ciśnienie lokalne, a momenty zginające przejmuje wyłącznie siłownia.",
      "Układ poprzeczny ma wyłącznie gęste usztywnienia wzdłużne, bez wręg.",
      "Grodzie i pokłady nie uczestniczą w przenoszeniu obciążeń konstrukcyjnych."
    ],
    answer: 0,
    explanation: "Poszycie wraz z usztywnieniami, wiązarami, pokładami, grodziami i dnem podwójnym tworzy przestrzenny ustrój kadłuba. Układ poprzeczny ma gęste wręgi, wzdłużny - gęste usztywnienia wzdłużne, a mieszany łączy oba rozwiązania. Kadłub przenosi lokalne ciśnienie oraz globalne momenty zginające i siły tnące."
  },
  {
    id: 15,
    category: "Budowa i stateczność statku",
    title: "2.5. Pływalność, wypór i środki geometryczne",
    question: "Jak prawo Archimedesa opisuje siłę wyporu działającą na statek?",
    choices: [
      "Jest równa ciężarowi wypartej wody i działa pionowo w górę przez środek wyporu B.",
      "Jest równa ciężarowi statku lekkiego i działa poziomo przez środek ciężkości G.",
      "Zależy wyłącznie od powierzchni pokładu i działa przez metacentrum M.",
      "Jest zawsze większa od ciężaru statku, niezależnie od stanu równowagi."
    ],
    answer: 0,
    explanation: "Zgodnie z prawem Archimedesa siła wyporu jest równa ciężarowi wypartej wody i działa pionowo w górę przez środek wyporu B, czyli geometryczny środek objętości podwodzia. W równowadze wyporność masowa statku jest równa iloczynowi gęstości wody i objętości podwodzia."
  },
  {
    id: 16,
    category: "Budowa i stateczność statku",
    title: "2.6. Środek ciężkości G i metoda momentów",
    question: "Jaki jest typowy skutek podniesienia KG?",
    choices: [
      "Zmniejszenie GM i GZ.",
      "Zwiększenie GM i GZ bez zmiany stateczności.",
      "Zmniejszenie zanurzenia bez wpływu na stateczność.",
      "Przesunięcie środka wyporu zawsze na rufę."
    ],
    answer: 0,
    explanation: "Środek ciężkości G jest punktem przyłożenia wypadkowej ciężaru statku. Jego współrzędne wyznacza się z bilansu mas i momentów. Podniesienie KG zmniejsza GM i GZ; przesunięcie ciężaru w bok wywołuje przechył, a wzdłuż statku - zmianę przegłębienia."
  },
  {
    id: 17,
    category: "Budowa i stateczność statku",
    title: "2.7. Metacentrum i początkowa wysokość metacentryczna GM",
    question: "Które stwierdzenie o GM jest prawidłowe?",
    choices: [
      "GM = KM-KG; dodatnie GM daje stateczność początkową, zerowe równowagę obojętną, a ujemne oznacza jej brak.",
      "GM = KG-KM; im bardziej ujemne GM, tym większy moment prostujący.",
      "GM jest odległością między środkiem wyporu B a linią wodną.",
      "GM nie zależy od położenia środka ciężkości ani swobodnych powierzchni."
    ],
    answer: 0,
    explanation: "GM jest odległością między środkiem ciężkości G i metacentrum M. Dla małych kątów dodatnie GM daje moment prostujący, zerowe oznacza równowagę obojętną, a ujemne - brak stateczności początkowej. Oblicza się GM = KM-KG, po uwzględnieniu poprawki na swobodne powierzchnie."
  },
  {
    id: 18,
    category: "Budowa i stateczność statku",
    title: "2.8. Ramię prostujące GZ i pantokareny",
    question: "Co przedstawia GZ i jak wykorzystuje się pantokareny?",
    choices: [
      "GZ jest poziomym ramieniem między liniami ciężaru i wyporu, a pantokareny podają KN potrzebne do wyznaczenia GZ.",
      "GZ jest pionową odległością G od stępki, a pantokareny podają wyłącznie zanurzenie.",
      "GZ jest kątem przechyłu, a pantokareny służą do wyznaczania DWT.",
      "GZ jest momentem swobodnej powierzchni, a KN oznacza wysokość metacentrum."
    ],
    answer: 0,
    explanation: "GZ jest poziomą odległością między linią działania ciężaru i wyporu przy określonym kącie przechyłu. Moment prostujący jest proporcjonalny do wyporności i GZ. Pantokareny podają geometryczne ramię KN dla różnych wyporności i kątów; po uwzględnieniu KG otrzymuje się GZ."
  },
  {
    id: 19,
    category: "Budowa i stateczność statku",
    title: "2.10. Swobodne powierzchnie cieczy",
    question: "Jak częściowo zapełniony zbiornik wpływa na stateczność początkową?",
    choices: [
      "Ruch cieczy daje efekt pozornego podniesienia G, a poprawkę FSC należy odjąć od GM.",
      "Ruch cieczy obniża pozornie G, dlatego FSC należy dodać do GM.",
      "Nie wpływa na GM, jeżeli ciecz ma taką samą gęstość jak woda morska.",
      "Zawsze zwiększa GZ, ponieważ ciecz przemieszcza się przeciwnie do przechyłu."
    ],
    answer: 0,
    explanation: "W częściowo zapełnionym zbiorniku ciecz przemieszcza się na stronę przechyłu. Powstaje dodatkowy moment przechylający, który można ująć jako pozorne podniesienie G. Poprawka FSC jest sumą momentów swobodnych powierzchni podzieloną przez wyporność i musi być odjęta od GM."
  },
  {
    id: 20,
    category: "Budowa i stateczność statku",
    title: "2.11. Próba przechyłów",
    question: "Na czym opiera się próba przechyłów?",
    choices: [
      "Na poprzecznym przesunięciu znanego ciężaru, pomiarze małego kąta przechyłu i zrównaniu momentu przechylającego z prostującym.",
      "Na zmianie kursu o 180° i pomiarze średnicy cyrkulacji.",
      "Na całkowitym opróżnieniu balastów i pomiarze wolnej burty.",
      "Na pomiarze okresu kołysań bez znajomości przesuwanego ciężaru."
    ],
    answer: 0,
    explanation: "Próba przechyłów wyznacza rzeczywiste GM, a po połączeniu z KM - KG statku lekkiego. Znany ciężar w przesuwa się poprzecznie o d, mierzy się mały kąt φ i równoważy moment przechylający z momentem prostującym."
  },
  {
    id: 21,
    category: "Budowa i stateczność statku",
    title: "2.12. Kryteria stateczności IMO",
    question: "Co sprawdza się według ogólnych kryteriów 2008 IS Code?",
    choices: [
      "Pola pod krzywą GZ, minimalne ramię, kąt maksimum i GM0 z uwzględnieniem FSC oraz kąta zalewania.",
      "Wyłącznie dodatnie GM przy zerowym zanurzeniu.",
      "Tylko maksymalną prędkość oraz promień cyrkulacji statku.",
      "Jedynie wolną burtę, bez analizy krzywej GZ."
    ],
    answer: 0,
    explanation: "Dla typowych statków objętych ogólnymi kryteriami 2008 IS Code sprawdza się pola pod krzywą GZ, minimalne ramię, kąt maksimum i GM0. Kryteria muszą być spełnione dla rzeczywistej kondycji z poprawkami na swobodne powierzchnie i z uwzględnieniem kąta zalewania."
  },
  {
    id: 22,
    category: "Budowa i stateczność statku",
    title: "2.13. Stateczność wzdłużna, przegłębienie i MCTC",
    question: "Co oznacza MCTC?",
    choices: [
      "Moment potrzebny do zmiany różnicy zanurzeń statku o 1 cm.",
      "Masę ładunku potrzebną do zwiększenia GM o 1 cm.",
      "Moment prostujący przy przechyle równym 1°.",
      "Metacentrum poprzeczne mierzone od stępki."
    ],
    answer: 0,
    explanation: "Stateczność wzdłużna opisuje opór statku przeciw zmianie przegłębienia. Metacentrum wzdłużne leży zwykle bardzo wysoko, ponieważ moment bezwładności wodnicy względem osi poprzecznej jest duży. Zmianę trymu wywołuje moment ciężaru względem LCF, a MCTC podaje moment potrzebny do zmiany różnicy zanurzeń o 1 cm."
  },
  {
    id: 23,
    category: "Budowa i stateczność statku",
    title: "2.14. AKH, pantokareny, Bonjean i arkusz Pirsowa",
    question: "Które przyporządkowanie dokumentacji hydrostatycznej jest poprawne?",
    choices: [
      "AKH podaje parametry względem zanurzenia, pantokareny KN, Bonjean pola wręgów, a Pirsow pomaga przy wyporze i zanurzeniach z przegłębieniem.",
      "AKH podaje wyłącznie listę załogi, Bonjean poprawki kompasu, a Pirsow certyfikaty klasy.",
      "Pantokareny podają plan balastowy, a skale Bonjeana poziomy ochrony ISPS.",
      "Arkusz Pirsowa służy tylko do obliczania GHA ciał niebieskich."
    ],
    answer: 0,
    explanation: "Arkusz krzywych hydrostatycznych daje parametry w funkcji zanurzenia: wyporność, ∇, KB, KM, TPC, MCTC, LCB, LCF i współczynniki pełnotliwości. Pantokareny dają KN dla kątów przechyłu. Skale Bonjeana podają pola wręgów, a arkusz Pirsowa służy do praktycznego określania wyporu i zanurzeń przy przegłębieniu."
  },
  {
    id: 24,
    category: "Budowa i stateczność statku",
    title: "2.15. Draft survey",
    question: "Na jakiej zasadzie draft survey wyznacza masę ładunku?",
    choices: [
      "Z różnicy skorygowanych wyporności przed i po operacji, po uwzględnieniu gęstości oraz ciężarów niebędących ładunkiem.",
      "Z różnicy GT i NT odczytanej z certyfikatu pomiarowego.",
      "Wyłącznie z liczby jednostek ładunkowych i ich objętości.",
      "Z porównania wolnej burty z wartością GM, bez odczytu zanurzeń."
    ],
    answer: 0,
    explanation: "Draft survey określa masę ładunku z różnicy wyporności przed i po operacji. Odczytuje się zanurzenia na obu burtach, poprawia je do pionów i średniego zanurzenia hydrostatycznego, uwzględnia trym, ugięcie kadłuba i gęstość wody, a następnie odejmuje balast, paliwo, wodę i pozostałe ciężary niebędące ładunkiem."
  },
  {
    id: 25,
    category: "Budowa i stateczność statku",
    title: "2.16. Wolna burta i znak Plimsolla",
    question: "Jak konwencyjnie definiuje się wolną burtę?",
    choices: [
      "Jako pionową odległość na śródokręciu od górnej krawędzi linii pokładowej do górnej krawędzi właściwej linii ładunkowej.",
      "Jako odległość od stępki do aktualnej wodnicy na dziobie.",
      "Jako szerokość pasa poszycia znajdującego się nad pokładem głównym.",
      "Jako różnicę zanurzenia dziobu i rufy."
    ],
    answer: 0,
    explanation: "Wolna burta jest przypisaną pionową odległością mierzoną na śródokręciu od górnej krawędzi linii pokładowej do górnej krawędzi właściwej linii ładunkowej. Ogranicza maksymalne zanurzenie, zapewnia rezerwę pływalności, szczelność pogodową i ograniczenie obciążeń kadłuba."
  },
  {
    id: 26,
    category: "Budowa i stateczność statku",
    title: "2.17. System balastowy",
    question: "Jakie zadania realizuje system balastowy?",
    choices: [
      "Reguluje zanurzenie, przegłębienie, przechył, stateczność i naprężenia, z zachowaniem wymagań BWM.",
      "Służy wyłącznie do gaszenia pożarów w siłowni.",
      "Zmienia jedynie prędkość statku przez napełnianie skrajnika dziobowego.",
      "Zastępuje system zęzowy i nie wpływa na stateczność."
    ],
    answer: 0,
    explanation: "System balastowy reguluje zanurzenie, przegłębienie, przechył, stateczność i naprężenia kadłuba. Obejmuje zbiorniki, pompy, rurociągi, zawory, odpowietrzenia, pomiary poziomu i system zarządzania wodą balastową. Każda operacja musi równocześnie spełniać wymagania stateczności, wytrzymałości i BWM."
  },
  {
    id: 27,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.1. MARPOL - sześć załączników",
    question: "Które przyporządkowanie załączników MARPOL jest poprawne?",
    choices: [
      "I oleje, II szkodliwe substancje ciekłe luzem, III w opakowaniach, IV ścieki, V śmieci, VI powietrze.",
      "I ścieki, II śmieci, III oleje, IV powietrze, V ładunki masowe, VI balast.",
      "I ochrona statku, II szkolenie, III stateczność, IV wolna burta, V klasa, VI radio.",
      "I oleje, II ścieki, III balast, IV śmieci, V powietrze, VI ochrona portu."
    ],
    answer: 0,
    explanation: "MARPOL 73/78 jest podstawową konwencją zapobiegania zanieczyszczaniu morza przez statki z przyczyn operacyjnych i awaryjnych. Ma sześć załączników: I - oleje, II - szkodliwe substancje ciekłe luzem, III - szkodliwe substancje w opakowaniach, IV - ścieki, V - śmieci, VI - zanieczyszczenie powietrza."
  },
  {
    id: 28,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.2. ISM Code i Safety Management System",
    question: "Kto otrzymuje DOC, a kto SMC w systemie ISM?",
    choices: [
      "DOC otrzymuje firma, a SMC konkretny statek.",
      "DOC otrzymuje kapitan, a SMC każdy członek załogi.",
      "DOC otrzymuje statek, a SMC wyłącznie administracja portu.",
      "Oba dokumenty otrzymuje towarzystwo klasyfikacyjne i nie dotyczą statku."
    ],
    answer: 0,
    explanation: "ISM Code tworzy międzynarodowy standard bezpiecznego zarządzania statkiem i zapobiegania zanieczyszczeniom. Firma wdraża Safety Management System - SMS. Dokument zgodności DOC otrzymuje firma, a Safety Management Certificate - SMC otrzymuje konkretny statek."
  },
  {
    id: 29,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.4. Cykl przeglądów HSSC",
    question: "Który opis typowego cyklu HSSC dla statku towarowego jest prawidłowy?",
    choices: [
      "Certyfikat zwykle do 5 lat, roczny w oknie ±3 miesięcy, pośredni około 2. lub 3. rocznicy, odnowieniowy przed wygaśnięciem.",
      "Certyfikat zawsze na rok, bez przeglądów rocznych i pośrednich.",
      "Certyfikat bezterminowy, a przegląd wyłącznie po wypadku.",
      "Cykl 10-letni z jednym przeglądem pośrednim w 8. roku."
    ],
    answer: 0,
    explanation: "Harmonized System of Survey and Certification porządkuje przeglądy konwencyjne w cyklu. Dla statku towarowego certyfikaty mają zwykle maksymalnie 5 lat, przeglądy roczne wykonuje się w oknie ±3 miesiące, przegląd pośredni przypada około 2. lub 3. rocznicy, a odnowieniowy przed upływem certyfikatu."
  },
  {
    id: 30,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.5. Port State Control - przebieg i rodzaje inspekcji",
    question: "Kiedy PSC przechodzi od inspekcji początkowej do bardziej szczegółowej?",
    choices: [
      "Gdy występują clear grounds wskazujące na możliwą niezgodność lub zły stan.",
      "Zawsze automatycznie po sprawdzeniu nazwy statku.",
      "Wyłącznie na pisemny wniosek kapitana kontrolowanego statku.",
      "Dopiero po zakończeniu ważności wszystkich certyfikatów."
    ],
    answer: 0,
    explanation: "PSC kontroluje w porcie obcy statek. Inspekcja początkowa obejmuje certyfikaty, dokumenty i ogólny stan. Jeżeli istnieją clear grounds, następuje inspekcja bardziej szczegółowa. Statek wysokiego ryzyka lub określonego typu i wieku może podlegać inspekcji rozszerzonej."
  },
  {
    id: 31,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.7. ISPS - ochrona statku i obiektu portowego",
    question: "Które stwierdzenie o ISPS Code jest prawidłowe?",
    choices: [
      "Wynika z SOLAS XI-2, część A jest obowiązkowa, część B zawiera wskazówki, a system ma trzy poziomy ochrony.",
      "Jest dobrowolnym dodatkiem do MARPOL i ma sześć poziomów ochrony.",
      "Dotyczy wyłącznie stateczności statku i jest częścią STCW.",
      "Część B jest obowiązkowa, część A informacyjna, a poziom ochrony jest zawsze jeden."
    ],
    answer: 0,
    explanation: "ISPS Code jest obowiązkowym systemem ochrony statków i obiektów portowych wdrożonym przez SOLAS XI-2. Część A jest obowiązkowa, a część B zawiera wskazówki. System opiera się na ocenie zagrożeń, planach ochrony, wyznaczonych osobach i trzech poziomach ochrony."
  },
  {
    id: 32,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.10. STCW i sposób omawiania konwencji",
    question: "Jaką rolę pełnią części A i B STCW Code?",
    choices: [
      "Część A zawiera wymagania obowiązkowe, a część B wytyczne; dokumenty wydaje lub uznaje administracja bandery.",
      "Część A jest dobrowolna, część B obowiązkowa, a dyplomy wydaje bezpośrednio IMO.",
      "Obie części dotyczą wyłącznie konstrukcji kadłuba i nie odnoszą się do wacht.",
      "Część A dotyczy MARPOL, a część B wyłącznie inspekcji PSC."
    ],
    answer: 0,
    explanation: "STCW 1978, wraz z późniejszymi zmianami, ustanawia minimalne międzynarodowe wymagania dotyczące szkolenia, certyfikacji i pełnienia wacht przez marynarzy. Konwencja zawiera zobowiązania państw i przepisy, natomiast STCW Code rozwija wymagania techniczne: część A jest obowiązkowa, a część B ma charakter wytycznych. Dokumenty wydaje lub uznaje administracja państwa bandery."
  },
  {
    id: 33,
    category: "Dokumenty, konwencje i inspekcje",
    title: "3.11. Korozja na statku - mechanizm, miejsca i ochrona",
    question: "Jaki jest podstawowy mechanizm korozji stali w środowisku morskim?",
    choices: [
      "Proces elektrochemiczny z obszarem anodowym, katodowym, połączeniem metalicznym i wodą morską jako elektrolitem.",
      "Wyłącznie mechaniczne ścieranie stali przez fale, bez reakcji elektrochemicznych.",
      "Proces zachodzący tylko w całkowicie suchym metalu bez dostępu tlenu.",
      "Zmiana objętości stali spowodowana wyłącznie niską temperaturą."
    ],
    answer: 0,
    explanation: "Korozja stali jest najczęściej procesem elektrochemicznym. Na powierzchni tworzą się obszary anodowe i katodowe połączone metalem, a woda morska działa jako elektrolit. W obszarze anodowym żelazo przechodzi do roztworu i ubywa materiału. Szybkość procesu zwiększają wilgoć, sole, tlen, podwyższona temperatura, uszkodzenia powłoki, zastoiny i kontakt różnych metali."
  },
  {
    id: 34,
    category: "COLREG - prawidła drogi",
    title: "3.12. Prawidło 19 COLREG - ograniczona widzialność",
    question: "Kiedy stosuje się prawidło 19 COLREG i czego wymaga ono od statku o napędzie mechanicznym?",
    choices: [
      "Gdy statki nie są wzajemnie w zasięgu wzroku w ograniczonej widzialności lub jej pobliżu; wymaga bezpiecznej prędkości i gotowości maszyn.",
      "Wyłącznie gdy statki widzą się w dzień; wymaga utrzymania maksymalnej prędkości.",
      "Tylko na kotwicy podczas dobrej widzialności; wymaga wyłączenia napędu.",
      "Wyłącznie podczas wyprzedzania w wąskim przejściu; nie dotyczy pracy maszyn."
    ],
    answer: 0,
    explanation: "Prawidło 19 stosuje się do statków, które nie znajdują się wzajemnie w zasięgu wzroku i nawigują w obszarze ograniczonej widzialności albo w jego pobliżu. Każdy statek prowadzi nawigację z bezpieczną prędkością dostosowaną do warunków. Statek o napędzie mechanicznym utrzymuje maszyny gotowe do natychmiastowego manewru."
  },
  {
    id: 35,
    category: "COLREG - prawidła drogi",
    title: "3.13.1. Prawidło 5 - Obserwacja",
    question: "Jaki tytuł ma prawidło 5 COLREG?",
    choices: [
      "Obserwacja.",
      "Szybkość bezpieczna.",
      "Ryzyko zderzenia.",
      "Działanie w celu uniknięcia zderzenia."
    ],
    answer: 0,
    explanation: "Prawidło 5 nosi tytuł „Obserwacja”. Każdy statek powinien stale prowadzić właściwą obserwację wzrokową, słuchową i za pomocą wszystkich dostępnych środków odpowiednich do warunków. Celem jest pełna ocena sytuacji oraz ryzyka zderzenia."
  },
  {
    id: 36,
    category: "COLREG - prawidła drogi",
    title: "3.13.2. Prawidło 6 - Szybkość bezpieczna",
    question: "Który numer nosi prawidło „Szybkość bezpieczna”?",
    choices: [
      "Prawidło 6.",
      "Prawidło 5.",
      "Prawidło 7.",
      "Prawidło 8."
    ],
    answer: 0,
    explanation: "„Szybkość bezpieczna” to prawidło 6. Prędkość musi umożliwiać skuteczne działanie w celu uniknięcia zderzenia i zatrzymanie statku na odległości odpowiedniej do okoliczności. Uwzględnia się między innymi widzialność, natężenie ruchu, zdolność manewrową, wiatr, stan morza, zanurzenie oraz ograniczenia radaru."
  },
  {
    id: 37,
    category: "COLREG - prawidła drogi",
    title: "3.13.3. Prawidło 7 - Ryzyko zderzenia",
    question: "Jaki tytuł ma prawidło 7 COLREG?",
    choices: [
      "Ryzyko zderzenia.",
      "Obserwacja.",
      "Wąskie przejścia.",
      "Wzajemne obowiązki statków."
    ],
    answer: 0,
    explanation: "Prawidło 7 nosi tytuł „Ryzyko zderzenia”. Do oceny należy używać wszystkich dostępnych środków odpowiednich do warunków, a przy wątpliwościach przyjąć, że ryzyko istnieje. Stały lub prawie stały namiar przy zmniejszającej się odległości jest typowym sygnałem zagrożenia."
  },
  {
    id: 38,
    category: "COLREG - prawidła drogi",
    title: "3.13.4. Prawidło 8 - Unikanie zderzenia",
    question: "Który numer nosi prawidło „Działanie w celu uniknięcia zderzenia”?",
    choices: [
      "Prawidło 8.",
      "Prawidło 6.",
      "Prawidło 12.",
      "Prawidło 19."
    ],
    answer: 0,
    explanation: "„Działanie w celu uniknięcia zderzenia” to prawidło 8. Manewr powinien być wykonany odpowiednio wcześnie, być zdecydowany i zgodny z dobrą praktyką morską. Zmiana kursu lub prędkości powinna być na tyle wyraźna, aby była łatwo zauważalna, a jej skuteczność musi być kontrolowana do chwili bezpiecznego minięcia."
  },
  {
    id: 39,
    category: "COLREG - prawidła drogi",
    title: "3.13.5. Prawidła 9 i 10 - organizacja ruchu",
    question: "Które przyporządkowanie tytułów prawideł 9 i 10 jest prawidłowe?",
    choices: [
      "9 - Wąskie przejścia; 10 - Systemy rozgraniczenia ruchu.",
      "9 - Systemy rozgraniczenia ruchu; 10 - Wąskie przejścia.",
      "9 - Wyprzedzanie; 10 - Kursy przecinające się.",
      "9 - Obserwacja; 10 - Szybkość bezpieczna."
    ],
    answer: 0,
    explanation: "Prawidło 9 to „Wąskie przejścia”, a prawidło 10 to „Systemy rozgraniczenia ruchu”. Pierwsze reguluje między innymi poruszanie się blisko prawej granicy toru i zakaz utrudniania przejścia określonym statkom. Drugie określa sposób korzystania z torów kierunkowych, linii rozgraniczających i stref ruchu przybrzeżnego."
  },
  {
    id: 40,
    category: "COLREG - prawidła drogi",
    title: "3.13.6. Prawidło 13 - Wyprzedzanie",
    question: "Jaki tytuł ma prawidło 13 COLREG?",
    choices: [
      "Wyprzedzanie.",
      "Statki żaglowe.",
      "Statki idące wprost na siebie.",
      "Kursy przecinające się."
    ],
    answer: 0,
    explanation: "Prawidło 13 nosi tytuł „Wyprzedzanie”. Statek wyprzedzający ustępuje z drogi statkowi wyprzedzanemu i zachowuje ten obowiązek aż do ostatecznego minięcia oraz oddalenia się. W razie wątpliwości należy uznać, że wyprzedzanie ma miejsce."
  },
  {
    id: 41,
    category: "COLREG - prawidła drogi",
    title: "3.13.7. Prawidła 14 i 15 - sytuacje spotkaniowe",
    question: "Które przyporządkowanie tytułów prawideł 14 i 15 jest prawidłowe?",
    choices: [
      "14 - Statki idące wprost na siebie; 15 - Kursy przecinające się.",
      "14 - Kursy przecinające się; 15 - Statki idące wprost na siebie.",
      "14 - Statki żaglowe; 15 - Wyprzedzanie.",
      "14 - Wzajemne obowiązki statków; 15 - Ograniczona widzialność."
    ],
    answer: 0,
    explanation: "Prawidło 14 dotyczy statków idących wprost na siebie; oba statki o napędzie mechanicznym powinny zmienić kurs w prawo. Prawidło 15 dotyczy kursów przecinających się; statek mający drugi statek po swojej prawej burcie powinien ustąpić mu z drogi."
  },
  {
    id: 42,
    category: "COLREG - prawidła drogi",
    title: "3.13.8. Prawidła 16 i 17 - ustępowanie i pierwszeństwo",
    question: "Które przyporządkowanie tytułów prawideł 16 i 17 jest prawidłowe?",
    choices: [
      "16 - Działanie statku ustępującego z drogi; 17 - Działanie statku mającego pierwszeństwo drogi.",
      "16 - Działanie statku mającego pierwszeństwo drogi; 17 - Działanie statku ustępującego z drogi.",
      "16 - Wyprzedzanie; 17 - Kursy przecinające się.",
      "16 - Sygnały manewrowe; 17 - Sygnały podczas ograniczonej widzialności."
    ],
    answer: 0,
    explanation: "Prawidło 16 opisuje działanie statku ustępującego z drogi, które powinno być wczesne i zdecydowane. Prawidło 17 opisuje działanie statku mającego pierwszeństwo drogi: zasadniczo zachowuje on kurs i prędkość, lecz w określonych etapach może albo musi podjąć własne działanie, aby uniknąć zderzenia."
  },
  {
    id: 43,
    category: "COLREG - prawidła drogi",
    title: "3.13.9. Prawidło 18 - Wzajemne obowiązki statków",
    question: "Jaki tytuł ma prawidło 18 COLREG?",
    choices: [
      "Wzajemne obowiązki statków.",
      "Działanie statku ustępującego z drogi.",
      "Statki o napędzie mechanicznym w drodze.",
      "Zachowanie się statków podczas ograniczonej widzialności."
    ],
    answer: 0,
    explanation: "Prawidło 18 nosi tytuł „Wzajemne obowiązki statków”. Określa relacje między kategoriami statków, między innymi statkiem o napędzie mechanicznym, żaglowym, rybackim, nieodpowiadającym za swoje ruchy i o ograniczonej zdolności manewrowej. Nie zwalnia żadnego statku z obowiązku unikania zderzenia."
  },
  {
    id: 44,
    category: "COLREG - prawidła drogi",
    title: "3.13.10. Prawidła 34 i 35 - sygnały dźwiękowe",
    question: "Które przyporządkowanie tytułów prawideł 34 i 35 jest prawidłowe?",
    choices: [
      "34 - Sygnały manewrowe i ostrzegawcze; 35 - Sygnały dźwiękowe podczas ograniczonej widzialności.",
      "34 - Sygnały dźwiękowe podczas ograniczonej widzialności; 35 - Sygnały manewrowe i ostrzegawcze.",
      "34 - Sygnały wzywania pomocy; 35 - Sygnały zwrócenia uwagi.",
      "34 - Wyposażenie w środki sygnalizacji dźwiękowej; 35 - Zwolnienia."
    ],
    answer: 0,
    explanation: "Prawidło 34 obejmuje sygnały manewrowe i ostrzegawcze, stosowane przede wszystkim przez statki wzajemnie widoczne. Prawidło 35 określa sygnały dźwiękowe podczas ograniczonej widzialności zależnie od rodzaju statku i jego stanu ruchu. Wyposażenie w środki sygnalizacji opisuje prawidło 33."
  }
];
