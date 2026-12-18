/*
 * Grammatik-Lektionen Stufe 1–2
 * Übungstypen: siehe js/data-grammar.js
 *   level: Stufe der Lektion (1–5), l: Stufe der einzelnen Übung (fehlt = Stufe der Lektion)
 */
GRAMMAR.push(
{
  id: 'artikel', level: 1, icon: '🔤', title: 'Bestimmte Artikel', summary: 'il, lo, la, l\' – der, die, das',
  html: `
<p>Jedes italienische Nomen ist <b>männlich</b> oder <b>weiblich</b> – ein Neutrum gibt es nicht.
Faustregel: Endung <b>-o</b> ist meist männlich, <b>-a</b> meist weiblich, bei <b>-e</b> musst du das Geschlecht mitlernen.</p>
<table>
<tr><th></th><th>Singular</th><th>Plural</th><th>Wann?</th></tr>
<tr><td>m</td><td><b>il</b></td><td><b>i</b></td><td>vor Konsonant: <i>il libro</i> – <i>i libri</i></td></tr>
<tr><td>m</td><td><b>lo</b></td><td><b>gli</b></td><td>vor s + Konsonant, z, gn, ps, y: <i>lo studente</i> – <i>gli studenti</i>, <i>lo zio</i></td></tr>
<tr><td>m</td><td><b>l'</b></td><td><b>gli</b></td><td>vor Vokal: <i>l'amico</i> – <i>gli amici</i></td></tr>
<tr><td>f</td><td><b>la</b></td><td><b>le</b></td><td>vor Konsonant: <i>la casa</i> – <i>le case</i></td></tr>
<tr><td>f</td><td><b>l'</b></td><td><b>le</b></td><td>vor Vokal: <i>l'amica</i> – <i>le amiche</i></td></tr>
</table>
<div class="tip">💡 Lerne jedes Nomen immer <b>mit Artikel</b>: nicht „casa“, sondern „la casa“.
Wörter auf <b>-ione</b> sind fast immer weiblich: <i>la stazione</i>, <i>la lezione</i>.</div>
<p>Einige Wörter auf <b>-a</b> sind männlich, vor allem solche auf <b>-ma</b> aus dem Griechischen: <i>il problema</i>, <i>il sistema</i>, <i>il programma</i>.</p>`,
  ex: [
    { t: 'c', l: 1, q: '___ libro', o: ['il', 'lo', 'la', "l'"], e: 'libro ist männlich und beginnt mit einem Konsonanten → il.' },
    { t: 'c', l: 1, q: '___ casa', o: ['la', 'il', 'lo', "l'"], e: 'casa endet auf -a → weiblich → la.' },
    { t: 'c', l: 1, q: '___ studente', o: ['lo', 'il', 'la', "l'"], e: 's + Konsonant (st-) → lo.' },
    { t: 'c', l: 1, q: '___amico', o: ["l'", 'il', 'lo', 'la'], e: "Vor einem Vokal wird der Artikel zu l'." },
    { t: 'c', l: 2, q: '___ zio', o: ['lo', 'il', 'la', "l'"], e: 'Vor z steht lo.' },
    { t: 'c', l: 2, q: '___acqua', o: ["l'", 'la', 'lo', 'il'], e: "acqua ist weiblich und beginnt mit einem Vokal → l'." },
    { t: 'c', l: 2, q: '___ stazione', o: ['la', 'il', 'lo', "l'"], e: 'Wörter auf -ione sind weiblich.' },
    { t: 'c', l: 1, q: '___ treno', o: ['il', 'lo', 'la', "l'"], e: 'tr- ist kein s + Konsonant → il.' },
    { t: 'c', l: 1, s: 'Plural', q: '___ libri', o: ['i', 'gli', 'le', 'la'], e: 'Plural von il → i.' },
    { t: 'c', l: 2, s: 'Plural', q: '___ studenti', o: ['gli', 'i', 'le', 'lo'], e: 'Plural von lo → gli.' },
    { t: 'c', l: 2, s: 'Plural', q: '___ amici', o: ['gli', 'i', 'le', "l'"], e: "Plural von l' (männlich) → gli." },
    { t: 'c', l: 1, s: 'Plural', q: '___ case', o: ['le', 'i', 'gli', 'la'], e: 'Plural von la → le.' },
    { t: 't', l: 1, q: '___ sedia (der Stuhl)', a: 'la', e: 'sedia endet auf -a → la.' },
    { t: 't', l: 1, q: '___ giardino (der Garten)', a: 'il' },
    { t: 'o', l: 1, de: 'Der Wein ist gut.', a: 'Il vino è buono', x: ['la'] },
    { t: 'c', l: 2, s: 'Plural', q: '___ gnocchi', o: ['gli', 'i', 'le', 'lo'], e: 'Vor gn steht lo, im Plural gli: gli gnocchi.' },
    { t: 'c', l: 2, q: '___ problema', o: ['il', 'la', 'lo', "l'"], e: 'Achtung: problema ist männlich, obwohl es auf -a endet → il problema.' },
    { t: 't', l: 3, q: '___ psicologo (der Psychologe)', a: 'lo', e: 'Vor ps steht lo: lo psicologo.' },
  ],
},
{
  id: 'unbestimmt', level: 1, icon: '1️⃣', title: 'Unbestimmte Artikel', summary: 'un, uno, una, un\' – ein, eine',
  html: `
<table>
<tr><th></th><th>Artikel</th><th>Wann?</th></tr>
<tr><td>m</td><td><b>un</b></td><td>vor Konsonant und Vokal: <i>un libro</i>, <i>un amico</i></td></tr>
<tr><td>m</td><td><b>uno</b></td><td>vor s + Konsonant, z, gn, ps, y: <i>uno studente</i>, <i>uno zaino</i></td></tr>
<tr><td>f</td><td><b>una</b></td><td>vor Konsonant: <i>una casa</i></td></tr>
<tr><td>f</td><td><b>un'</b></td><td>vor Vokal: <i>un'amica</i></td></tr>
</table>
<div class="tip">💡 Männlich vor Vokal schreibt man <b>un</b> – ohne Apostroph: <i>un amico</i>.
Der Apostroph zeigt, dass ein Buchstabe weggefallen ist: <i>una amica</i> → <i>un'amica</i>.</div>
<p>Achtung bei Ausnahmen: <i>il problema</i> ist männlich, obwohl es auf -a endet – also <i>un problema</i>.
Und <i>la mano</i> (die Hand) ist weiblich, obwohl es auf -o endet – also <i>una mano</i>.</p>`,
  ex: [
    { t: 'c', l: 1, q: '___ ragazzo (Junge)', o: ['un', 'uno', 'una', "un'"] },
    { t: 'c', l: 1, q: '___ ragazza (Mädchen)', o: ['una', 'un', 'uno', "un'"] },
    { t: 'c', l: 1, q: '___ amico', o: ['un', "un'", 'uno', 'una'], e: 'Männlich vor Vokal: un – ohne Apostroph.' },
    { t: 'c', l: 1, q: '___amica', o: ["un'", 'un', 'una', 'uno'], e: "Weiblich vor Vokal: una → un'." },
    { t: 'c', l: 2, q: '___ zaino (Rucksack)', o: ['uno', 'un', 'una', "un'"], e: 'Vor z steht uno.' },
    { t: 'c', l: 2, q: '___ specchio (Spiegel)', o: ['uno', 'un', 'una', "un'"], e: 's + Konsonant → uno.' },
    { t: 'c', l: 1, q: '___ albergo', o: ['un', "un'", 'uno', 'una'], e: 'albergo ist männlich → un.' },
    { t: 'c', l: 2, q: '___isola (Insel)', o: ["un'", 'un', 'una', 'uno'], e: "isola ist weiblich und beginnt mit einem Vokal → un'." },
    { t: 'c', l: 1, q: '___ caffè', o: ['un', 'uno', 'una', "un'"], e: 'caffè ist männlich.' },
    { t: 't', l: 1, q: 'Vorrei ___ birra. (ein Bier)', a: 'una', e: 'birra ist weiblich.' },
    { t: 't', l: 2, q: "C'è ___ problema. (ein Problem)", a: 'un', e: 'Achtung: problema ist männlich (il problema)!' },
    { t: 'o', l: 1, de: 'Ich habe einen Bruder.', a: 'Ho un fratello', x: ['uno'] },
    { t: 'o', l: 1, de: 'Ich möchte einen Kaffee.', a: 'Vorrei un caffè', x: ['una'] },
    { t: 'c', l: 2, q: '___ psicologo', o: ['uno', 'un', 'una', "un'"], e: 'Vor ps steht uno.' },
    { t: 't', l: 2, q: 'Abito in ___ appartamento. (eine Wohnung)', a: 'un', e: 'appartamento ist männlich und beginnt mit Vokal → un (ohne Apostroph).' },
    { t: 'o', l: 2, de: 'Wir suchen ein Hotel.', a: 'Cerchiamo un albergo', x: ['uno'] },
    { t: 'c', l: 3, q: '___ mano (Hand)', o: ['una', 'un', 'uno', "un'"], e: 'Ausnahme: la mano ist weiblich, obwohl es auf -o endet → una mano.' },
    { t: 'c', l: 3, q: '___ sport', o: ['uno', 'un', 'una', "un'"], e: 's + Konsonant (sp-) → uno sport.' },
  ],
},
{
  id: 'essere-avere', level: 1, icon: '⭐', title: 'essere & avere', summary: 'sein und haben – die wichtigsten Verben',
  html: `
<table>
<tr><th>Person</th><th>essere (sein)</th><th>avere (haben)</th></tr>
<tr><td>io</td><td><i>sono</i></td><td><i>ho</i></td></tr>
<tr><td>tu</td><td><i>sei</i></td><td><i>hai</i></td></tr>
<tr><td>lui / lei / Lei</td><td><i>è</i></td><td><i>ha</i></td></tr>
<tr><td>noi</td><td><i>siamo</i></td><td><i>abbiamo</i></td></tr>
<tr><td>voi</td><td><i>siete</i></td><td><i>avete</i></td></tr>
<tr><td>loro</td><td><i>sono</i></td><td><i>hanno</i></td></tr>
</table>
<div class="tip">💡 Das Personalpronomen lässt man meist weg: <i>Sono tedesco.</i> = Ich bin Deutscher.
Das <b>h</b> bei avere wird nicht gesprochen.</div>
<p><b>Lei</b> (groß) ist die Höflichkeitsform „Sie“ und wird wie „er/sie“ konjugiert: <i>Lei è molto gentile.</i></p>
<p>Anders als im Deutschen mit <b>avere</b>: Alter, Hunger, Durst, Kälte –
<i>Ho 40 anni.</i> (Ich bin 40.) · <i>Ho fame.</i> (Ich habe Hunger.) · <i>Ho freddo.</i> (Mir ist kalt.)</p>`,
  ex: [
    { t: 'c', l: 1, q: 'Io ___ tedesco.', o: ['sono', 'sei', 'è', 'siamo'] },
    { t: 'c', l: 1, q: 'Tu ___ stanco?', o: ['sei', 'sono', 'è', 'siete'] },
    { t: 'c', l: 1, q: 'Lei ___ italiana.', o: ['è', 'ha', 'sei', 'sono'] },
    { t: 'c', l: 1, q: 'Noi ___ in Italia.', o: ['siamo', 'sono', 'siete', 'abbiamo'] },
    { t: 'c', l: 1, q: 'Voi ___ amici.', o: ['siete', 'siamo', 'sono', 'avete'] },
    { t: 'c', l: 1, q: 'Io ___ una macchina.', o: ['ho', 'hai', 'ha', 'sono'], e: 'haben → avere: io ho (das h ist stumm).' },
    { t: 'c', l: 1, q: 'Marco ___ un cane.', o: ['ha', 'hanno', 'è', 'hai'] },
    { t: 'c', l: 2, q: 'Noi ___ fame.', o: ['abbiamo', 'siamo', 'avete', 'hanno'], e: 'Hunger haben = avere fame.' },
    { t: 'c', l: 2, s: 'Achtung, Falle! Wie sagt man …', q: 'Ich bin 40 Jahre alt.', o: ['Ho 40 anni.', 'Sono 40 anni.', 'Sono vecchio 40 anni.', 'Ho vecchio 40 anni.'], e: 'Das Alter drückt man mit avere aus: Ho 40 anni.' },
    { t: 't', l: 1, q: 'Quanti anni ___? (tu, avere)', a: 'hai' },
    { t: 't', l: 2, q: 'Voi ___ tempo? (avere)', a: 'avete' },
    { t: 't', l: 1, q: 'I bambini ___ stanchi. (essere)', a: 'sono' },
    { t: 't', l: 2, q: 'Loro ___ una casa al mare. (avere)', a: 'hanno', e: 'loro hanno – das h ist stumm.' },
    { t: 'o', l: 1, de: 'Wir sind im Urlaub.', a: 'Siamo in vacanza', x: ['abbiamo'] },
    { t: 'o', l: 2, de: 'Ich habe Hunger und Durst.', a: 'Ho fame e sete', x: ['sono'] },
    { t: 'c', l: 2, s: 'Wie sagt man …', q: 'Mir ist kalt.', o: ['Ho freddo.', 'Sono freddo.', 'È freddo a me.', 'Mi ho freddo.'], e: 'Kälte empfinden = avere freddo. „Sono freddo“ hieße „Ich bin ein kalter Mensch“.' },
    { t: 't', l: 2, q: 'Signora, Lei ___ di qui? (essere)', a: 'è', e: 'Die Höflichkeitsform Lei wird wie „er/sie“ konjugiert: Lei è.' },
    { t: 'o', l: 3, de: 'Habt ihr Durst?', a: 'Avete sete', x: ['siete'], e: 'Durst haben = avere sete → voi avete.' },
  ],
},
{
  id: 'praesens', level: 2, icon: '🗣️', title: 'Verben im Präsens', summary: 'parlare, prendere, dormire – regelmäßige Verben',
  html: `
<p>Italienische Verben enden auf <b>-are</b>, <b>-ere</b> oder <b>-ire</b>. Endung abschneiden, Personalendung anhängen – fertig.</p>
<table>
<tr><th></th><th>parlare<br>sprechen</th><th>prendere<br>nehmen</th><th>dormire<br>schlafen</th></tr>
<tr><td>io</td><td>parl<b>o</b></td><td>prend<b>o</b></td><td>dorm<b>o</b></td></tr>
<tr><td>tu</td><td>parl<b>i</b></td><td>prend<b>i</b></td><td>dorm<b>i</b></td></tr>
<tr><td>lui/lei</td><td>parl<b>a</b></td><td>prend<b>e</b></td><td>dorm<b>e</b></td></tr>
<tr><td>noi</td><td>parl<b>iamo</b></td><td>prend<b>iamo</b></td><td>dorm<b>iamo</b></td></tr>
<tr><td>voi</td><td>parl<b>ate</b></td><td>prend<b>ete</b></td><td>dorm<b>ite</b></td></tr>
<tr><td>loro</td><td>parl<b>ano</b></td><td>prend<b>ono</b></td><td>dorm<b>ono</b></td></tr>
</table>
<div class="tip">💡 <b>io -o</b>, <b>tu -i</b> und <b>noi -iamo</b> sind bei allen drei Gruppen gleich!</div>
<p>Viele Verben auf -ire schieben <b>-isc-</b> ein: <i>capire</i> → <i>capisco</i>, <i>capisci</i>, <i>capisce</i>, <i>capiamo</i>, <i>capite</i>, <i>capiscono</i>.</p>
<p>Verben auf <b>-iare</b> behalten nur ein i: <i>mangiare</i> → <i>mangi</i>, <i>mangiamo</i>.</p>`,
  ex: [
    { t: 'c', l: 1, q: 'Io ___ italiano. (parlare)', o: ['parlo', 'parli', 'parla', 'parliamo'] },
    { t: 'c', l: 1, q: 'Tu ___ a Roma? (abitare)', o: ['abiti', 'abita', 'abito', 'abitate'] },
    { t: 'c', l: 1, q: 'Lei ___ molto. (lavorare)', o: ['lavora', 'lavori', 'lavoro', 'lavorano'] },
    { t: 'c', l: 2, q: 'Noi ___ la pizza. (mangiare)', o: ['mangiamo', 'mangiiamo', 'mangiate', 'mangiano'], e: 'Bei -iare-Verben nur ein i: mangiamo.' },
    { t: 'c', l: 2, q: 'Voi ___ il treno. (prendere)', o: ['prendete', 'prendate', 'prendiamo', 'prendono'] },
    { t: 'c', l: 2, q: 'Loro ___ un libro. (leggere)', o: ['leggono', 'leggano', 'leggete', 'legge'] },
    { t: 'c', l: 1, q: 'Io ___ otto ore. (dormire)', o: ['dormo', 'dormi', 'dorme', 'dormiamo'] },
    { t: 'c', l: 2, q: 'Tu ___ la finestra? (aprire)', o: ['apri', 'apre', 'apro', 'aprite'] },
    { t: 't', l: 2, q: 'Noi ___ tedesco. (parlare)', a: 'parliamo' },
    { t: 't', l: 2, q: 'Loro ___ molto. (dormire)', a: 'dormono' },
    { t: 't', l: 1, q: 'Tu ___ un caffè? (prendere)', a: 'prendi' },
    { t: 't', l: 2, q: 'Mia sorella ___ a Milano. (abitare)', a: 'abita' },
    { t: 't', l: 2, q: 'Io non ___. (capire)', a: 'capisco', e: 'capire bekommt -isc-: capisco.' },
    { t: 'o', l: 2, de: 'Wir wohnen in Berlin.', a: 'Abitiamo a Berlino', x: ['abitano'] },
    { t: 'o', l: 1, de: 'Ich nehme einen Kaffee.', a: 'Prendo un caffè', x: ['prende'] },
    { t: 'c', l: 3, q: 'Loro non ___ la domanda. (capire)', o: ['capiscono', 'capono', 'capiscano', 'capite'], e: 'capire mit -isc-: loro capiscono.' },
    { t: 't', l: 3, q: 'Voi ___ la porta? (aprire)', a: 'aprite', e: 'Bei -ire-Verben endet die voi-Form auf -ite.' },
    { t: 't', l: 3, q: 'Tu ___ sempre la pasta. (mangiare)', a: 'mangi', e: 'mangiare behält nur ein i: tu mangi.' },
  ],
},
{
  id: 'plural', level: 1, icon: '👥', title: 'Plural der Nomen', summary: 'libro → libri, casa → case',
  html: `
<table>
<tr><th>Singular</th><th>Plural</th><th>Beispiel</th></tr>
<tr><td>-o</td><td>-i</td><td><i>il libro</i> → <i>i libri</i></td></tr>
<tr><td>-a</td><td>-e</td><td><i>la casa</i> → <i>le case</i></td></tr>
<tr><td>-e</td><td>-i</td><td><i>il fiore</i> → <i>i fiori</i>, <i>la stazione</i> → <i>le stazioni</i></td></tr>
<tr><td>Akzent am Ende</td><td>unverändert</td><td><i>la città</i> → <i>le città</i>, <i>il caffè</i> → <i>i caffè</i></td></tr>
<tr><td>Fremdwörter</td><td>unverändert</td><td><i>il bar</i> → <i>i bar</i></td></tr>
</table>
<div class="tip">💡 Der Artikel ändert sich mit: il → i, lo/l' → gli, la/l' → le.</div>
<p>Bei <b>-ca / -ga</b> kommt ein h dazu, damit der harte Klang bleibt: <i>l'amica</i> → <i>le amiche</i>, <i>la banca</i> → <i>le banche</i>.
Achtung: <i>l'amico</i> → <i>gli amici</i> (ohne h).</p>
<p>Männliche Wörter auf <b>-a</b> bekommen im Plural <b>-i</b>: <i>il problema</i> → <i>i problemi</i>.</p>
<p>Ausnahmen zum Merken: <i>l'uomo</i> → <i>gli uomini</i>, <i>l'uovo</i> → <i>le uova</i>.</p>`,
  ex: [
    { t: 'c', l: 1, s: 'Wie lautet der Plural?', q: 'il libro', o: ['i libri', 'i libre', 'gli libri', 'le libra'] },
    { t: 'c', l: 1, s: 'Wie lautet der Plural?', q: 'la casa', o: ['le case', 'le casi', 'i case', 'la case'] },
    { t: 'c', l: 1, s: 'Wie lautet der Plural?', q: 'il fiore (Blume)', o: ['i fiori', 'i fiore', 'le fiori', 'gli fiore'], e: '-e wird zu -i.' },
    { t: 'c', l: 2, s: 'Wie lautet der Plural?', q: 'la città', o: ['le città', 'le citte', 'le citti', 'i città'], e: 'Wörter mit Akzent am Ende bleiben gleich.' },
    { t: 'c', l: 2, s: 'Wie lautet der Plural?', q: 'lo studente', o: ['gli studenti', 'i studenti', 'lo studenti', 'gli studente'] },
    { t: 'c', l: 2, s: 'Wie lautet der Plural?', q: "l'amica", o: ['le amiche', 'le amice', 'le amici', 'gli amiche'], e: '-ca → -che: das h erhält den harten k-Laut.' },
    { t: 'c', l: 2, s: 'Wie lautet der Plural?', q: 'il caffè', o: ['i caffè', 'i caffi', 'le caffè', 'i caffèi'], e: 'Wörter mit Akzent am Ende bleiben gleich.' },
    { t: 't', l: 1, q: 'una mela, due ___', a: 'mele' },
    { t: 't', l: 1, q: 'un treno, tre ___', a: 'treni' },
    { t: 't', l: 2, q: 'una stazione, quattro ___', a: 'stazioni', e: '-e wird zu -i – egal ob männlich oder weiblich.' },
    { t: 't', l: 2, q: 'un bar, due ___', a: 'bar', e: 'Fremdwörter bleiben unverändert.' },
    { t: 'o', l: 2, de: 'Die Mädchen sind sympathisch.', a: 'Le ragazze sono simpatiche', x: ['simpatici'] },
    { t: 't', l: 2, q: 'una banca, due ___', a: 'banche', e: '-ca → -che: le banche.' },
    { t: 'o', l: 1, de: 'Die Züge sind voll.', a: 'I treni sono pieni', x: ['piene'] },
    { t: 't', l: 3, q: 'un amico, due ___', a: 'amici', e: 'Achtung: amico → amici – hier ohne h.' },
    { t: 'c', l: 3, s: 'Wie lautet der Plural?', q: 'il problema', o: ['i problemi', 'le probleme', 'i problema', 'gli problemi'], e: 'problema ist männlich → Plural auf -i: i problemi.' },
    { t: 'c', l: 3, s: 'Wie lautet der Plural?', q: "l'uomo", o: ['gli uomini', 'gli uomi', 'i uomini', 'le uome'], e: 'Unregelmäßig: l\'uomo → gli uomini.' },
  ],
},
{
  id: 'fragen', level: 2, icon: '❓', title: 'Verneinung & Fragen', summary: 'non, mai, dove, quando, perché …',
  html: `
<p><b>Verneinung:</b> <i>non</i> steht direkt vor dem Verb: <i>Non parlo inglese.</i> (Ich spreche kein Englisch.)</p>
<p>Italienisch liebt die <b>doppelte Verneinung</b>:</p>
<table>
<tr><td><i>non … mai</i></td><td>nie</td><td><i>Non bevo mai vino.</i></td></tr>
<tr><td><i>non … niente</i></td><td>nichts</td><td><i>Non capisco niente.</i></td></tr>
<tr><td><i>non … nessuno</i></td><td>niemand</td><td><i>Non c'è nessuno.</i></td></tr>
</table>
<p><b>Fragen:</b> Die Satzstellung bleibt gleich – nur die Stimme geht nach oben: <i>Parli italiano?</i></p>
<table>
<tr><th>Fragewort</th><th>Bedeutung</th></tr>
<tr><td><i>chi</i></td><td>wer</td></tr>
<tr><td><i>che cosa</i> / <i>cosa</i></td><td>was</td></tr>
<tr><td><i>dove</i></td><td>wo</td></tr>
<tr><td><i>quando</i></td><td>wann</td></tr>
<tr><td><i>come</i></td><td>wie</td></tr>
<tr><td><i>perché</i></td><td>warum (und: weil)</td></tr>
<tr><td><i>quanto</i></td><td>wie viel</td></tr>
</table>`,
  ex: [
    { t: 'c', l: 1, s: 'Verneine den Satz', q: 'Parlo inglese.', o: ['Non parlo inglese.', 'Parlo non inglese.', 'No parlo inglese.', 'Parlo inglese non.'], e: 'non steht direkt vor dem Verb.' },
    { t: 'c', l: 1, s: 'Wie sagt man …', q: 'Ich verstehe nicht.', o: ['Non capisco.', 'No capisco.', 'Capisco non.', 'Non capisco no.'] },
    { t: 'c', l: 2, s: 'Wie sagt man …', q: 'Ich esse nie Fleisch.', o: ['Non mangio mai carne.', 'Mangio non mai carne.', 'Non mai mangio carne.', 'Mangio mai non carne.'], e: 'Doppelte Verneinung: non + Verb + mai.' },
    { t: 'c', l: 1, q: '___ abiti? – A Monaco.', o: ['Dove', 'Quando', 'Chi', 'Perché'] },
    { t: 'c', l: 1, q: '___ costa? – Dieci euro.', o: ['Quanto', 'Dove', 'Come', 'Chi'] },
    { t: 'c', l: 1, q: '___ è? – È Marco.', o: ['Chi', 'Che cosa', 'Dove', 'Quando'] },
    { t: 'c', l: 1, q: '___ stai? – Bene, grazie.', o: ['Come', 'Dove', 'Quanto', 'Chi'] },
    { t: 'c', l: 2, q: '___ parti? – Domani.', o: ['Quando', 'Dove', 'Come', 'Chi'] },
    { t: 'c', l: 2, q: "___ studi l'italiano? – Perché amo l'Italia.", o: ['Perché', 'Quando', 'Dove', 'Chi'], e: 'perché heißt „warum“ und „weil“.' },
    { t: 't', l: 1, q: 'Io ___ ho tempo. (nicht)', a: 'non' },
    { t: 't', l: 2, q: 'Non bevo ___ vino. (nie)', a: 'mai' },
    { t: 't', l: 2, q: "Non c'è ___. (niemand)", a: 'nessuno' },
    { t: 'o', l: 2, de: 'Wo wohnt deine Schwester?', a: 'Dove abita tua sorella', x: ['chi'] },
    { t: 'o', l: 2, de: 'Ich spreche nicht gut Italienisch.', a: ['Non parlo bene italiano', 'Non parlo italiano bene'], x: ['no'] },
    { t: 'c', l: 2, q: '___ fai stasera? – Vado al cinema.', o: ['Che cosa', 'Chi', 'Dove', 'Quanto'] },
    { t: 't', l: 2, q: 'Non capisco ___. (nichts)', a: ['niente', 'nulla'], e: 'non … niente = nichts (auch: non … nulla).' },
    { t: 'c', l: 3, s: 'Wie sagt man …', q: 'Ich sehe niemanden.', o: ['Non vedo nessuno.', 'Vedo nessuno.', 'Non vedo niente.', 'Non vedo mai.'], e: 'niemand = non … nessuno – das non darf nicht fehlen.' },
    { t: 'o', l: 3, de: 'Wann kommt dein Bruder an?', a: 'Quando arriva tuo fratello', x: ['come', 'il'], e: 'Bei Verwandten im Singular steht kein Artikel: tuo fratello.' },
  ],
},
{
  id: 'cisono', level: 1, icon: '📍', title: "c'è / ci sono", summary: 'es gibt – da ist, da sind',
  html: `
<p>Mit <b>c'è</b> und <b>ci sono</b> sagt man, dass etwas <b>vorhanden</b> ist – wie „es gibt“ oder „da ist/sind“.</p>
<table>
<tr><th></th><th>Form</th><th>Beispiel</th></tr>
<tr><td>Singular</td><td><b>c'è</b> (= ci è)</td><td><i>C'è un bar qui vicino.</i> – Hier in der Nähe gibt es eine Bar.</td></tr>
<tr><td>Plural</td><td><b>ci sono</b></td><td><i>Ci sono molti turisti.</i> – Es gibt viele Touristen.</td></tr>
</table>
<p><b>Frage:</b> nur die Stimme hebt sich: <i>C'è una farmacia qui vicino?</i> · <i>Ci sono camere libere?</i></p>
<p><b>Verneinung:</b> <i>non</i> davor: <i>Non c'è pane.</i> (Es gibt kein Brot.) · <i>Non c'è nessuno.</i> (Es ist niemand da.)</p>
<div class="tip">💡 Fragst du, <b>wo</b> etwas Bestimmtes ist, nimmst du <b>essere</b>: <i>Dov'è la stazione?</i> (Wo ist der Bahnhof?)
Fragst du, <b>ob</b> es so etwas gibt: <i>C'è una stazione qui?</i></div>
<p>Achtung: <i>la gente</i> (die Leute) ist grammatisch Singular: <i>C'è molta gente.</i></p>`,
  ex: [
    { t: 'c', l: 1, q: '___ un bar qui vicino?', o: ["C'è", 'Ci sono', 'Ci', 'Ce'], e: 'un bar ist Singular → c\'è.' },
    { t: 'c', l: 1, q: 'In centro ___ molti negozi.', o: ['ci sono', "c'è", 'è', 'ha'], e: 'molti negozi ist Plural → ci sono.' },
    { t: 'c', l: 1, q: 'Nel frigo ___ il latte.', o: ["c'è", 'ci sono', 'sono', 'ha'] },
    { t: 'c', l: 1, q: '___ due camere libere?', o: ['Ci sono', "C'è", 'Ci è', 'Ce sono'], e: 'due camere ist Plural → ci sono.' },
    { t: 'c', l: 2, q: 'Scusi, ___ una farmacia qui vicino?', o: ["c'è", 'ci sono', 'ci è', 'ce'] },
    { t: 'c', l: 2, q: 'Quanti studenti ___ in classe?', o: ['ci sono', "c'è", 'è', 'ha'] },
    { t: 'c', l: 2, s: 'Wie sagt man …', q: 'Hier ist niemand.', o: ["Qui non c'è nessuno.", 'Qui non ci sono nessuno.', "Qui c'è nessuno.", 'Qui non è nessuno.'], e: "Doppelte Verneinung: non c'è nessuno." },
    { t: 'c', l: 2, s: "c'è oder è?", q: 'Questo ___ il mio ufficio.', o: ['è', "c'è", 'ci sono', 'sono'], e: 'Hier wird nichts als vorhanden gemeldet, sondern etwas benannt → è.' },
    { t: 'c', l: 3, q: 'Oggi ___ molta gente in spiaggia.', o: ["c'è", 'ci sono', 'è', 'sono'], e: 'gente ist grammatisch Singular → c\'è molta gente.' },
    { t: 'c', l: 3, q: 'Scusi, ___ la stazione? – Sempre dritto.', o: ["dov'è", "dove c'è", 'dove sono', 'dove ci sono'], e: 'Wo ein bestimmtes Ding ist, fragt man mit essere: Dov\'è la stazione?' },
    { t: 't', l: 1, q: 'In Italia ___ tante città belle. (es gibt)', a: 'ci sono' },
    { t: 't', l: 1, q: '___ un problema. (es gibt)', a: ["C'è", "c'è", 'C’è', 'c’è'] },
    { t: 't', l: 2, q: 'Non ___ pane. (es gibt)', a: ["c'è", 'c’è'], e: "Non c'è pane. = Es gibt kein Brot." },
    { t: 't', l: 2, q: '___ posti liberi? (gibt es)', a: ['Ci sono', 'ci sono'] },
    { t: 'o', l: 1, de: 'Es gibt einen Park.', a: "C'è un parco", x: ['sono'] },
    { t: 'o', l: 2, de: 'Gibt es Probleme?', a: 'Ci sono problemi', x: ["c'è"] },
    { t: 'o', l: 3, de: 'Im Zimmer ist niemand.', a: ["Non c'è nessuno in camera", "In camera non c'è nessuno"], x: ['niente', 'ci'] },
  ],
},
{
  id: 'aggettivi', level: 1, icon: '🎨', title: 'Adjektive', summary: 'rosso, rossa, rossi, rosse – Angleichung und Stellung',
  html: `
<p>Adjektive richten sich in <b>Geschlecht</b> und <b>Zahl</b> nach dem Nomen.</p>
<table>
<tr><th>Typ</th><th>m Sg.</th><th>f Sg.</th><th>m Pl.</th><th>f Pl.</th></tr>
<tr><td>-o</td><td><i>rosso</i></td><td><i>rossa</i></td><td><i>rossi</i></td><td><i>rosse</i></td></tr>
<tr><td>-e</td><td><i>grande</i></td><td><i>grande</i></td><td><i>grandi</i></td><td><i>grandi</i></td></tr>
</table>
<p>Beispiele: <i>il vestito rosso</i>, <i>la macchina rossa</i>, <i>i libri rossi</i>, <i>le scarpe rosse</i> ·
<i>un ragazzo inglese</i>, <i>una ragazza inglese</i>, <i>le case grandi</i>.</p>
<div class="tip">💡 Adjektive auf <b>-e</b> haben nur zwei Formen: Singular <b>-e</b>, Plural <b>-i</b> – egal ob männlich oder weiblich.</div>
<p><b>Stellung:</b> Meist steht das Adjektiv <b>nach</b> dem Nomen: <i>una macchina rossa</i>, <i>un ragazzo italiano</i>.
Einige häufige Adjektive stehen oft davor: <i>bello</i>, <i>buono</i>, <i>grande</i>, <i>piccolo</i>, <i>bravo</i> – <i>una bella casa</i>, <i>un buon vino</i>.</p>
<p><b>Gemischte Gruppe</b> (männlich + weiblich) → männlicher Plural: <i>Marco e Giulia sono stanchi.</i></p>
<p>Bei <b>-co / -go</b> kommt im Plural oft ein h dazu: <i>bianco</i> → <i>bianchi</i>, <i>bianche</i>; <i>lungo</i> → <i>lunghi</i>, <i>lunghe</i>.
Ausnahme: <i>simpatico</i> → <i>simpatici</i> (aber <i>simpatiche</i>).</p>`,
  ex: [
    { t: 'c', l: 1, q: 'la macchina ___', o: ['rossa', 'rosso', 'rossi', 'rosse'], e: 'macchina ist weiblich Singular → rossa.' },
    { t: 'c', l: 1, q: 'i libri ___ (interessant)', o: ['interessanti', 'interessante', 'interessanta', 'interessanto'], e: 'Adjektiv auf -e, Plural → -i.' },
    { t: 'c', l: 1, q: 'le case ___ (klein)', o: ['piccole', 'piccoli', 'piccola', 'piccolo'] },
    { t: 'c', l: 1, q: 'un ragazzo ___ (italienisch)', o: ['italiano', 'italiana', 'italiani', 'italiane'] },
    { t: 'c', l: 1, s: 'Wie sagt man …', q: 'ein rotes Auto', o: ['una macchina rossa', 'una rossa macchina', 'un macchina rossa', 'una macchina rosso'], e: 'Farben stehen nach dem Nomen und werden angeglichen.' },
    { t: 'c', l: 2, q: 'una ragazza ___ (englisch)', o: ['inglese', 'inglesa', 'inglesi', 'ingleso'], e: 'Adjektive auf -e sind im Singular für m und f gleich.' },
    { t: 'c', l: 2, q: 'le donne ___ (französisch)', o: ['francesi', 'francese', 'francesa', 'franceso'], e: 'Adjektiv auf -e, Plural → -i (auch weiblich).' },
    { t: 'c', l: 2, q: 'Marco e Giulia sono ___. (müde)', o: ['stanchi', 'stanche', 'stanco', 'stanca'], e: 'Gemischte Gruppe → männlicher Plural; -co → -chi.' },
    { t: 'c', l: 3, q: 'gli amici ___ (sympathisch)', o: ['simpatici', 'simpatichi', 'simpatiche', 'simpatico'], e: 'Ausnahme: simpatico → simpatici (ohne h).' },
    { t: 'c', l: 3, q: 'Il vino e la birra sono ___. (frisch)', o: ['freschi', 'fresche', 'fresca', 'fresco'], e: 'Gemischt (m + f) → männlicher Plural: freschi.' },
    { t: 't', l: 1, q: 'La pizza è ___. (buono)', a: 'buona' },
    { t: 't', l: 1, q: 'I ragazzi sono ___. (alto)', a: 'alti' },
    { t: 't', l: 2, q: 'Le lezioni sono ___. (facile)', a: 'facili', e: 'Adjektiv auf -e: Plural -i, auch weiblich.' },
    { t: 't', l: 2, q: 'Le notti sono ___. (freddo)', a: 'fredde' },
    { t: 't', l: 3, q: 'Le strade sono ___. (lungo)', a: 'lunghe', e: '-ga → -ghe: das h erhält den harten g-Laut.' },
    { t: 'o', l: 1, de: 'Das Haus ist groß.', a: 'La casa è grande', x: ['granda'] },
    { t: 'o', l: 2, de: 'Ich habe einen weißen Kater.', a: 'Ho un gatto bianco', x: ['bianca'] },
    { t: 'o', l: 2, de: 'Die Schuhe sind neu.', a: 'Le scarpe sono nuove', x: ['nuovi'] },
  ],
},
{
  id: 'possessivi', level: 2, icon: '👪', title: 'Possessivbegleiter', summary: 'il mio, la mia, i miei … – mein, dein, sein',
  html: `
<p>Im Italienischen steht vor dem Possessivbegleiter normalerweise der <b>Artikel</b>: <i>il mio libro</i> (mein Buch).</p>
<table>
<tr><th></th><th>m Sg.</th><th>f Sg.</th><th>m Pl.</th><th>f Pl.</th></tr>
<tr><td>mein</td><td><i>il mio</i></td><td><i>la mia</i></td><td><i>i miei</i></td><td><i>le mie</i></td></tr>
<tr><td>dein</td><td><i>il tuo</i></td><td><i>la tua</i></td><td><i>i tuoi</i></td><td><i>le tue</i></td></tr>
<tr><td>sein / ihr / Ihr</td><td><i>il suo</i></td><td><i>la sua</i></td><td><i>i suoi</i></td><td><i>le sue</i></td></tr>
<tr><td>unser</td><td><i>il nostro</i></td><td><i>la nostra</i></td><td><i>i nostri</i></td><td><i>le nostre</i></td></tr>
<tr><td>euer</td><td><i>il vostro</i></td><td><i>la vostra</i></td><td><i>i vostri</i></td><td><i>le vostre</i></td></tr>
<tr><td>ihr (Pl.)</td><td><i>il loro</i></td><td><i>la loro</i></td><td><i>i loro</i></td><td><i>le loro</i></td></tr>
</table>
<div class="tip">💡 Die Form richtet sich nach dem <b>Besitz</b>, nicht nach dem Besitzer:
<i>Marco cerca la sua borsa.</i> (Marco sucht seine Tasche.) – <i>sua</i>, weil <i>borsa</i> weiblich ist.
Deshalb heißt <i>suo/sua</i> sowohl „sein“ als auch „ihr“.</div>
<p><b>Verwandte im Singular</b> stehen <b>ohne Artikel</b>: <i>mio padre</i>, <i>mia madre</i>, <i>tuo fratello</i>, <i>sua sorella</i>.
Aber mit Artikel: im Plural (<i>i miei fratelli</i>), bei <i>loro</i> (<i>il loro padre</i>) und bei Verkleinerungen (<i>la mia sorellina</i>).</p>
<p>Höflich: <i>Suo</i> (groß) = Ihr: <i>Signora, è la Sua borsa?</i></p>`,
  ex: [
    { t: 'c', l: 1, q: '___ libro (mein)', o: ['il mio', 'la mia', 'i miei', 'le mie'] },
    { t: 'c', l: 1, q: '___ casa (mein)', o: ['la mia', 'il mio', 'i miei', 'le mie'] },
    { t: 'c', l: 2, q: '___ amici (meine)', o: ['i miei', 'i mii', 'le mie', 'il mio'], e: 'Unregelmäßig: mio → miei im männlichen Plural.' },
    { t: 'c', l: 2, q: '___ madre è italiana. (meine)', o: ['Mia', 'La mia', 'Mio', 'Il mio'], e: 'Verwandte im Singular stehen ohne Artikel.' },
    { t: 'c', l: 2, q: '___ fratelli abitano a Roma. (meine)', o: ['I miei', 'Miei', 'Mie', 'Le mie'], e: 'Verwandte im Plural stehen mit Artikel.' },
    { t: 'c', l: 2, q: 'Anna e ___ marito (ihr)', o: ['suo', 'sua', 'il suo', 'loro'], e: 'marito ist männlich → suo; Verwandter im Singular → kein Artikel.' },
    { t: 'c', l: 2, q: 'Marco cerca ___ chiavi. (seine)', o: ['le sue', 'i suoi', 'le loro', 'sue'], e: 'Die Form richtet sich nach chiavi (weiblich Plural), nicht nach Marco.' },
    { t: 'c', l: 3, q: 'Paolo e Lucia vendono ___ macchina. (ihre)', o: ['la loro', 'la sua', 'loro', 'la lora'], e: 'Mehrere Besitzer → loro; loro ist unveränderlich und steht immer mit Artikel.' },
    { t: 'c', l: 3, q: 'Signora, è ___ borsa? (Ihre, höflich)', o: ['la Sua', 'la tua', 'Sua', 'il Suo'], e: 'Höflichkeitsform: la Sua (borsa ist weiblich).' },
    { t: 'c', l: 3, q: '___ padre è medico. (ihr – von zwei Personen)', o: ['Il loro', 'Loro', 'Suo', 'I loro'], e: 'loro steht immer mit Artikel – auch bei Verwandten.' },
    { t: 't', l: 1, q: "Dov'è ___ telefono? (mein)", a: 'il mio' },
    { t: 't', l: 2, q: '___ sorella si chiama Laura. (meine)', a: ['Mia', 'mia'], e: 'Verwandte im Singular: kein Artikel.' },
    { t: 't', l: 2, q: 'Come si chiama ___ cane? (dein)', a: 'il tuo' },
    { t: 't', l: 2, q: 'Questi sono ___ figli. (unsere)', a: 'i nostri' },
    { t: 't', l: 3, q: 'Dove sono ___ valigie? (eure)', a: 'le vostre' },
    { t: 'o', l: 2, de: 'Mein Vater arbeitet in Mailand.', a: 'Mio padre lavora a Milano', x: ['il'] },
    { t: 'o', l: 2, de: 'Unsere Wohnung ist klein.', a: 'Il nostro appartamento è piccolo', x: ['la', 'piccola'] },
    { t: 'o', l: 3, de: 'Meine Schwestern sind in Italien.', a: 'Le mie sorelle sono in Italia', x: ['mia'] },
  ],
},
{
  id: 'preposizioni', level: 2, icon: '🧭', title: 'Präpositionen', summary: 'a, in, di, da, su, con, per – und al, del, nel …',
  html: `
<table>
<tr><th>Präp.</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>a</b></td><td>in/nach (Städte), um (Uhrzeit), zu</td><td><i>Abito a Roma.</i> · <i>Vado a casa.</i></td></tr>
<tr><td><b>in</b></td><td>in/nach (Länder, Regionen), mit (Verkehrsmittel)</td><td><i>Vivo in Germania.</i> · <i>Vado in treno.</i></td></tr>
<tr><td><b>di</b></td><td>von (Besitz), aus (Herkunft mit essere)</td><td><i>Sono di Monaco.</i> · <i>il libro di Marco</i></td></tr>
<tr><td><b>da</b></td><td>von … her, bei/zu (Personen), seit</td><td><i>Vado dal medico.</i> · <i>Studio da due anni.</i></td></tr>
<tr><td><b>su</b></td><td>auf, über</td><td><i>Il libro è sul tavolo.</i></td></tr>
<tr><td><b>con</b></td><td>mit</td><td><i>Esco con gli amici.</i></td></tr>
<tr><td><b>per</b></td><td>für, durch</td><td><i>Questo è per te.</i></td></tr>
</table>
<p>Die Präpositionen <b>a, di, da, in, su</b> verschmelzen mit dem bestimmten Artikel:</p>
<table>
<tr><th></th><th>il</th><th>lo</th><th>l'</th><th>la</th><th>i</th><th>gli</th><th>le</th></tr>
<tr><td><b>a</b></td><td>al</td><td>allo</td><td>all'</td><td>alla</td><td>ai</td><td>agli</td><td>alle</td></tr>
<tr><td><b>di</b></td><td>del</td><td>dello</td><td>dell'</td><td>della</td><td>dei</td><td>degli</td><td>delle</td></tr>
<tr><td><b>da</b></td><td>dal</td><td>dallo</td><td>dall'</td><td>dalla</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
<tr><td><b>in</b></td><td>nel</td><td>nello</td><td>nell'</td><td>nella</td><td>nei</td><td>negli</td><td>nelle</td></tr>
<tr><td><b>su</b></td><td>sul</td><td>sullo</td><td>sull'</td><td>sulla</td><td>sui</td><td>sugli</td><td>sulle</td></tr>
</table>
<div class="tip">💡 <b>con</b> und <b>per</b> verschmelzen (fast) nie: <i>con il treno</i>, <i>per la mamma</i>.
Uhrzeit: <i>alle otto</i> (um acht), aber <i>all'una</i> und <i>a mezzogiorno</i>.</div>
<p>Typische Wendungen ohne Artikel: <i>in ufficio</i>, <i>in banca</i>, <i>in macchina</i>, <i>a casa</i>, <i>a scuola</i>.</p>`,
  ex: [
    { t: 'c', l: 1, q: 'Abito ___ Roma.', o: ['a', 'in', 'di', 'su'], e: 'Bei Städten steht a.' },
    { t: 'c', l: 1, q: 'Vivo ___ Germania.', o: ['in', 'a', 'di', 'su'], e: 'Bei Ländern steht in.' },
    { t: 'c', l: 1, q: 'Vado a Milano ___ treno.', o: ['in', 'a', 'di', 'su'], e: 'Verkehrsmittel: in treno, in macchina, in aereo.' },
    { t: 'c', l: 2, q: 'Il libro è ___ tavolo.', o: ['sul', 'sullo', 'sulla', 'nella'], e: 'su + il = sul.' },
    { t: 'c', l: 2, q: 'Oggi vado ___ medico.', o: ['dal', 'dallo', 'del', 'sul'], e: 'Zu einer Person (Arzt, Friseur …) geht man mit da: da + il = dal.' },
    { t: 'c', l: 2, q: 'Le chiavi sono ___ borsa.', o: ['nella', 'nel', 'nello', 'in la'], e: 'in + la = nella.' },
    { t: 'c', l: 2, q: 'Il treno parte ___ otto.', o: ['alle', 'a', 'agli', 'nelle'], e: 'Uhrzeit: a + le (ore) = alle otto.' },
    { t: 'c', l: 2, q: 'Sono ___ Monaco. (aus)', o: ['di', 'da', 'in', 'su'], e: 'Herkunft mit essere: sono di …' },
    { t: 'c', l: 2, q: 'Questo regalo è ___ te. (für)', o: ['per', 'con', 'di', 'su'] },
    { t: 'c', l: 3, q: 'È la macchina ___ mio amico.', o: ['del', 'di il', 'dal', 'dello'], e: 'Besitz: di + il = del.' },
    { t: 'c', l: 3, q: 'Studio italiano ___ due anni. (seit)', o: ['da', 'per', 'di', 'a'], e: 'seit = da + Präsens: Studio da due anni.' },
    { t: 't', l: 2, q: 'Vado ___ stazione. (zum)', a: 'alla', e: 'a + la = alla.' },
    { t: 't', l: 2, q: 'Il gatto dorme ___ letto. (auf dem)', a: 'sul' },
    { t: 't', l: 2, q: 'Il latte è ___ frigo. (im)', a: 'nel' },
    { t: 't', l: 3, q: 'Il libro ___ studenti è qui. (der)', a: 'degli', e: 'di + gli = degli.' },
    { t: 'o', l: 1, de: 'Ich fahre mit dem Auto.', a: 'Vado in macchina', x: ['a'] },
    { t: 'o', l: 2, de: 'Wir gehen ans Meer.', a: 'Andiamo al mare', x: ['nel'] },
    { t: 'o', l: 2, de: 'Das Handy ist auf dem Tisch.', a: 'Il telefono è sul tavolo', x: ['nel'] },
  ],
},
{
  id: 'irregolari', level: 2, icon: '🌀', title: 'Unregelmäßige Verben', summary: 'andare, fare, venire, stare, dare, bere, uscire, dire',
  html: `
<p>Die wichtigsten Alltagsverben sind unregelmäßig – sie lohnen sich besonders!</p>
<table>
<tr><th></th><th>andare<br>gehen</th><th>fare<br>machen</th><th>venire<br>kommen</th><th>stare<br>sein/bleiben</th></tr>
<tr><td>io</td><td><i>vado</i></td><td><i>faccio</i></td><td><i>vengo</i></td><td><i>sto</i></td></tr>
<tr><td>tu</td><td><i>vai</i></td><td><i>fai</i></td><td><i>vieni</i></td><td><i>stai</i></td></tr>
<tr><td>lui/lei</td><td><i>va</i></td><td><i>fa</i></td><td><i>viene</i></td><td><i>sta</i></td></tr>
<tr><td>noi</td><td><i>andiamo</i></td><td><i>facciamo</i></td><td><i>veniamo</i></td><td><i>stiamo</i></td></tr>
<tr><td>voi</td><td><i>andate</i></td><td><i>fate</i></td><td><i>venite</i></td><td><i>state</i></td></tr>
<tr><td>loro</td><td><i>vanno</i></td><td><i>fanno</i></td><td><i>vengono</i></td><td><i>stanno</i></td></tr>
</table>
<table>
<tr><th></th><th>dare<br>geben</th><th>bere<br>trinken</th><th>uscire<br>ausgehen</th><th>dire<br>sagen</th></tr>
<tr><td>io</td><td><i>do</i></td><td><i>bevo</i></td><td><i>esco</i></td><td><i>dico</i></td></tr>
<tr><td>tu</td><td><i>dai</i></td><td><i>bevi</i></td><td><i>esci</i></td><td><i>dici</i></td></tr>
<tr><td>lui/lei</td><td><i>dà</i></td><td><i>beve</i></td><td><i>esce</i></td><td><i>dice</i></td></tr>
<tr><td>noi</td><td><i>diamo</i></td><td><i>beviamo</i></td><td><i>usciamo</i></td><td><i>diciamo</i></td></tr>
<tr><td>voi</td><td><i>date</i></td><td><i>bevete</i></td><td><i>uscite</i></td><td><i>dite</i></td></tr>
<tr><td>loro</td><td><i>danno</i></td><td><i>bevono</i></td><td><i>escono</i></td><td><i>dicono</i></td></tr>
</table>
<div class="tip">💡 <i>dà</i> (er gibt) hat einen Akzent – zur Unterscheidung von <i>da</i> (von).
<b>stare</b> braucht man für das Befinden: <i>Come stai?</i> – <i>Sto bene.</i>
<b>fare</b> fürs Wetter: <i>Fa freddo.</i> (Es ist kalt.)</div>`,
  ex: [
    { t: 'c', l: 1, q: 'Io ___ a Roma. (andare)', o: ['vado', 'ando', 'va', 'vai'] },
    { t: 'c', l: 2, q: 'Noi ___ colazione al bar. (fare)', o: ['facciamo', 'fariamo', 'fate', 'fanno'] },
    { t: 'c', l: 1, q: 'Come ___? – Bene, grazie. (stare, tu)', o: ['stai', 'stari', 'sta', 'stiamo'] },
    { t: 'c', l: 2, q: 'Loro ___ da Milano. (venire)', o: ['vengono', 'venono', 'vengano', 'venite'] },
    { t: 'c', l: 2, q: 'Tu ___ acqua o vino? (bere)', o: ['bevi', 'beri', 'bevo', 'beve'], e: 'bere geht vom Stamm bev- aus: bevo, bevi, beve …' },
    { t: 'c', l: 2, q: 'Stasera ___ con gli amici. (uscire, io)', o: ['esco', 'usco', 'esce', 'uscio'], e: 'uscire wechselt zu es- in io, tu, lui, loro: esco.' },
    { t: 'c', l: 2, q: 'Voi ___ al cinema? (andare)', o: ['andate', 'vadete', 'vanno', 'andiamo'] },
    { t: 'c', l: 3, q: 'Che cosa ___ voi? (dire)', o: ['dite', 'dicete', 'dicono', 'diciate'], e: 'dire: voi dite (Ausnahme, nicht *dicete).' },
    { t: 'c', l: 3, q: 'Mario mi ___ il suo numero. (dare)', o: ['dà', 'da', 'dai', 'danno'], e: 'er gibt = dà mit Akzent; da ohne Akzent ist die Präposition.' },
    { t: 't', l: 1, q: 'Che cosa ___ oggi? (fare, tu)', a: 'fai' },
    { t: 't', l: 2, q: 'Noi ___ in vacanza in Sicilia. (andare)', a: 'andiamo', e: 'Nur noi und voi sind bei andare regelmäßig: andiamo, andate.' },
    { t: 't', l: 2, q: 'Loro ___ molto caffè. (bere)', a: 'bevono' },
    { t: 't', l: 2, q: 'Io ___ con te! (venire)', a: 'vengo' },
    { t: 't', l: 3, q: 'I ragazzi ___ alle dieci. (uscire)', a: 'escono' },
    { t: 't', l: 3, q: 'Tu ___ sempre la verità. (dire)', a: 'dici' },
    { t: 'o', l: 1, de: 'Wie geht es dir?', a: 'Come stai', x: ['sei'] },
    { t: 'o', l: 2, de: 'Heute ist es kalt.', a: ['Oggi fa freddo', 'Fa freddo oggi'], x: ['è'], e: 'Wetter mit fare: fa freddo, fa caldo.' },
    { t: 'o', l: 2, de: 'Wir gehen nach Hause.', a: 'Andiamo a casa', x: ['vanno'] },
  ],
},
{
  id: 'modali', level: 2, icon: '🔑', title: 'Modalverben', summary: 'volere, potere, dovere, sapere + Infinitiv',
  html: `
<p>Modalverben stehen mit einem <b>Infinitiv</b> – direkt dahinter, ohne Präposition: <i>Voglio mangiare.</i> (Ich will essen.)</p>
<table>
<tr><th></th><th>volere<br>wollen</th><th>potere<br>können/dürfen</th><th>dovere<br>müssen</th><th>sapere<br>wissen/können</th></tr>
<tr><td>io</td><td><i>voglio</i></td><td><i>posso</i></td><td><i>devo</i></td><td><i>so</i></td></tr>
<tr><td>tu</td><td><i>vuoi</i></td><td><i>puoi</i></td><td><i>devi</i></td><td><i>sai</i></td></tr>
<tr><td>lui/lei</td><td><i>vuole</i></td><td><i>può</i></td><td><i>deve</i></td><td><i>sa</i></td></tr>
<tr><td>noi</td><td><i>vogliamo</i></td><td><i>possiamo</i></td><td><i>dobbiamo</i></td><td><i>sappiamo</i></td></tr>
<tr><td>voi</td><td><i>volete</i></td><td><i>potete</i></td><td><i>dovete</i></td><td><i>sapete</i></td></tr>
<tr><td>loro</td><td><i>vogliono</i></td><td><i>possono</i></td><td><i>devono</i></td><td><i>sanno</i></td></tr>
</table>
<div class="tip">💡 <b>sapere</b> = etwas <b>gelernt</b> haben: <i>So nuotare.</i> (Ich kann schwimmen.)
<b>potere</b> = Möglichkeit oder Erlaubnis: <i>Oggi non posso nuotare.</i> (Heute kann ich nicht schwimmen.) · <i>Posso entrare?</i> (Darf ich reinkommen?)</div>
<p>Höflich bestellen mit <b>vorrei</b> (ich hätte gern): <i>Vorrei un caffè, per favore.</i></p>
<p>Verneinung: <i>non</i> vor das Modalverb: <i>Non posso venire.</i></p>`,
  ex: [
    { t: 'c', l: 1, q: 'Io ___ un gelato. (wollen)', o: ['voglio', 'volo', 'vuole', 'vuoi'] },
    { t: 'c', l: 1, s: 'Höflich bestellen', q: 'Ich hätte gern einen Kaffee.', o: ['Vorrei un caffè.', 'Vorrei a un caffè.', 'Vorrei di un caffè.', 'Volo un caffè.'] },
    { t: 'c', l: 2, q: 'Tu ___ venire stasera? (können)', o: ['puoi', 'poi', 'può', 'posso'] },
    { t: 'c', l: 2, q: 'Noi ___ lavorare domani. (müssen)', o: ['dobbiamo', 'doviamo', 'devono', 'dovete'] },
    { t: 'c', l: 2, q: 'Scusi, ___ aprire la finestra? (dürfen, ich)', o: ['posso', 'so', 'puoi', 'può'], e: 'Erlaubnis → potere: posso.' },
    { t: 'c', l: 2, q: 'Loro ___ partire subito. (müssen)', o: ['devono', 'dovono', 'dobbiamo', 'deve'] },
    { t: 'c', l: 2, q: 'Voi ___ dove abita Marco? (wissen)', o: ['sapete', 'sappiate', 'sanno', 'sapiamo'] },
    { t: 'c', l: 3, q: 'Giulia ___ parlare tre lingue. (können – gelernt)', o: ['sa', 'sai', 'sanno', 'sapa'], e: 'Eine gelernte Fähigkeit → sapere: lei sa.' },
    { t: 'c', l: 3, s: 'Wie sagt man …', q: 'Ich kann nicht schwimmen. (nie gelernt)', o: ['Non so nuotare.', 'Non so di nuotare.', 'Non posso a nuotare.', 'Non devo nuotare.'], e: 'Gelernte Fähigkeit → sapere + Infinitiv, ohne Präposition.' },
    { t: 't', l: 1, q: 'Io ___ andare. (müssen)', a: 'devo' },
    { t: 't', l: 2, q: 'Noi ___ visitare Roma. (wollen)', a: 'vogliamo' },
    { t: 't', l: 2, q: '___ pagare con la carta? (können, ich)', a: ['Posso', 'posso'] },
    { t: 't', l: 2, q: 'Non ___ che ore sono. (wissen, io)', a: 'so' },
    { t: 't', l: 3, q: 'I bambini ___ giocare fuori. (wollen)', a: 'vogliono' },
    { t: 't', l: 3, q: 'Lui ___ restare a casa. (müssen)', a: 'deve' },
    { t: 'o', l: 1, de: 'Ich will nach Italien fahren.', a: 'Voglio andare in Italia', x: ['a'] },
    { t: 'o', l: 2, de: 'Kannst du morgen kommen?', a: ['Puoi venire domani', 'Domani puoi venire'], x: ['sai'] },
    { t: 'o', l: 2, de: 'Wir müssen jetzt gehen.', a: ['Dobbiamo andare adesso', 'Adesso dobbiamo andare'], x: ['devono'] },
  ],
},
{
  id: 'orario', level: 1, icon: '🕒', title: 'Uhrzeit & Datum', summary: 'Che ore sono? – Sono le tre e mezza',
  html: `
<p><b>Wie spät ist es?</b> <i>Che ore sono?</i> oder <i>Che ora è?</i></p>
<table>
<tr><td>3:00</td><td><i>Sono le tre.</i></td></tr>
<tr><td>1:00</td><td><i>È l'una.</i></td></tr>
<tr><td>12:00 / 0:00</td><td><i>È mezzogiorno.</i> / <i>È mezzanotte.</i></td></tr>
<tr><td>3:15</td><td><i>Sono le tre e un quarto.</i></td></tr>
<tr><td>3:30</td><td><i>Sono le tre e mezza.</i> (auch: <i>e mezzo</i>)</td></tr>
<tr><td>3:45</td><td><i>Sono le quattro meno un quarto.</i></td></tr>
<tr><td>3:50</td><td><i>Sono le quattro meno dieci.</i></td></tr>
</table>
<div class="tip">💡 Im Plural <b>sono le …</b> – nur bei eins, Mittag und Mitternacht im Singular: <b>è</b>.
Achtung: „halb vier“ heißt <i>le tre e mezza</i> – also drei Uhr <b>plus</b> eine halbe Stunde!</div>
<p><b>Um wie viel Uhr?</b> <i>A che ora?</i> – <i>Alle otto.</i> · <i>All'una.</i> · <i>A mezzogiorno.</i></p>
<p><b>Datum:</b> Artikel + Grundzahl: <i>il 5 maggio</i>, <i>il dieci giugno</i> – nur der Erste mit Ordnungszahl: <i>il primo maggio</i>.
Jahr: <i>nel 1985</i>. Monate und Wochentage schreibt man klein: <i>gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre</i>.</p>`,
  ex: [
    { t: 'c', l: 1, s: '3:00', q: '___ le tre.', o: ['Sono', 'È', 'Ha', 'Ci sono'], e: 'Uhrzeiten stehen im Plural: sono le …' },
    { t: 'c', l: 1, s: '1:00', q: "___ l'una.", o: ['È', 'Sono', 'Hanno', 'Ci sono'], e: "Ein Uhr ist Singular: è l'una." },
    { t: 'c', l: 1, s: '14:30', q: 'Sono le due e ___.', o: ['mezza', 'quarto', 'meno', 'metà'] },
    { t: 'c', l: 1, s: 'Wie sagt man …', q: 'Es ist Mittag.', o: ['È mezzogiorno.', 'Sono mezzogiorno.', 'È la mezzogiorno.', 'Sono le mezzogiorno.'] },
    { t: 'c', l: 1, s: 'Datum', q: 'Oggi è ___ 5 maggio.', o: ['il', 'lo', 'la', 'le'], e: 'Datum: il + Zahl + Monat.' },
    { t: 'c', l: 2, s: '7:45', q: 'Sono le otto meno ___.', o: ['un quarto', 'mezza', 'un mezzo', 'tre quarti'], e: 'Acht minus eine Viertelstunde = 7:45.' },
    { t: 'c', l: 2, q: 'Il film comincia ___ nove.', o: ['alle', 'a', 'le', 'nelle'], e: 'um … Uhr = alle …' },
    { t: 'c', l: 2, s: 'Wie sagt man …', q: 'der 1. Mai', o: ['il primo maggio', 'il uno maggio', "l'uno maggio", 'la prima maggio'], e: 'Nur der Monatserste bekommt die Ordnungszahl: il primo.' },
    { t: 'c', l: 3, q: 'A che ora parti? – ___ mezzogiorno.', o: ['A', 'Alle', 'Al', 'Sono'], e: 'mezzogiorno steht ohne Artikel → a mezzogiorno.' },
    { t: 'c', l: 3, q: 'Mia figlia è nata ___ 2010.', o: ['nel', 'in', 'al', 'il'], e: 'Jahreszahl: in + il = nel 2010.' },
    { t: 't', l: 1, q: 'Sono ___ quattro. (Es ist vier Uhr.)', a: 'le' },
    { t: 't', l: 1, q: 'Che ___ sono? (Wie spät ist es?)', a: 'ore' },
    { t: 't', l: 2, q: 'Sono le sei e ___. (6:15)', a: 'un quarto' },
    { t: 't', l: 2, q: 'Il negozio apre ___ nove. (um)', a: 'alle' },
    { t: 't', l: 2, q: 'Il mio compleanno è il dieci ___. (Juni)', a: 'giugno', e: 'Monate schreibt man klein.' },
    { t: 'o', l: 1, de: 'Es ist halb neun.', a: ['Sono le otto e mezza', 'Sono le otto e mezzo'], x: ['nove', 'è'], e: 'halb neun = acht Uhr und eine halbe Stunde.' },
    { t: 'o', l: 2, de: 'Heute ist der 3. März.', a: 'Oggi è il tre marzo', x: ['la'] },
    { t: 'o', l: 2, de: 'Um wie viel Uhr fährt der Zug ab?', a: 'A che ora parte il treno', x: ['quando'] },
  ],
},
);
