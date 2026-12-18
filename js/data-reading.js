// Lesetexte mit Verständnisfragen.
// Erste Option in `o` ist jeweils die richtige (die App mischt die Reihenfolge).
// Level 1–3 und Teile von 4–5: Originaltexte. Literarische Auszüge: gemeinfreie Werke.
const READING = [
// ───────────────────────── LEVEL 1 ─────────────────────────
{
  id: 'mercato-sabato', level: 1,
  title: "Il mercato del sabato",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Ogni sabato in piazza Garibaldi c'è il mercato. Le bancarelle aprono alle sette di mattina. Marta compra frutta e verdura fresca: pomodori, zucchine e pesche. Il signor Bruno vende il formaggio e il pane. C'è sempre molta gente e i bambini mangiano un gelato. Il mercato chiude all'una.`,
  glossary: [["la bancarella", "der Marktstand"], ["fresco", "frisch"], ["la pesca", "der Pfirsich"], ["vendere", "verkaufen"]],
  questions: [
    { q: "Wann öffnen die Marktstände?", o: ["Um sieben Uhr morgens", "Um ein Uhr", "Um neun Uhr", "Am Sonntag"], e: "„Le bancarelle aprono alle sette di mattina“ = die Stände öffnen um sieben Uhr morgens." },
    { q: "Was verkauft Herr Bruno?", o: ["Käse und Brot", "Obst und Gemüse", "Eis", "Fisch"], e: "„Il signor Bruno vende il formaggio e il pane.“" },
  ],
},
{
  id: 'famiglia-napoli', level: 1,
  title: "Una famiglia di Napoli",
  source: "Originaltext im Stil einer Erzählung",
  text: `La famiglia Esposito abita a Napoli, vicino al mare. Il padre, Gennaro, lavora in una pizzeria. La madre, Anna, è insegnante. Hanno due figli: Luca ha otto anni e Sara ha dodici anni. La domenica tutta la famiglia pranza dalla nonna. La nonna prepara sempre la pasta al ragù.`,
  glossary: [["abitare", "wohnen"], ["l'insegnante", "die Lehrerin / der Lehrer"], ["pranzare", "zu Mittag essen"], ["preparare", "zubereiten"]],
  questions: [
    { q: "Was ist Anna von Beruf?", o: ["Lehrerin", "Pizzabäckerin", "Ärztin", "Verkäuferin"], e: "„La madre, Anna, è insegnante“ = die Mutter ist Lehrerin." },
    { q: "Wo isst die Familie sonntags zu Mittag?", o: ["Bei der Großmutter", "In der Pizzeria", "Am Meer", "Zu Hause"], e: "„La domenica tutta la famiglia pranza dalla nonna.“" },
  ],
},
{
  id: 'colazione-bar', level: 1,
  title: "La colazione al bar",
  source: "Originaltext im Stil einer Erzählung",
  text: `Ogni mattina Paolo va al bar sotto casa. Ordina un cappuccino e un cornetto alla marmellata. Paolo beve il cappuccino in piedi, al banco, come molti italiani. Il barista si chiama Franco ed è molto simpatico. Paolo paga un euro e ottanta e poi prende l'autobus per andare in ufficio.`,
  glossary: [["il cornetto", "das Hörnchen (Croissant)"], ["la marmellata", "die Marmelade"], ["in piedi", "im Stehen"], ["il banco", "die Theke"]],
  questions: [
    { q: "Wie trinkt Paolo seinen Cappuccino?", o: ["Im Stehen an der Theke", "Am Tisch draußen", "Im Büro", "Im Bus"], e: "„in piedi, al banco“ = im Stehen, an der Theke." },
    { q: "Wie viel bezahlt Paolo?", o: ["1,80 Euro", "1,08 Euro", "8,10 Euro", "18 Euro"], e: "„un euro e ottanta“ = ein Euro achtzig." },
  ],
},
{
  id: 'tempo-domani', level: 1,
  title: "Il tempo di domani",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Domani al nord il cielo è nuvoloso e piove a Milano e a Torino. Al centro il tempo è variabile, con sole e qualche nuvola. Al sud fa bel tempo: a Palermo e a Bari c'è il sole e fa caldo, circa venticinque gradi. Il vento è debole. Nel fine settimana arriva il freddo.`,
  glossary: [["nuvoloso", "bewölkt"], ["piovere", "regnen"], ["variabile", "wechselhaft"], ["il grado", "der Grad"], ["debole", "schwach"]],
  questions: [
    { q: "Wo regnet es morgen?", o: ["In Mailand und Turin", "In Palermo und Bari", "In Rom", "Nirgends"], e: "„piove a Milano e a Torino“ = es regnet in Mailand und Turin." },
    { q: "Was passiert am Wochenende?", o: ["Es wird kalt", "Es wird sehr heiß", "Es gibt starken Wind", "Es schneit im Süden"], e: "„Nel fine settimana arriva il freddo“ = am Wochenende kommt die Kälte." },
  ],
},
{
  id: 'biblioteca-montefiore', level: 1,
  title: "Una nuova biblioteca a Montefiore",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Il piccolo paese di Montefiore ha una nuova biblioteca. È in via Roma, accanto alla scuola. La biblioteca è aperta dal lunedì al venerdì, dalle nove alle diciotto. Ci sono libri per adulti e per bambini, e anche tre computer. L'ingresso è gratuito. Il sabato mattina c'è una lettura per i più piccoli.`,
  glossary: [["il paese", "das Dorf"], ["accanto a", "neben"], ["l'ingresso", "der Eintritt"], ["gratuito", "kostenlos"], ["la lettura", "die Lesung"]],
  questions: [
    { q: "Was kostet der Eintritt?", o: ["Nichts, er ist kostenlos", "Einen Euro", "Fünf Euro", "Nur Kinder zahlen nichts"], e: "„L'ingresso è gratuito“ = der Eintritt ist kostenlos." },
    { q: "Was gibt es am Samstagvormittag?", o: ["Eine Lesung für Kinder", "Einen Computerkurs", "Einen Markt", "Die Bibliothek ist geschlossen und sonst nichts"], e: "„Il sabato mattina c'è una lettura per i più piccoli“ = eine Lesung für die Kleinsten." },
  ],
},
{
  id: 'treno-firenze', level: 1,
  title: "In treno per Firenze",
  source: "Originaltext im Stil einer Erzählung",
  text: `Giulia è alla stazione di Roma. Il suo treno per Firenze parte alle dieci e un quarto dal binario otto. Giulia ha una valigia piccola e un biglietto di seconda classe. Il viaggio dura un'ora e mezza. A Firenze la aspetta la sua amica Chiara. Insieme visitano il Duomo e il Ponte Vecchio.`,
  glossary: [["il binario", "das Gleis"], ["la valigia", "der Koffer"], ["il biglietto", "die Fahrkarte"], ["durare", "dauern"], ["aspettare", "warten (auf)"]],
  questions: [
    { q: "Wann fährt der Zug ab?", o: ["Um 10:15 Uhr", "Um 10:45 Uhr", "Um 8 Uhr", "Um 10:30 Uhr"], e: "„alle dieci e un quarto“ = um Viertel nach zehn." },
    { q: "Wie lange dauert die Fahrt?", o: ["Eineinhalb Stunden", "Eine Stunde", "Eine Viertelstunde", "Zwei Stunden"], e: "„Il viaggio dura un'ora e mezza“ = die Reise dauert anderthalb Stunden." },
  ],
},

// ───────────────────────── LEVEL 2 ─────────────────────────
{
  id: 'domenica-garda', level: 2,
  title: "Una domenica sul lago",
  source: "Originaltext im Stil einer Erzählung",
  text: `Domenica scorsa Marco ed Elena sono andati sul Lago di Garda. Sono partiti da Verona in macchina alle otto e sono arrivati a Sirmione dopo un'ora. Hanno visitato il castello e hanno fatto una lunga passeggiata lungo il lago. A pranzo hanno mangiato pesce in un piccolo ristorante sul porto. Il pomeriggio ha cominciato a piovere, così sono tornati a casa presto, stanchi ma contenti.`,
  glossary: [["partire", "abfahren"], ["il castello", "die Burg"], ["la passeggiata", "der Spaziergang"], ["il porto", "der Hafen"], ["stanco", "müde"]],
  questions: [
    { q: "Von wo sind Marco und Elena losgefahren?", o: ["Aus Verona", "Aus Sirmione", "Aus Mailand", "Aus Venedig"], e: "„Sono partiti da Verona in macchina“ = sie sind mit dem Auto aus Verona losgefahren." },
    { q: "Warum sind sie früh nach Hause gefahren?", o: ["Weil es zu regnen begann", "Weil sie krank waren", "Weil das Restaurant zu war", "Weil das Auto kaputt war"], e: "„ha cominciato a piovere, così sono tornati a casa presto“." },
  ],
},
{
  id: 'derby-castelnuovo', level: 2,
  title: "Il derby va alla squadra di casa",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Ieri sera allo stadio comunale di Castelnuovo si è giocato il derby tra l'Atletico Castelnuovo e lo Sporting Valverde. Più di tremila tifosi hanno guardato la partita. Il primo tempo è finito zero a zero. Nel secondo tempo il giovane attaccante Davide Ferri ha segnato due gol. Gli ospiti hanno fatto un gol solo alla fine. Risultato finale: due a uno per il Castelnuovo.`,
  glossary: [["il tifoso", "der Fan"], ["la partita", "das Spiel"], ["il primo tempo", "die erste Halbzeit"], ["l'attaccante", "der Stürmer"], ["segnare", "ein Tor schießen"], ["l'ospite", "der Gast"]],
  questions: [
    { q: "Wie stand es nach der ersten Halbzeit?", o: ["0:0", "1:0", "2:1", "1:1"], e: "„Il primo tempo è finito zero a zero.“" },
    { q: "Wer hat zwei Tore geschossen?", o: ["Davide Ferri vom Castelnuovo", "Ein Spieler von Valverde", "Der Torwart", "Niemand"], e: "„il giovane attaccante Davide Ferri ha segnato due gol“." },
  ],
},
{
  id: 'tiramisu-nonna', level: 2,
  title: "Il tiramisù della nonna",
  source: "Originaltext im Stil einer Erzählung",
  text: `L'anno scorso ho imparato a fare il tiramisù. Mi ha insegnato mia nonna, che è nata a Treviso, la città dove, secondo molti, è nato questo dolce. Prima abbiamo preparato il caffè e l'abbiamo lasciato raffreddare. Poi abbiamo sbattuto le uova con lo zucchero e abbiamo aggiunto il mascarpone. Alla fine abbiamo bagnato i savoiardi nel caffè e abbiamo messo il cacao sopra. Il tiramisù deve riposare in frigo per qualche ora.`,
  glossary: [["raffreddare", "abkühlen"], ["sbattere", "schlagen (Eier)"], ["aggiungere", "hinzufügen"], ["il savoiardo", "der Löffelbiskuit"], ["riposare", "ruhen"]],
  questions: [
    { q: "Wo ist die Großmutter geboren?", o: ["In Treviso", "In Venedig", "In Rom", "In Neapel"], e: "„mia nonna, che è nata a Treviso“." },
    { q: "Was kommt ganz zum Schluss obendrauf?", o: ["Kakao", "Zucker", "Mascarpone", "Kaffee"], e: "„Alla fine … abbiamo messo il cacao sopra.“" },
  ],
},
{
  id: 'museo-gratis', level: 2,
  title: "Record di visitatori al museo",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Domenica scorsa a Borgo San Vito il museo civico è rimasto aperto gratis per tutto il giorno. Sono arrivati più di mille visitatori, un record per il piccolo museo. Molte famiglie con bambini hanno visto la nuova mostra sugli antichi Romani. Il direttore ha detto che è stata una giornata bellissima. L'iniziativa torna la prima domenica di ogni mese, sempre con ingresso libero.`,
  glossary: [["il visitatore", "der Besucher"], ["la mostra", "die Ausstellung"], ["antico", "antik, alt"], ["l'iniziativa", "die Aktion, Initiative"], ["l'ingresso libero", "freier Eintritt"]],
  questions: [
    { q: "Wie viele Besucher kamen?", o: ["Mehr als tausend", "Etwa hundert", "Genau zehntausend", "Weniger als tausend"], e: "„più di mille visitatori“ = mehr als tausend Besucher." },
    { q: "Wann gibt es die Aktion wieder?", o: ["Am ersten Sonntag jedes Monats", "Jeden Sonntag", "Nur einmal im Jahr", "Jeden Samstag"], e: "„la prima domenica di ogni mese“." },
  ],
},
{
  id: 'primo-giorno-lavoro', level: 2,
  title: "Il primo giorno di lavoro",
  source: "Originaltext im Stil einer Erzählung",
  text: `Lunedì Sofia ha cominciato a lavorare in un'agenzia di viaggi a Bologna. Si è svegliata alle sei perché era molto nervosa. È arrivata in ufficio con mezz'ora di anticipo. Il capo, il signor Marchetti, le ha presentato i colleghi e le ha spiegato il programma della settimana. A mezzogiorno Sofia ha mangiato con due colleghe in una trattoria vicina. La sera ha telefonato alla mamma: «È andato tutto bene!»`,
  glossary: [["l'agenzia di viaggi", "das Reisebüro"], ["svegliarsi", "aufwachen"], ["in anticipo", "zu früh, vorzeitig"], ["il capo", "der Chef"], ["presentare", "vorstellen"]],
  questions: [
    { q: "Warum ist Sofia um sechs Uhr aufgewacht?", o: ["Weil sie sehr nervös war", "Weil der Wecker kaputt war", "Weil ihre Mutter anrief", "Weil sie weit weg wohnt"], e: "„Si è svegliata alle sei perché era molto nervosa.“" },
    { q: "Wann kam Sofia im Büro an?", o: ["Eine halbe Stunde zu früh", "Pünktlich", "Eine halbe Stunde zu spät", "Erst mittags"], e: "„con mezz'ora di anticipo“ = eine halbe Stunde früher." },
  ],
},
{
  id: 'acqua-alta-venezia', level: 2,
  title: "Acqua alta a Venezia",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Ieri mattina a Venezia è tornata l'acqua alta. Alle nove il mare è salito di circa un metro e dieci centimetri. Piazza San Marco è rimasta sotto l'acqua per alcune ore. I turisti hanno camminato sulle passerelle e molti hanno comprato stivali di plastica. Alcuni negozi hanno aperto più tardi. Nel pomeriggio l'acqua è scesa e la vita in città è tornata normale.`,
  glossary: [["salire", "steigen"], ["la passerella", "der Laufsteg (Holzsteg)"], ["lo stivale", "der Stiefel"], ["scendere", "sinken, hinuntergehen"]],
  questions: [
    { q: "Wie hoch ist das Wasser gestiegen?", o: ["Etwa 1,10 Meter", "Etwa 10 Zentimeter", "Etwa 3 Meter", "Etwa 50 Zentimeter"], e: "„circa un metro e dieci centimetri“." },
    { q: "Was haben viele Touristen gekauft?", o: ["Plastikstiefel", "Regenschirme", "Boote", "Souvenirs"], e: "„molti hanno comprato stivali di plastica“." },
  ],
},

// ───────────────────────── LEVEL 3 ─────────────────────────
{
  id: 'pizza-margherita', level: 3,
  title: "La leggenda della pizza Margherita",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Si racconta che nel 1889 il re Umberto I e la regina Margherita erano in visita a Napoli. La regina voleva assaggiare la pizza, un piatto che allora mangiava soprattutto la gente povera. Il pizzaiolo Raffaele Esposito ne ha preparate tre diverse. Alla regina è piaciuta soprattutto quella con pomodoro, mozzarella e basilico, che aveva gli stessi colori della bandiera italiana. Per questo il pizzaiolo le ha dato il nome della regina. Secondo molti storici questa storia è in parte una leggenda, ma la pizza Margherita è diventata famosa in tutto il mondo.`,
  glossary: [["assaggiare", "probieren, kosten"], ["il pizzaiolo", "der Pizzabäcker"], ["la bandiera", "die Fahne, Flagge"], ["lo storico", "der Historiker"], ["la leggenda", "die Legende"]],
  questions: [
    { q: "Warum bekam die Pizza den Namen „Margherita“?", o: ["Zu Ehren der Königin, der sie am besten schmeckte", "Wegen einer Blume auf der Pizza", "Nach der Frau des Pizzabäckers", "Nach einer Straße in Neapel"], e: "„il pizzaiolo le ha dato il nome della regina“." },
    { q: "Was denken viele Historiker über die Geschichte?", o: ["Dass sie teilweise eine Legende ist", "Dass sie ganz sicher wahr ist", "Dass sie in Rom spielte", "Dass es keine Königin Margherita gab"], e: "„Secondo molti storici questa storia è in parte una leggenda.“" },
  ],
},
{
  id: 'dolomiti-rifugio', level: 3,
  title: "Due giorni nelle Dolomiti",
  source: "Originaltext im Stil einer Erzählung",
  text: `L'estate scorsa sono andato in montagna con mio fratello, nelle Dolomiti. Il primo giorno faceva bel tempo e abbiamo camminato per sei ore fino a un rifugio a duemila metri. Mentre salivamo, abbiamo visto alcune marmotte vicino al sentiero. Il secondo giorno, invece, il cielo era grigio e c'era molto vento. Il gestore del rifugio ci ha consigliato di non continuare, perché stava arrivando un temporale. Abbiamo aspettato fino a sera, giocando a carte e bevendo cioccolata calda. Il giorno dopo siamo ripartiti con il sole.`,
  glossary: [["il rifugio", "die Berghütte"], ["la marmotta", "das Murmeltier"], ["il sentiero", "der Wanderweg"], ["il gestore", "der Hüttenwirt, Betreiber"], ["il temporale", "das Gewitter"]],
  questions: [
    { q: "Welche Tiere haben die Brüder gesehen?", o: ["Murmeltiere", "Steinböcke", "Kühe", "Adler"], e: "„abbiamo visto alcune marmotte vicino al sentiero“." },
    { q: "Warum sind sie am zweiten Tag nicht weitergegangen?", o: ["Der Hüttenwirt warnte vor einem Gewitter", "Einer war verletzt", "Die Hütte war zu schön", "Sie hatten keine Lust mehr"], e: "„ci ha consigliato di non continuare, perché stava arrivando un temporale“." },
  ],
},
{
  id: 'vendemmia-langhe', level: 3,
  title: "Vendemmia anticipata nelle Langhe",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Nelle Langhe, le colline del Piemonte famose per il Barolo, la vendemmia è finita la settimana scorsa. Quest'anno l'estate è stata molto calda e secca, e per questo molti produttori hanno cominciato a raccogliere l'uva con dieci giorni di anticipo. «L'uva era poca, ma di ottima qualità», ha raccontato Giovanni Bertola, che con la sua famiglia ha una piccola azienda agricola vicino ad Alba. Come ogni anno, alla raccolta hanno partecipato anche molti giovani stranieri, che lavoravano tra i filari dalla mattina presto. Il vino nuovo, però, sarà pronto solo tra qualche anno.`,
  glossary: [["la vendemmia", "die Weinlese"], ["secco", "trocken"], ["raccogliere", "ernten, sammeln"], ["l'uva", "die Trauben"], ["l'azienda agricola", "der landwirtschaftliche Betrieb"], ["il filare", "die Rebzeile"]],
  questions: [
    { q: "Warum hat die Lese früher begonnen?", o: ["Weil der Sommer sehr heiß und trocken war", "Weil es zu viel geregnet hat", "Weil es an Helfern fehlte", "Weil der Wein schneller verkauft werden sollte"], e: "„l'estate è stata molto calda e secca, e per questo … con dieci giorni di anticipo“." },
    { q: "Wie war die Traubenernte laut Giovanni Bertola?", o: ["Wenig, aber von sehr guter Qualität", "Viel und sehr gut", "Viel, aber schlecht", "Komplett verloren"], e: "„L'uva era poca, ma di ottima qualità.“" },
  ],
},
{
  id: 'cane-ritrovato', level: 3,
  title: "Briciola è tornata a casa",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Una storia a lieto fine arriva da Colle Alto, un piccolo paese dell'Umbria. Tre giorni fa Briciola, una cagnolina di cinque anni, è scappata durante un temporale perché aveva paura dei tuoni. La sua padrona, una signora di settant'anni, l'ha cercata ovunque e ha appeso dei cartelli in tutto il paese. Ieri mattina un ragazzo che andava a scuola in bicicletta ha sentito abbaiare dentro un vecchio fienile. Briciola era lì, stanca e affamata, ma stava bene. Quando ha rivisto la padrona, ha cominciato a correre e a saltare di gioia.`,
  glossary: [["a lieto fine", "mit Happy End"], ["scappare", "weglaufen"], ["il tuono", "der Donner"], ["la padrona", "die Besitzerin"], ["abbaiare", "bellen"], ["il fienile", "die Scheune"]],
  questions: [
    { q: "Warum ist Briciola weggelaufen?", o: ["Sie hatte Angst vor dem Donner", "Sie suchte Futter", "Sie folgte einem Jungen", "Die Tür war offen geblieben"], e: "„è scappata durante un temporale perché aveva paura dei tuoni“." },
    { q: "Wo wurde die Hündin gefunden?", o: ["In einer alten Scheune", "In der Schule", "Im Wald", "Am Bahnhof"], e: "„ha sentito abbaiare dentro un vecchio fienile“." },
  ],
},
{
  id: 'erasmus-bologna', level: 3,
  title: "Il mio semestre a Bologna",
  source: "Originaltext im Stil einer Erzählung",
  text: `Quando sono arrivata a Bologna per il mio semestre Erasmus, non conoscevo nessuno e parlavo poco l'italiano. Abitavo in un appartamento con tre studentesse italiane, che all'inizio parlavano troppo velocemente per me. Ogni sera, però, cucinavamo insieme e loro mi correggevano con pazienza. Ho scoperto che a Bologna nessuno ordina gli «spaghetti alla bolognese»: qui il ragù si mangia con le tagliatelle. Dopo due mesi capivo quasi tutto e avevo molti amici. Quando sono tornata in Germania, a dicembre, ho pianto alla stazione.`,
  glossary: [["conoscere", "kennen"], ["all'inizio", "am Anfang"], ["correggere", "korrigieren"], ["la pazienza", "die Geduld"], ["scoprire", "entdecken"], ["piangere", "weinen"]],
  questions: [
    { q: "Was hat der Erzählerin beim Italienischlernen geholfen?", o: ["Das gemeinsame Kochen, bei dem sie korrigiert wurde", "Ein Sprachkurs an der Uni", "Italienisches Fernsehen", "Ein Wörterbuch"], e: "„Ogni sera … cucinavamo insieme e loro mi correggevano con pazienza.“" },
    { q: "Womit isst man in Bologna das Ragù?", o: ["Mit Tagliatelle", "Mit Spaghetti", "Mit Reis", "Mit Brot"], e: "„qui il ragù si mangia con le tagliatelle“." },
  ],
},
{
  id: 'giro-due-valli', level: 3,
  title: "Vittoria sotto la pioggia",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Ieri si è corsa la terza tappa del Giro delle Due Valli, una gara ciclistica per dilettanti. I corridori dovevano percorrere centoquaranta chilometri, con due salite molto difficili. Per gran parte della giornata ha piovuto e la strada era scivolosa. A venti chilometri dall'arrivo un gruppo di cinque ciclisti ha attaccato, ma solo il giovane Matteo Rinaldi è riuscito a restare davanti fino alla fine. All'arrivo, tra gli applausi del pubblico, ha alzato le braccia al cielo. Con questa vittoria Rinaldi ha conquistato anche la maglia di leader della classifica.`,
  glossary: [["la tappa", "die Etappe"], ["il dilettante", "der Amateur"], ["la salita", "der Anstieg"], ["scivoloso", "rutschig"], ["riuscire a", "es schaffen zu"], ["la classifica", "die Gesamtwertung"]],
  questions: [
    { q: "Wie war das Wetter während der Etappe?", o: ["Es regnete fast den ganzen Tag", "Sonnig und heiß", "Es schneite", "Sehr windig, aber trocken"], e: "„Per gran parte della giornata ha piovuto.“" },
    { q: "Was hat Rinaldi außer dem Etappensieg noch gewonnen?", o: ["Das Trikot des Gesamtführenden", "Ein neues Fahrrad", "Nichts", "Einen Profivertrag"], e: "„ha conquistato anche la maglia di leader della classifica“." },
  ],
},

// ───────────────────────── LEVEL 4 ─────────────────────────
{
  id: 'pinocchio-inizio', level: 4,
  title: "C'era una volta un pezzo di legno",
  source: "Carlo Collodi, Le avventure di Pinocchio (1883)",
  text: `C'era una volta... – Un re! – diranno subito i miei piccoli lettori. – No, ragazzi, avete sbagliato. C'era una volta un pezzo di legno. Non era un legno di lusso, ma un semplice pezzo da catasta, di quelli che d'inverno si mettono nelle stufe e nei caminetti per accendere il fuoco e per riscaldare le stanze. Non so come andasse, ma il fatto gli è che un bel giorno questo pezzo di legno capitò nella bottega di un vecchio falegname, il quale aveva nome mastr'Antonio, se non che tutti lo chiamavano maestro Ciliegia, per via della punta del suo naso, che era sempre lustra e paonazza, come una ciliegia matura.`,
  glossary: [["la catasta", "der Holzstoß"], ["la stufa", "der Ofen"], ["la bottega", "die Werkstatt"], ["il falegname", "der Tischler, Schreiner"], ["lustro", "glänzend"], ["paonazzo", "violettrot"]],
  questions: [
    { q: "Con che cosa comincia veramente la storia?", o: ["Con un pezzo di legno", "Con un re", "Con un bambino povero", "Con un vecchio falegname ricco"], e: "„C'era una volta un pezzo di legno“ – nicht ein König, wie die Leser erwarten." },
    { q: "Perché mastr'Antonio si chiama maestro Ciliegia?", o: ["Per il naso sempre lucido e rosso come una ciliegia", "Perché vendeva ciliegie", "Perché aveva un albero di ciliegie", "Perché era piccolo e rotondo"], e: "„per via della punta del suo naso, che era sempre lustra e paonazza, come una ciliegia matura“." },
  ],
},
{
  id: 'cuore-primo-giorno', level: 4,
  title: "Il primo giorno di scuola",
  source: "Edmondo De Amicis, Cuore (1886)",
  text: `Oggi primo giorno di scuola. Passarono come un sogno quei tre mesi di vacanza in campagna! Mia madre mi condusse questa mattina alla Sezione Baretti a farmi inscrivere per la terza elementare: io pensavo alla campagna e andavo di mala voglia. Tutte le strade brulicavano di ragazzi; le due botteghe di libraio erano affollate di padri e di madri che compravano zaini, cartelle e quaderni, e davanti alla scuola s'accalcava tanta gente che il bidello e la guardia civica duravan fatica a tenere sgombra la porta.`,
  glossary: [["iscrivere", "anmelden, einschreiben"], ["di mala voglia", "widerwillig"], ["brulicare", "wimmeln"], ["accalcarsi", "sich drängen"], ["il bidello", "der Schulhausmeister"], ["sgombro", "frei, geräumt"]],
  questions: [
    { q: "Con quale stato d'animo il ragazzo va a scuola?", o: ["Di mala voglia, pensando ancora alla campagna", "Felice e impaziente", "Arrabbiato con la madre", "Indifferente"], e: "„io pensavo alla campagna e andavo di mala voglia“ = er ging widerwillig." },
    { q: "Che cosa succedeva davanti alla scuola?", o: ["C'era tanta gente che era difficile tenere libera la porta", "Non c'era nessuno", "I ragazzi giocavano a pallone", "Il bidello vendeva quaderni"], e: "„s'accalcava tanta gente che il bidello e la guardia civica duravan fatica a tenere sgombra la porta“." },
  ],
},
{
  id: 'rosso-malpelo', level: 4,
  title: "Rosso Malpelo",
  source: "Giovanni Verga, Rosso Malpelo (1878, in Vita dei campi 1880)",
  text: `Malpelo si chiamava così perchè aveva i capelli rossi; ed aveva i capelli rossi perchè era un ragazzo malizioso e cattivo, che prometteva di riescire un fior di birbone. Sicchè tutti alla cava della rena rossa lo chiamavano Malpelo; e persino sua madre, col sentirgli dir sempre a quel modo, aveva quasi dimenticato il suo nome di battesimo. Del resto, ella lo vedeva soltanto il sabato sera, quando tornava a casa con quei pochi soldi della settimana; e siccome era malpelo c'era anche a temere che ne sottraesse un paio, di quei soldi; nel dubbio, per non sbagliare, la sorella maggiore gli faceva la ricevuta a scapaccioni.`,
  glossary: [["malizioso", "boshaft, durchtrieben"], ["il birbone", "der Schurke, Gauner"], ["la cava", "die Grube, der Steinbruch"], ["la rena", "der Sand"], ["il nome di battesimo", "der Taufname, Vorname"], ["lo scapaccione", "die Ohrfeige, der Klaps"]],
  questions: [
    { q: "Perché il ragazzo è chiamato Malpelo?", o: ["Perché ha i capelli rossi", "Perché è il nome di suo padre", "Perché lavora con i cavalli", "Perché è sempre sporco"], e: "„Malpelo si chiamava così perchè aveva i capelli rossi.“ (Der Text verbindet rote Haare ironisch mit Bosheit.)" },
    { q: "Come lo riceve la sorella il sabato sera?", o: ["Lo prende a schiaffi, per paura che abbia rubato dei soldi", "Gli prepara una bella cena", "Gli dà dei soldi in più", "Non lo vede mai"], e: "„la sorella maggiore gli faceva la ricevuta a scapaccioni“ – sie „quittiert“ mit Ohrfeigen." },
  ],
},
{
  id: 'lettera-nonno', level: 4,
  title: "La lettera nella soffitta",
  source: "Originaltext im Stil einer Erzählung",
  text: `Mentre svuotava la soffitta della casa dei nonni, Lucia trovò una vecchia scatola di latta. Dentro c'erano fotografie ingiallite e una lettera scritta a mano, datata 1956. L'aveva scritta il nonno, che allora lavorava in una miniera in Belgio, alla fidanzata rimasta in Abruzzo. «Se tutto andrà bene, tornerò in primavera e ci sposeremo», diceva. Lucia non sapeva che il nonno fosse stato emigrante: in famiglia nessuno ne aveva mai parlato. Quella sera telefonò alla zia, che le raccontò tutta la storia. Il nonno era rimasto in Belgio quattro anni e aveva risparmiato ogni centesimo per comprare la casa in cui Lucia, ora, stava frugando.`,
  glossary: [["la soffitta", "der Dachboden"], ["la latta", "das Blech"], ["ingiallito", "vergilbt"], ["la miniera", "das Bergwerk"], ["risparmiare", "sparen"], ["frugare", "herumstöbern"]],
  questions: [
    { q: "Dove lavorava il nonno nel 1956?", o: ["In una miniera in Belgio", "In una fabbrica a Milano", "In campagna in Abruzzo", "In un porto in Francia"], e: "„il nonno, che allora lavorava in una miniera in Belgio“." },
    { q: "Perché Lucia è sorpresa dalla lettera?", o: ["Nessuno in famiglia le aveva mai parlato dell'emigrazione del nonno", "La lettera era scritta in francese", "Il nonno non si era mai sposato", "La lettera era indirizzata a lei"], e: "„Lucia non sapeva che il nonno fosse stato emigrante: in famiglia nessuno ne aveva mai parlato.“" },
  ],
},
{
  id: 'sassi-matera', level: 4,
  title: "La rinascita dei Sassi di Matera",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Per secoli i Sassi di Matera, in Basilicata, sono stati un quartiere di case scavate nella roccia. Fino agli anni Cinquanta vi abitavano migliaia di persone, spesso in condizioni molto difficili: intere famiglie dividevano una sola stanza con gli animali, senza acqua corrente né elettricità. Negli anni Cinquanta lo Stato decise di trasferire gli abitanti in quartieri nuovi, e i Sassi rimasero quasi vuoti per decenni. Poi, lentamente, la città ha cominciato a recuperarli. Nel 1993 sono diventati patrimonio dell'UNESCO e nel 2019 Matera è stata Capitale europea della cultura. Oggi le antiche grotte ospitano alberghi, ristoranti e musei.`,
  glossary: [["scavare", "graben, aushöhlen"], ["la roccia", "der Fels"], ["l'acqua corrente", "fließendes Wasser"], ["trasferire", "umsiedeln, verlegen"], ["recuperare", "wiederherstellen, zurückgewinnen"], ["la grotta", "die Höhle"]],
  questions: [
    { q: "Com'era la vita nei Sassi fino agli anni Cinquanta?", o: ["Molto difficile: famiglie e animali in una stanza, senza acqua né luce", "Comoda e moderna", "Riservata ai ricchi", "Nessuno ci abitava"], e: "„intere famiglie dividevano una sola stanza con gli animali, senza acqua corrente né elettricità“." },
    { q: "Che cosa è successo nel 2019?", o: ["Matera è stata Capitale europea della cultura", "I Sassi sono diventati patrimonio UNESCO", "Gli abitanti sono stati trasferiti", "È stato aperto il primo albergo"], e: "„nel 2019 Matera è stata Capitale europea della cultura“ (UNESCO war schon 1993)." },
  ],
},
{
  id: 'caffe-sospeso', level: 4,
  title: "Il caffè sospeso",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `A Napoli esiste un'usanza antica e generosa: il caffè sospeso. Chi entra in un bar ed è di buon umore paga due caffè, ma ne beve soltanto uno. Il secondo resta «sospeso», in attesa di qualcuno che non può permetterselo. Più tardi, magari, entrerà un anziano con una pensione minima o uno studente rimasto senza soldi, e chiederà timidamente se c'è un sospeso. Il barista, senza fare domande, gli servirà il caffè. Negli ultimi anni questa tradizione si è diffusa anche in altre città e perfino all'estero, dove alcuni locali l'hanno estesa al pane, ai libri e ai biglietti del cinema.`,
  glossary: [["l'usanza", "der Brauch"], ["sospeso", "in der Schwebe, offen"], ["permettersi", "sich leisten"], ["timidamente", "schüchtern"], ["diffondersi", "sich verbreiten"], ["estendere", "ausweiten"]],
  questions: [
    { q: "Che cosa fa chi lascia un caffè sospeso?", o: ["Paga due caffè ma ne beve uno solo", "Lascia il caffè a metà", "Paga il caffè il giorno dopo", "Beve due caffè e ne paga uno"], e: "„paga due caffè, ma ne beve soltanto uno“." },
    { q: "Per chi è pensato il caffè sospeso?", o: ["Per chi non può permetterselo", "Per il barista", "Per i turisti", "Per i clienti abituali"], e: "„in attesa di qualcuno che non può permetterselo“." },
  ],
},

// ───────────────────────── LEVEL 5 ─────────────────────────
{
  id: 'promessi-sposi-lago', level: 5,
  title: "Quel ramo del lago di Como",
  source: "Alessandro Manzoni, I promessi sposi (1840)",
  text: `Quel ramo del lago di Como, che volge a mezzogiorno, tra due catene non interrotte di monti, tutto a seni e a golfi, a seconda dello sporgere e del rientrare di quelli, vien, quasi a un tratto, a ristringersi, e a prender corso e figura di fiume, tra un promontorio a destra, e un'ampia costiera dall'altra parte; e il ponte, che ivi congiunge le due rive, par che renda ancor più sensibile all'occhio questa trasformazione, e segni il punto in cui il lago cessa, e l'Adda rincomincia, per ripigliar poi nome di lago dove le rive, allontanandosi di nuovo, lascian l'acqua distendersi e rallentarsi in nuovi golfi e in nuovi seni.`,
  glossary: [["il ramo", "der Arm (eines Sees)"], ["volgere a mezzogiorno", "nach Süden verlaufen"], ["il seno", "die Bucht"], ["sporgere", "vorspringen"], ["ristringersi", "sich verengen"], ["ripigliare", "wieder annehmen"]],
  questions: [
    { q: "Che cosa succede al lago, secondo la descrizione?", o: ["A un certo punto si restringe e prende la forma di un fiume", "Diventa sempre più largo verso il mare", "Si divide in due laghi uguali", "Finisce contro una montagna"], e: "„vien, quasi a un tratto, a ristringersi, e a prender corso e figura di fiume“." },
    { q: "Che cosa segna il ponte?", o: ["Il punto in cui il lago finisce e ricomincia l'Adda", "Il confine con la Svizzera", "L'inizio delle montagne", "Il centro della città di Como"], e: "„e segni il punto in cui il lago cessa, e l'Adda rincomincia“." },
  ],
},
{
  id: 'malavoglia-inizio', level: 5,
  title: "I Malavoglia",
  source: "Giovanni Verga, I Malavoglia (1881)",
  text: `Un tempo i Malavoglia erano stati numerosi come i sassi della strada vecchia di Trezza; ce n'erano persino ad Ognina, e ad Aci Castello, tutti buona e brava gente di mare, proprio all'opposto di quel che sembrava dal nomignolo, come dev'essere. Veramente nel libro della parrocchia si chiamavano Toscano, ma questo non voleva dir nulla, poiché da che il mondo era mondo, all'Ognina, a Trezza e ad Aci Castello, li avevano sempre conosciuti per Malavoglia, di padre in figlio, che avevano sempre avuto delle barche sull'acqua, e delle tegole al sole.`,
  glossary: [["il sasso", "der Stein"], ["il nomignolo", "der Spitzname"], ["la parrocchia", "die Pfarrei"], ["da che il mondo è mondo", "seit Menschengedenken"], ["la tegola", "der Dachziegel"]],
  questions: [
    { q: "Qual era il vero cognome dei Malavoglia?", o: ["Toscano", "Trezza", "Castello", "Ognina"], e: "„nel libro della parrocchia si chiamavano Toscano“ – „Malavoglia“ ist nur ein Spitzname." },
    { q: "Che tipo di persone erano i Malavoglia?", o: ["Brava gente di mare, al contrario di quanto suggerisce il soprannome", "Pigri, come dice il soprannome", "Ricchi commercianti di città", "Contadini dell'interno"], e: "„tutti buona e brava gente di mare, proprio all'opposto di quel che sembrava dal nomignolo“ (mala voglia = Unlust)." },
  ],
},
{
  id: 'mattia-pascal', level: 5,
  title: "Io mi chiamo Mattia Pascal",
  source: "Luigi Pirandello, Il fu Mattia Pascal (1904)",
  text: `Una delle poche cose, anzi forse la sola ch'io sapessi di certo era questa: che mi chiamavo Mattia Pascal. E me ne approfittavo. Ogni qual volta qualcuno de' miei amici o conoscenti dimostrava d'aver perduto il senno fino al punto di venire da me per qualche consiglio o suggerimento, mi stringevo nelle spalle, socchiudevo gli occhi e gli rispondevo: – Io mi chiamo Mattia Pascal.`,
  glossary: [["approfittarsene", "es ausnutzen"], ["il senno", "der Verstand"], ["il suggerimento", "der Rat, Hinweis"], ["stringersi nelle spalle", "mit den Schultern zucken"], ["socchiudere", "halb schließen"]],
  questions: [
    { q: "Quale era l'unica cosa che il narratore sapeva con certezza?", o: ["Come si chiamava", "Dove abitava", "Che lavoro faceva", "Chi erano i suoi amici"], e: "„la sola ch'io sapessi di certo era questa: che mi chiamavo Mattia Pascal“." },
    { q: "Come rispondeva a chi gli chiedeva un consiglio?", o: ["Diceva soltanto il proprio nome", "Dava consigli molto precisi", "Lo mandava da un altro amico", "Non rispondeva affatto"], e: "„gli rispondevo: – Io mi chiamo Mattia Pascal.“ – eine ironische Nicht-Antwort." },
  ],
},
{
  id: 'spedizione-mille', level: 5,
  title: "La spedizione dei Mille",
  source: "Originaltext im Stil einer Zeitungsmeldung (Geschichte)",
  text: `Nella notte tra il 5 e il 6 maggio 1860 poco più di mille volontari, guidati da Giuseppe Garibaldi, partirono dallo scoglio di Quarto, vicino a Genova, a bordo di due piroscafi. Erano in gran parte giovani studenti, artigiani e professionisti del Nord, armati male e privi di esperienza militare, eppure animati dal sogno di un'Italia unita. Sbarcati a Marsala l'11 maggio, sconfissero le truppe borboniche a Calatafimi e, con l'appoggio di molti siciliani, conquistarono in poche settimane l'intera isola. Risalita la penisola, Garibaldi entrò a Napoli in settembre e, nell'autunno, consegnò i territori conquistati a Vittorio Emanuele II. Pochi mesi dopo, il 17 marzo 1861, veniva proclamato il Regno d'Italia.`,
  glossary: [["lo scoglio", "die Klippe"], ["il piroscafo", "der Dampfer"], ["privo di", "ohne"], ["sbarcare", "an Land gehen"], ["sconfiggere", "besiegen"], ["l'appoggio", "die Unterstützung"]],
  questions: [
    { q: "Chi erano, in maggioranza, i volontari di Garibaldi?", o: ["Giovani studenti, artigiani e professionisti senza esperienza militare", "Soldati di professione dell'esercito piemontese", "Contadini siciliani", "Mercenari stranieri"], e: "„giovani studenti, artigiani e professionisti del Nord, armati male e privi di esperienza militare“." },
    { q: "Dove sbarcarono i Mille?", o: ["A Marsala", "A Quarto", "A Napoli", "A Calatafimi"], e: "„Sbarcati a Marsala l'11 maggio“ – Quarto war der Abfahrtsort, Calatafimi der Ort der Schlacht." },
  ],
},
{
  id: 'ritorno-lupo', level: 5,
  title: "Il ritorno del lupo",
  source: "Originaltext im Stil einer Zeitungsmeldung",
  text: `Mezzo secolo fa il lupo sembrava destinato a scomparire dall'Italia. Perseguitato per secoli da pastori e cacciatori, che lo consideravano un nemico da eliminare, negli anni Settanta del Novecento sopravviveva soltanto in poche zone isolate dell'Appennino centrale e meridionale: secondo le stime dell'epoca, ne restava forse un centinaio di esemplari. Da allora, grazie alla protezione legale e allo spopolamento delle montagne, che ha restituito spazio ai boschi e agli animali selvatici, la specie si è ripresa in modo sorprendente. Oggi si stima che in Italia vivano diverse migliaia di lupi, presenti dalle Alpi fino alla Calabria. Il loro ritorno, tuttavia, non è privo di conflitti: gli allevatori lamentano gli attacchi al bestiame e chiedono indennizzi più rapidi.`,
  glossary: [["perseguitare", "verfolgen"], ["la stima", "die Schätzung"], ["lo spopolamento", "die Entvölkerung"], ["riprendersi", "sich erholen"], ["l'allevatore", "der Viehzüchter"], ["l'indennizzo", "die Entschädigung"]],
  questions: [
    { q: "Grazie a che cosa il lupo è tornato?", o: ["Alla protezione legale e allo spopolamento delle montagne", "All'importazione di lupi dall'estero", "All'aiuto dei cacciatori", "Alla costruzione di nuovi zoo"], e: "„grazie alla protezione legale e allo spopolamento delle montagne“." },
    { q: "Di che cosa si lamentano gli allevatori?", o: ["Degli attacchi dei lupi al bestiame", "Della mancanza di lupi", "Dei turisti in montagna", "Del prezzo della carne"], e: "„gli allevatori lamentano gli attacchi al bestiame“." },
  ],
},
{
  id: 'vecchio-orologiaio', level: 5,
  title: "Il vecchio orologiaio",
  source: "Originaltext im Stil einer Erzählung",
  text: `Il negozio di Ettore si trovava in fondo a un vicolo così stretto che, a mezzogiorno, il sole vi entrava appena per pochi minuti. Da quarant'anni l'orologiaio passava le giornate chino sul banco, una lente fissata all'occhio, ad aggiustare meccanismi che nessun altro in città avrebbe saputo riparare. I clienti si erano fatti sempre più rari: ormai tutti guardavano l'ora sul telefono, e gli orologi che gli portavano erano per lo più ricordi di famiglia, fermi da anni. Un pomeriggio d'inverno entrò un ragazzo con un vecchio orologio da tasca. «Era del mio bisnonno», disse, «e vorrei imparare ad aggiustarlo da solo.» Ettore lo guardò a lungo, come se non credesse alle proprie orecchie, poi gli indicò lo sgabello accanto al suo.`,
  glossary: [["il vicolo", "die Gasse"], ["chino", "gebeugt"], ["aggiustare", "reparieren"], ["l'orologio da tasca", "die Taschenuhr"], ["il bisnonno", "der Urgroßvater"], ["lo sgabello", "der Hocker"]],
  questions: [
    { q: "Perché i clienti di Ettore erano diventati rari?", o: ["Perché ormai tutti guardavano l'ora sul telefono", "Perché Ettore era diventato troppo caro", "Perché il negozio era stato chiuso", "Perché in città c'erano altri orologiai"], e: "„ormai tutti guardavano l'ora sul telefono“." },
    { q: "Che cosa chiede il ragazzo a Ettore?", o: ["Di imparare ad aggiustare l'orologio da solo", "Di comprare l'orologio", "Di vendergli un orologio nuovo", "Di lavorare come commesso"], e: "„vorrei imparare ad aggiustarlo da solo“ – darum bietet Ettore ihm den Hocker neben sich an." },
  ],
},
];
