/*
 * Grammatik-Lektionen – Niveau 3
 * passato prossimo, Reflexivverben, imperfetto, futuro, Vergleich, stare + gerundio
 */
GRAMMAR.push(
{
  id: 'passato-avere', level: 3, icon: '⏪', title: 'Passato prossimo mit avere', summary: 'ho mangiato, ho fatto, ho visto – die Vergangenheit',
  html: `
<p>Das <b>passato prossimo</b> ist die wichtigste Vergangenheitsform im gesprochenen Italienisch – es entspricht dem deutschen Perfekt.
Es besteht aus <b>avere</b> (oder essere) im Präsens + <b>Partizip</b>: <i>Ho mangiato una pizza.</i> (Ich habe eine Pizza gegessen.)</p>
<table>
<tr><th>Infinitiv</th><th>Partizip</th><th>Beispiel</th></tr>
<tr><td>-are</td><td>-<b>ato</b></td><td><i>parlare</i> → <i>ho parlato</i></td></tr>
<tr><td>-ere</td><td>-<b>uto</b></td><td><i>vendere</i> → <i>ho venduto</i></td></tr>
<tr><td>-ire</td><td>-<b>ito</b></td><td><i>dormire</i> → <i>ho dormito</i></td></tr>
</table>
<p>Die meisten Verben auf <b>-ere</b> haben ein <b>unregelmäßiges</b> Partizip. Die wichtigsten:</p>
<table>
<tr><th>Infinitiv</th><th>Partizip</th><th>Infinitiv</th><th>Partizip</th></tr>
<tr><td><i>fare</i></td><td><i>fatto</i></td><td><i>leggere</i></td><td><i>letto</i></td></tr>
<tr><td><i>dire</i></td><td><i>detto</i></td><td><i>scrivere</i></td><td><i>scritto</i></td></tr>
<tr><td><i>vedere</i></td><td><i>visto</i></td><td><i>aprire</i></td><td><i>aperto</i></td></tr>
<tr><td><i>prendere</i></td><td><i>preso</i></td><td><i>chiudere</i></td><td><i>chiuso</i></td></tr>
<tr><td><i>mettere</i></td><td><i>messo</i></td><td><i>bere</i></td><td><i>bevuto</i></td></tr>
<tr><td><i>spendere</i></td><td><i>speso</i></td><td><i>rispondere</i></td><td><i>risposto</i></td></tr>
</table>
<div class="tip">💡 Mit <b>avere</b> bleibt das Partizip normalerweise <b>unverändert</b> auf -o: <i>Maria ha mangiato.</i> – <i>Le ragazze hanno mangiato.</i></div>
<p>Typische Zeitangaben: <i>ieri</i> (gestern), <i>ieri sera</i> (gestern Abend), <i>la settimana scorsa</i> (letzte Woche), <i>due giorni fa</i> (vor zwei Tagen).</p>`,
  ex: [
    { t: 'c', l: 2, q: 'Ieri ___ una pizza. (io, mangiare)', o: ['ho mangiato', 'sono mangiato', 'ho mangiata', 'mangiato'], e: 'avere + Partizip: ho mangiato. Mit avere bleibt das Partizip auf -o.' },
    { t: 'c', l: 2, q: 'Tu ___ con Maria? (parlare)', o: ['hai parlato', 'hai parlata', 'sei parlato', 'ha parlato'] },
    { t: 'c', l: 2, q: 'Ieri ho ___ dieci ore. (dormire)', o: ['dormito', 'dormuto', 'dormato', 'dormita'], e: '-ire → -ito.' },
    { t: 'c', q: 'Noi ___ la partita in TV. (vedere)', o: ['abbiamo visto', 'abbiamo vedito', 'siamo visti', 'avete visto'], e: 'vedere hat das unregelmäßige Partizip visto.' },
    { t: 'c', q: 'Che cosa ___ ieri sera? (voi, fare)', o: ['avete fatto', 'avete fato', 'siete fatti', 'avete faciuto'], e: 'fare → fatto.' },
    { t: 'c', q: 'Marco ___ una lettera. (scrivere)', o: ['ha scritto', 'ha scrivuto', 'ha scritta', 'è scritto'], e: 'scrivere → scritto.' },
    { t: 'c', q: 'Hai ___ il giornale di oggi? (leggere)', o: ['letto', 'leggiuto', 'leggito', 'lesso'], e: 'leggere → letto.' },
    { t: 'c', q: 'Loro ___ il treno delle otto. (prendere)', o: ['hanno preso', 'hanno prenduto', 'sono presi', 'hanno prendito'], e: 'prendere → preso.' },
    { t: 'c', l: 4, q: 'Chi ___ la finestra? (aprire)', o: ['ha aperto', 'ha aprito', 'è aperto', 'hanno aprito'], e: 'aprire ist unregelmäßig: aperto.' },
    { t: 'c', l: 4, s: 'Wie sagt man …', q: 'Ich habe ihm die Wahrheit gesagt.', o: ['Gli ho detto la verità.', 'Gli ho diciuto la verità.', 'Gli sono detto la verità.', 'Gli ho detta la verità.'], e: 'dire → detto, mit avere.' },
    { t: 't', l: 2, q: 'Io ___ la cena. (preparare)', a: 'ho preparato' },
    { t: 't', l: 2, q: 'Scusi, non ___. (io, capire)', a: 'ho capito', e: 'capire → capito (das -isc- gibt es im Partizip nicht).' },
    { t: 't', q: 'Ieri sera ___ il libro. (io, finire)', a: 'ho finito' },
    { t: 't', q: 'I miei amici ___ il pane. (comprare)', a: 'hanno comprato' },
    { t: 't', l: 4, q: 'Voi ___ la porta? (chiudere)', a: 'avete chiuso', e: 'chiudere → chiuso.' },
    { t: 'o', de: 'Gestern habe ich einen Film gesehen.', a: ['Ieri ho visto un film', 'Ho visto un film ieri'], x: ['sono', 'vedito'] },
    { t: 'o', de: 'Wir haben eine Pizza gegessen.', a: 'Abbiamo mangiato una pizza', x: ['siamo'] },
    { t: 'o', l: 4, de: 'Was hast du gemacht?', a: ['Che cosa hai fatto', 'Cosa hai fatto', 'Che hai fatto'], x: ['sei', 'fatta'] },
  ],
},
{
  id: 'passato-essere', level: 3, icon: '🚶', title: 'Passato prossimo mit essere', summary: 'sono andato, è arrivata – Bewegung und Veränderung',
  html: `
<p>Einige Verben bilden das passato prossimo mit <b>essere</b>. Dann passt sich das Partizip wie ein Adjektiv an das Subjekt an:</p>
<table>
<tr><th></th><th>andare</th></tr>
<tr><td>io</td><td><i>sono andato</i> / <i>sono andata</i></td></tr>
<tr><td>tu</td><td><i>sei andato</i> / <i>sei andata</i></td></tr>
<tr><td>lui / lei</td><td><i>è andato</i> / <i>è andata</i></td></tr>
<tr><td>noi</td><td><i>siamo andati</i> / <i>siamo andate</i></td></tr>
<tr><td>voi</td><td><i>siete andati</i> / <i>siete andate</i></td></tr>
<tr><td>loro</td><td><i>sono andati</i> / <i>sono andate</i></td></tr>
</table>
<div class="tip">💡 Endungen wie bei Adjektiven: <b>-o</b> (m Sg), <b>-a</b> (f Sg), <b>-i</b> (m Pl oder gemischt), <b>-e</b> (f Pl).
Eine gemischte Gruppe ist immer männlich: <i>Marco e Anna sono partiti.</i></div>
<p>Mit <b>essere</b> stehen vor allem:</p>
<table>
<tr><td>Bewegung zu einem Ziel / von einem Ort</td><td><i>andare</i>, <i>venire</i> (<i>venuto</i>), <i>arrivare</i>, <i>partire</i>, <i>uscire</i>, <i>entrare</i>, <i>tornare</i></td></tr>
<tr><td>Bleiben</td><td><i>stare</i> (<i>stato</i>), <i>restare</i>, <i>rimanere</i> (<i>rimasto</i>)</td></tr>
<tr><td>Zustandsveränderung</td><td><i>nascere</i> (<i>nato</i>), <i>morire</i> (<i>morto</i>), <i>diventare</i>, <i>crescere</i> (<i>cresciuto</i>)</td></tr>
<tr><td>sowie</td><td><i>essere</i> (<i>stato</i>), <i>succedere</i> (<i>successo</i>), <i>piacere</i> (<i>piaciuto</i>)</td></tr>
</table>
<p>Meist hilft das Deutsche: „ich <b>bin</b> gegangen“ → <i>sono andato</i>. Aber Achtung: <i>camminare</i>, <i>viaggiare</i>, <i>ballare</i> haben kein Ziel und gehen mit <b>avere</b>: <i>Ho camminato molto.</i></p>`,
  ex: [
    { t: 'c', l: 2, q: 'Marco ___ a Roma. (andare)', o: ['è andato', 'ha andato', 'è andata', 'sono andato'], e: 'andare → essere; Marco ist männlich → andato.' },
    { t: 'c', l: 2, q: 'Anna ___ alle otto. (arrivare)', o: ['è arrivata', 'è arrivato', 'ha arrivato', 'ha arrivata'], e: 'Anna ist weiblich → arrivata.' },
    { t: 'c', q: 'Ieri sera noi ___. (uscire)', o: ['siamo usciti', 'abbiamo uscito', 'siamo uscito', 'siamo uscita'], e: 'noi → Plural: usciti (oder uscite, wenn nur Frauen).' },
    { t: 'c', q: 'Le ragazze ___ in treno. (venire)', o: ['sono venute', 'sono venuti', 'hanno venuto', 'sono venite'], e: 'venire → venuto; weiblich Plural → venute.' },
    { t: 'c', q: 'I miei nonni ___ a casa. (restare)', o: ['sono restati', 'hanno restato', 'sono restate', 'è restato'] },
    { t: 'c', q: 'Siamo ___ in Italia due volte. (stare)', o: ['stati', 'stato', 'avuti', 'statti'], e: 'stare und essere haben beide das Partizip stato.' },
    { t: 'c', l: 4, q: 'Dove ___, Giulia? (tu, nascere)', o: ['sei nata', 'hai nato', 'sei nato', 'sei nasciuta'], e: 'nascere → nato, mit essere; Giulia → nata.' },
    { t: 'c', l: 4, s: 'avere oder essere?', q: 'Ieri ___ molto. (io, camminare)', o: ['ho camminato', 'sono camminato', 'sono camminata', 'ho camminata'], e: 'camminare hat kein Ziel → avere.' },
    { t: 'c', l: 4, q: 'Che cosa ___? (succedere)', o: ['è successo', 'ha successo', 'è succeduto', 'ha succeduto'], e: 'succedere → successo, mit essere.' },
    { t: 't', l: 2, q: 'Paolo ___ alle sei. (partire)', a: 'è partito' },
    { t: 't', q: 'Maria ___ a casa tardi. (tornare)', a: 'è tornata' },
    { t: 't', q: 'Voi ___ in vacanza? (andare)', a: ['siete andati', 'siete andate'] },
    { t: 't', q: 'Marco e Anna ___ ieri. (partire)', a: 'sono partiti', e: 'Gemischte Gruppe → männlich Plural.' },
    { t: 't', l: 4, q: 'Mia nonna ___ nel 1940. (nascere)', a: 'è nata' },
    { t: 't', l: 4, q: 'Loro ___ a casa tutto il giorno. (rimanere)', a: ['sono rimasti', 'sono rimaste'], e: 'rimanere → rimasto.' },
    { t: 'o', de: 'Gestern bin ich ins Kino gegangen.', a: ['Ieri sono andato al cinema', 'Ieri sono andata al cinema'], x: ['ho'] },
    { t: 'o', l: 2, de: 'Sie ist spät angekommen.', a: 'Lei è arrivata tardi', x: ['arrivato', 'ha'] },
    { t: 'o', l: 4, de: 'Wir sind zu Hause geblieben.', a: ['Siamo rimasti a casa', 'Siamo rimaste a casa', 'Siamo restati a casa', 'Siamo restate a casa'], x: ['abbiamo'] },
  ],
},
{
  id: 'riflessivi', level: 3, icon: '🪞', title: 'Reflexive Verben', summary: 'mi alzo, ti chiami, si è svegliata',
  html: `
<p>Reflexive Verben erkennt man am <b>-si</b> im Infinitiv: <i>alzarsi</i> (aufstehen), <i>chiamarsi</i> (heißen).
Das Reflexivpronomen steht <b>vor</b> dem konjugierten Verb:</p>
<table>
<tr><th></th><th>Pronomen</th><th>alzarsi</th></tr>
<tr><td>io</td><td><b>mi</b></td><td><i>mi alzo</i></td></tr>
<tr><td>tu</td><td><b>ti</b></td><td><i>ti alzi</i></td></tr>
<tr><td>lui / lei / Lei</td><td><b>si</b></td><td><i>si alza</i></td></tr>
<tr><td>noi</td><td><b>ci</b></td><td><i>ci alziamo</i></td></tr>
<tr><td>voi</td><td><b>vi</b></td><td><i>vi alzate</i></td></tr>
<tr><td>loro</td><td><b>si</b></td><td><i>si alzano</i></td></tr>
</table>
<p>Wichtige Verben: <i>svegliarsi</i> (aufwachen), <i>lavarsi</i> (sich waschen), <i>vestirsi</i> (sich anziehen), <i>sentirsi</i> (sich fühlen),
<i>divertirsi</i> (sich amüsieren), <i>sposarsi</i> (heiraten), <i>ricordarsi</i> (sich erinnern), <i>sbrigarsi</i> (sich beeilen).</p>
<div class="tip">💡 Nicht jedes italienische Reflexivverb ist im Deutschen reflexiv: <i>Mi chiamo Thomas.</i> = Ich heiße Thomas. <i>Mi sveglio.</i> = Ich wache auf.</div>
<p><b>Passato prossimo:</b> Reflexive Verben gehen immer mit <b>essere</b> – das Partizip wird angeglichen:
<i>Mi sono alzato.</i> / <i>Mi sono alzata.</i> · <i>Laura si è svegliata tardi.</i> · <i>Ci siamo divertiti.</i></p>
<p>Mit <i>dovere</i>, <i>potere</i>, <i>volere</i> hängt man das Pronomen an den Infinitiv oder stellt es nach vorne:
<i>Devo alzarmi presto.</i> = <i>Mi devo alzare presto.</i></p>`,
  ex: [
    { t: 'c', l: 2, q: 'Come ti ___?', o: ['chiami', 'chiamo', 'chiama', 'chiamate'] },
    { t: 'c', l: 2, q: 'Io ___ alzo alle sette.', o: ['mi', 'ti', 'si', 'ci'] },
    { t: 'c', l: 2, q: 'Noi ___ divertiamo molto.', o: ['ci', 'vi', 'si', 'mi'] },
    { t: 'c', q: 'Loro ___ a mezzanotte. (addormentarsi)', o: ['si addormentano', 'ci addormentano', 'si addormentiamo', 'vi addormentano'] },
    { t: 'c', q: 'Voi ___ spesso? (vedersi)', o: ['vi vedete', 'si vedete', 'ci vedete', 'vi vedono'] },
    { t: 'c', q: 'Stamattina Laura ___ tardi. (svegliarsi)', o: ['si è svegliata', 'si ha svegliata', 'si è svegliato', 'ha svegliata'], e: 'Reflexiv → essere; Laura → svegliata.' },
    { t: 'c', q: 'Luca, a che ora ___ ieri? (alzarsi)', o: ['ti sei alzato', 'ti hai alzato', 'ti è alzato', 'ti sei alzata'], e: 'tu → ti sei; Luca ist männlich → alzato.' },
    { t: 'c', l: 4, q: "Marco e Anna ___ l'anno scorso. (sposarsi)", o: ['si sono sposati', 'si hanno sposato', 'si sono sposate', 'hanno sposati'], e: 'Gemischte Gruppe → sposati, mit essere.' },
    { t: 'c', l: 4, s: 'Wie sagt man …', q: 'Ich muss mich beeilen.', o: ['Devo sbrigarmi.', 'Devo sbrigarsi.', 'Devo mi sbrigare.', 'Mi devo sbrigarmi.'], e: 'Richtig: Devo sbrigarmi oder Mi devo sbrigare – das Pronomen nur einmal!' },
    { t: 't', l: 2, q: 'Io ___ Thomas. (chiamarsi)', a: 'mi chiamo' },
    { t: 't', q: 'Tu ___ i denti? (lavarsi)', a: 'ti lavi' },
    { t: 't', q: 'Come ___ oggi, signora? (sentirsi, Lei)', a: 'si sente', e: 'Die Höflichkeitsform Lei wird wie lei konjugiert: si sente.' },
    { t: 't', q: 'I bambini ___ in fretta. (vestirsi)', a: 'si vestono' },
    { t: 't', l: 4, q: 'Ieri sera noi ___ molto. (divertirsi, passato prossimo)', a: ['ci siamo divertiti', 'ci siamo divertite'] },
    { t: 't', l: 4, q: 'Giulia ___ del mio compleanno. (dimenticarsi, passato prossimo)', a: 'si è dimenticata' },
    { t: 'o', l: 2, de: 'Ich heiße Anna.', a: 'Mi chiamo Anna', x: ['si', 'sono'] },
    { t: 'o', de: 'Heute Morgen bin ich früh aufgestanden.', a: ['Stamattina mi sono alzato presto', 'Stamattina mi sono alzata presto'], x: ['ho', 'si'] },
    { t: 'o', de: 'Wir sehen uns um acht.', a: 'Ci vediamo alle otto', x: ['si', 'vi'] },
  ],
},
{
  id: 'imperfetto', level: 3, icon: '🕰️', title: 'Imperfetto', summary: 'giocavo, ero, c\'era – Gewohnheiten und Beschreibungen',
  html: `
<p>Das <b>imperfetto</b> ist die zweite wichtige Vergangenheitsform. Bildung: Infinitiv ohne <b>-re</b> + Endung.</p>
<table>
<tr><th></th><th>parlare</th><th>avere</th><th>dormire</th><th>essere</th></tr>
<tr><td>io</td><td>parla<b>vo</b></td><td>ave<b>vo</b></td><td>dormi<b>vo</b></td><td><i>ero</i></td></tr>
<tr><td>tu</td><td>parla<b>vi</b></td><td>ave<b>vi</b></td><td>dormi<b>vi</b></td><td><i>eri</i></td></tr>
<tr><td>lui/lei</td><td>parla<b>va</b></td><td>ave<b>va</b></td><td>dormi<b>va</b></td><td><i>era</i></td></tr>
<tr><td>noi</td><td>parla<b>vamo</b></td><td>ave<b>vamo</b></td><td>dormi<b>vamo</b></td><td><i>eravamo</i></td></tr>
<tr><td>voi</td><td>parla<b>vate</b></td><td>ave<b>vate</b></td><td>dormi<b>vate</b></td><td><i>eravate</i></td></tr>
<tr><td>loro</td><td>parla<b>vano</b></td><td>ave<b>vano</b></td><td>dormi<b>vano</b></td><td><i>erano</i></td></tr>
</table>
<p>Fast alles ist regelmäßig. Ausnahmen neben essere: <i>fare</i> → <i>facevo</i>, <i>dire</i> → <i>dicevo</i>, <i>bere</i> → <i>bevevo</i>.</p>
<p><b>Wann imperfetto, wann passato prossimo?</b></p>
<table>
<tr><th>imperfetto</th><th>passato prossimo</th></tr>
<tr><td>Gewohnheit: <i>Da bambino giocavo sempre a calcio.</i></td><td>einmalige, abgeschlossene Handlung: <i>Ieri ho giocato a calcio.</i></td></tr>
<tr><td>Beschreibung, Zustand: <i>Era una bella giornata.</i> <i>Avevo dieci anni.</i></td><td>Ereignis mit klarem Anfang/Ende: <i>Sono rimasto a Roma per una settimana.</i></td></tr>
<tr><td>Hintergrund, laufende Handlung: <i>Mentre leggevo …</i></td><td>was plötzlich passiert: <i>… è squillato il telefono.</i></td></tr>
</table>
<div class="tip">💡 Stell dir einen Film vor: Das <b>imperfetto</b> malt die Kulisse, das <b>passato prossimo</b> erzählt die Handlung.
Signalwörter für das imperfetto: <i>sempre</i>, <i>di solito</i>, <i>ogni giorno</i>, <i>mentre</i>. Für das passato prossimo: <i>ieri</i>, <i>all'improvviso</i>, <i>per due ore</i>.</div>
<p>Märchen beginnen übrigens so: <i>C'era una volta …</i> (Es war einmal …)</p>`,
  ex: [
    { t: 'c', l: 2, q: 'Da bambino io ___ a calcio. (giocare)', o: ['giocavo', 'giocava', 'giocavi', 'giochevo'] },
    { t: 'c', l: 2, q: 'Quando ero piccola, ___ in campagna. (noi, abitare)', o: ['abitavamo', 'abitavate', 'abitavano', 'abitevamo'] },
    { t: 'c', q: 'Quando avevo dieci anni, ___ molto timido. (io, essere)', o: ['ero', 'era', 'eri', 'eravo'], e: 'essere ist unregelmäßig: ero, eri, era …' },
    { t: 'c', q: 'Mentre ___, è arrivato Marco. (io, cucinare)', o: ['cucinavo', 'ho cucinato', 'cucinato', 'cucinerò'], e: 'Laufende Hintergrundhandlung mit mentre → imperfetto.' },
    { t: 'c', q: "Mentre leggevo, all'improvviso ___ il telefono. (squillare)", o: ['è squillato', 'squillava', 'squilla', 'squillavo'], e: 'Ein plötzliches Ereignis → passato prossimo.' },
    { t: 'c', q: 'Di solito la domenica ___ dai nonni. (noi, andare)', o: ['andavamo', 'siamo andati', 'andavano', 'andevamo'], e: 'di solito → Gewohnheit → imperfetto.' },
    { t: 'c', q: 'Ieri sera ___ un bel film. (noi, vedere)', o: ['abbiamo visto', 'vedevamo', 'vedavamo', 'siamo visti'], e: 'Einmalige, abgeschlossene Handlung → passato prossimo.' },
    { t: 'c', q: 'Che cosa ___ quando ti ho chiamato? (tu, fare)', o: ['facevi', 'favi', 'facevate', 'facevo'], e: 'fare → facevi (vom alten Stamm fac-).' },
    { t: 'c', l: 4, q: "L'anno scorso ___ in Sicilia per una settimana. (io, andare)", o: ['sono andato', 'andavo', 'andava', 'ando'], e: 'Abgeschlossener Zeitraum (per una settimana) → passato prossimo.' },
    { t: 'c', l: 4, s: 'Wie sagt man …', q: 'Es war einmal ein König.', o: ["C'era una volta un re.", "C'è stato una volta un re.", 'Ci era una volta un re.', 'Aveva una volta un re.'], e: "c'è → c'era im imperfetto." },
    { t: 't', l: 2, q: 'Allora io ___ ogni giorno. (lavorare, imperfetto)', a: 'lavoravo' },
    { t: 't', l: 2, q: 'Da piccolo tu ___ molto alto. (essere)', a: 'eri' },
    { t: 't', q: 'Mio nonno ___ sempre il cappello. (portare)', a: 'portava' },
    { t: 't', q: "Fuori ___ e non avevamo l'ombrello. (piovere)", a: 'pioveva', e: 'Wetter als Beschreibung/Hintergrund → imperfetto.' },
    { t: 't', l: 4, q: 'In Italia noi ___ molto vino. (bere, imperfetto)', a: 'bevevamo', e: 'bere → bevevamo (Stamm bev-).' },
    { t: 't', l: 4, q: 'Scusate, che cosa ___? (voi, dire, imperfetto)', a: 'dicevate', e: 'dire → dicevate (Stamm dic-).' },
    { t: 'o', de: 'Als Kind spielte ich jeden Tag im Garten.', a: ['Da bambino giocavo ogni giorno in giardino', 'Da bambina giocavo ogni giorno in giardino'], x: ['ho', 'giocato'] },
    { t: 'o', l: 4, de: 'Während ich schlief, hat das Telefon geklingelt.', a: ['Mentre dormivo il telefono ha squillato', 'Mentre dormivo il telefono è squillato', 'Mentre dormivo ha squillato il telefono', 'Mentre dormivo è squillato il telefono'], x: ['dormito'] },
  ],
},
{
  id: 'futuro', level: 3, icon: '🔮', title: 'Futuro semplice', summary: 'parlerò, sarò, andrò – die Zukunft',
  html: `
<p>Das <b>futuro semplice</b> bildet man aus dem Infinitiv ohne <b>-e</b> + Endung. Bei Verben auf <b>-are</b> wird das a zu <b>e</b>.</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th></tr>
<tr><td>io</td><td>parler<b>ò</b></td><td>prender<b>ò</b></td><td>dormir<b>ò</b></td></tr>
<tr><td>tu</td><td>parler<b>ai</b></td><td>prender<b>ai</b></td><td>dormir<b>ai</b></td></tr>
<tr><td>lui/lei</td><td>parler<b>à</b></td><td>prender<b>à</b></td><td>dormir<b>à</b></td></tr>
<tr><td>noi</td><td>parler<b>emo</b></td><td>prender<b>emo</b></td><td>dormir<b>emo</b></td></tr>
<tr><td>voi</td><td>parler<b>ete</b></td><td>prender<b>ete</b></td><td>dormir<b>ete</b></td></tr>
<tr><td>loro</td><td>parler<b>anno</b></td><td>prender<b>anno</b></td><td>dormir<b>anno</b></td></tr>
</table>
<p>Schreibregeln: <i>cercare</i> → <i>cercherò</i>, <i>pagare</i> → <i>pagherò</i> (h für den harten Laut); <i>mangiare</i> → <i>mangerò</i>, <i>cominciare</i> → <i>comincerò</i> (das i fällt weg).</p>
<p><b>Unregelmäßige Verben</b> – der Stamm ist verkürzt, die Endungen bleiben gleich:</p>
<table>
<tr><td><i>essere</i> → <i>sarò</i></td><td><i>avere</i> → <i>avrò</i></td><td><i>andare</i> → <i>andrò</i></td></tr>
<tr><td><i>fare</i> → <i>farò</i></td><td><i>stare</i> → <i>starò</i></td><td><i>dare</i> → <i>darò</i></td></tr>
<tr><td><i>venire</i> → <i>verrò</i></td><td><i>volere</i> → <i>vorrò</i></td><td><i>bere</i> → <i>berrò</i></td></tr>
<tr><td><i>vedere</i> → <i>vedrò</i></td><td><i>potere</i> → <i>potrò</i></td><td><i>dovere</i> → <i>dovrò</i></td></tr>
<tr><td><i>sapere</i> → <i>saprò</i></td><td></td><td></td></tr>
</table>
<div class="tip">💡 Für die nahe Zukunft reicht oft das Präsens: <i>Domani vado a Roma.</i>
Das futuro drückt auch eine <b>Vermutung</b> aus: <i>Dov'è Marco? – Sarà a casa.</i> (Er wird wohl zu Hause sein.)</div>
<p>Nach <i>quando</i> und <i>se</i> steht bei Zukunftsbezug ebenfalls oft das futuro: <i>Quando arriverò, ti chiamerò.</i></p>`,
  ex: [
    { t: 'c', l: 2, q: 'Domani ___ a Roma. (io, andare)', o: ['andrò', 'anderò', 'andarò', 'andrà'], e: 'andare ist unregelmäßig: andrò.' },
    { t: 'c', l: 2, q: "L'anno prossimo noi ___ in Italia. (abitare)", o: ['abiteremo', 'abitaremo', 'abiteremmo', 'abiterete'], e: '-are → -er-: abiteremo. abiteremmo wäre der Konditional.' },
    { t: 'c', q: 'Tu ___ con noi? (venire)', o: ['verrai', 'venirai', 'venerai', 'verrà'], e: 'venire → verr-.' },
    { t: 'c', q: 'Stasera ___ la pizza. (noi, fare)', o: ['faremo', 'faceremo', 'fariamo', 'farete'] },
    { t: 'c', q: 'Chi ___ la cena? (pagare)', o: ['pagherà', 'pagarà', 'pagerà', 'pagheranno'], e: '-gare → -gher-, damit das g hart bleibt.' },
    { t: 'c', q: 'I ragazzi ___ stanchi dopo il viaggio. (essere)', o: ['saranno', 'esseranno', 'sarano', 'sarà'] },
    { t: 'c', l: 4, q: 'Quando ___ a casa, ti chiamerò. (io, arrivare)', o: ['arriverò', 'arrivarò', 'arriverei', 'arrivavo'] },
    { t: 'c', l: 4, s: 'Vermutung', q: "Dov'è Marco? – Non lo so, ___ a casa.", o: ['sarà', 'sarò', 'saranno', 'esserà'], e: 'Das futuro drückt eine Vermutung aus: Er wird wohl zu Hause sein.' },
    { t: 'c', l: 4, q: 'Domani ___ comprare il pane. (io, dovere)', o: ['dovrò', 'doverò', 'dovrà', 'devrò'], e: 'dovere → dovr-.' },
    { t: 't', l: 2, q: 'Domani io ___ con Anna. (parlare)', a: 'parlerò' },
    { t: 't', q: 'Voi ___ il treno? (prendere)', a: 'prenderete' },
    { t: 't', q: 'Loro ___ una macchina nuova. (avere)', a: 'avranno' },
    { t: 't', q: 'Tu ___ il film stasera? (vedere)', a: 'vedrai' },
    { t: 't', l: 4, q: 'Stasera noi ___ alle otto. (mangiare)', a: 'mangeremo', e: '-giare: das i fällt weg → mangeremo.' },
    { t: 't', l: 4, q: 'Non ___ mai la verità. (loro, sapere)', a: 'sapranno' },
    { t: 'o', de: 'Nächsten Sommer fahren wir ans Meer.', a: ['La prossima estate andremo al mare', "L'estate prossima andremo al mare"], x: ['anderemo'] },
    { t: 'o', l: 2, de: 'Ich werde dich morgen anrufen.', a: ['Ti chiamerò domani', 'Domani ti chiamerò'], x: ['chiamarò'] },
    { t: 'o', l: 4, de: 'Es wird wohl Mitternacht sein.', a: 'Sarà mezzanotte', x: ['è', 'sarò'] },
  ],
},
{
  id: 'comparativo', level: 3, icon: '⚖️', title: 'Vergleich und Superlativ', summary: 'più … di, così … come, il più, -issimo',
  html: `
<p><b>Komparativ:</b> <b>più</b> (mehr) oder <b>meno</b> (weniger) vor das Adjektiv. „als“ heißt <b>di</b> oder <b>che</b>.</p>
<table>
<tr><th>„als“</th><th>Wann?</th><th>Beispiel</th></tr>
<tr><td><b>di</b></td><td>vor Namen, Nomen, Pronomen</td><td><i>Marco è più alto di Luca.</i> · <i>Roma è più grande di Milano.</i> · <i>più alto di me</i></td></tr>
<tr><td><b>che</b></td><td>wenn zwei Adjektive, Verben oder Ortsangaben verglichen werden</td><td><i>È più bello che utile.</i> · <i>Mi piace più leggere che guardare la TV.</i> · <i>Fa più caldo a Roma che a Berlino.</i></td></tr>
</table>
<p><b>di</b> verschmilzt mit dem Artikel: <i>Il treno è più veloce dell'autobus.</i></p>
<p><b>Gleichheit:</b> <i>(così) … come</i> oder <i>(tanto) … quanto</i>: <i>Anna è alta come sua sorella.</i> · <i>Il libro è così interessante come il film.</i></p>
<p><b>Superlativ:</b></p>
<table>
<tr><td>relativ (der/die/das …ste)</td><td>Artikel + più + Adjektiv + di</td><td><i>È il ristorante più caro della città.</i></td></tr>
<tr><td>absolut (sehr …)</td><td>Adjektiv + <b>-issimo</b></td><td><i>bello</i> → <i>bellissimo</i>, <i>buona</i> → <i>buonissima</i></td></tr>
</table>
<p><b>Unregelmäßige Formen:</b></p>
<table>
<tr><th></th><th>besser / schlechter</th><th>der/die beste</th></tr>
<tr><td><i>buono</i> (gut, Adjektiv)</td><td><i>migliore</i></td><td><i>il migliore</i></td></tr>
<tr><td><i>cattivo</i> (schlecht)</td><td><i>peggiore</i></td><td><i>il peggiore</i></td></tr>
<tr><td><i>bene</i> (gut, Adverb)</td><td><i>meglio</i></td><td></td></tr>
<tr><td><i>male</i> (schlecht, Adverb)</td><td><i>peggio</i></td><td></td></tr>
</table>
<div class="tip">💡 <b>migliore</b> beschreibt ein Nomen (<i>un vino migliore</i>), <b>meglio</b> ein Verb (<i>Oggi sto meglio.</i>).
Nie <i>più migliore</i> sagen – migliore enthält das „mehr“ schon!</div>`,
  ex: [
    { t: 'c', l: 2, q: 'Marco è più alto ___ Luca.', o: ['di', 'che', 'come', 'del'], e: 'Vor einem Namen steht di.' },
    { t: 'c', l: 2, q: 'Roma è ___ grande di Firenze.', o: ['più', 'molto', 'tanto', 'così'] },
    { t: 'c', q: 'Il treno è più veloce ___ autobus.', o: ["dell'", 'di', 'che', 'del'], e: "di + l' = dell' (autobus beginnt mit Vokal)." },
    { t: 'c', q: 'Mi piace più nuotare ___ correre.', o: ['che', 'di', 'come', 'del'], e: 'Zwei Verben werden verglichen → che.' },
    { t: 'c', q: 'In estate fa più caldo a Roma ___ a Berlino.', o: ['che', 'di', 'come', 'del'], e: 'Zwei Ortsangaben mit Präposition → che.' },
    { t: 'c', q: 'Anna è alta ___ sua sorella. (gleich groß)', o: ['come', 'di', 'che', 'più'], e: 'Gleichheit: (così) … come.' },
    { t: 'c', q: 'Questo è il ristorante più caro ___ città.', o: ['della', 'di', 'che', 'dalla'], e: 'Superlativ + di + Artikel: della città.' },
    { t: 'c', q: 'Questa pizza è ___! (sehr gut)', o: ['buonissima', 'buonissimo', 'molto buonissima', 'più buona'], e: 'pizza ist weiblich → buonissima. -issimo bedeutet schon „sehr“.' },
    { t: 'c', l: 4, q: 'Questo vino è ___ di quello.', o: ['migliore', 'più migliore', 'meglio', 'il più buono'], e: 'Adjektiv zu vino → migliore. Nie più migliore!' },
    { t: 'c', l: 4, q: 'Oggi sto ___ di ieri.', o: ['meglio', 'migliore', 'più bene', 'buono'], e: 'stare bene → Adverb → meglio.' },
    { t: 'c', l: 4, q: "È il ___ film dell'anno.", o: ['migliore', 'meglio', 'più bene', 'buonissimo'], e: 'der beste = il migliore.' },
    { t: 't', l: 2, q: 'Luca è ___ alto di me. (weniger)', a: 'meno' },
    { t: 't', q: 'Questa casa è ___. (bello, -issimo)', a: 'bellissima' },
    { t: 't', q: 'Il Monte Bianco è il monte più alto ___ Alpi.', a: 'delle', e: 'di + le = delle.' },
    { t: 't', q: 'Questo libro è ___ interessante come quello. (so)', a: 'così' },
    { t: 't', l: 4, q: 'Parli italiano ___ di me! (besser)', a: 'meglio', e: 'Adverb (wie spricht er?) → meglio.' },
    { t: 'o', de: 'Rom ist größer als Mailand.', a: 'Roma è più grande di Milano', x: ['che', 'come'] },
    { t: 'o', l: 4, de: 'Das ist das schönste Haus der Stadt.', a: ['È la casa più bella della città', 'Questa è la casa più bella della città'], x: ['di', 'bellissima'] },
  ],
},
{
  id: 'gerundio', level: 3, icon: '⏳', title: 'stare + Gerundio', summary: 'sto mangiando, sta per partire – gerade, gleich',
  html: `
<p>Mit <b>stare + Gerundio</b> sagt man, was <b>gerade</b> passiert – wie das englische „I am eating“: <i>Sto mangiando.</i> (Ich esse gerade.)</p>
<table>
<tr><th>Infinitiv</th><th>Gerundio</th></tr>
<tr><td>-are</td><td>-<b>ando</b>: <i>parlare</i> → <i>parlando</i></td></tr>
<tr><td>-ere</td><td>-<b>endo</b>: <i>leggere</i> → <i>leggendo</i></td></tr>
<tr><td>-ire</td><td>-<b>endo</b>: <i>dormire</i> → <i>dormendo</i></td></tr>
</table>
<p>Unregelmäßig: <i>fare</i> → <i>facendo</i>, <i>dire</i> → <i>dicendo</i>, <i>bere</i> → <i>bevendo</i>. Das Gerundio ist unveränderlich.</p>
<table>
<tr><th></th><th>stare (Präsens)</th><th>stare (imperfetto)</th></tr>
<tr><td>io</td><td><i>sto lavorando</i></td><td><i>stavo lavorando</i></td></tr>
<tr><td>tu</td><td><i>stai lavorando</i></td><td><i>stavi lavorando</i></td></tr>
<tr><td>lui/lei</td><td><i>sta lavorando</i></td><td><i>stava lavorando</i></td></tr>
<tr><td>noi</td><td><i>stiamo lavorando</i></td><td><i>stavamo lavorando</i></td></tr>
<tr><td>voi</td><td><i>state lavorando</i></td><td><i>stavate lavorando</i></td></tr>
<tr><td>loro</td><td><i>stanno lavorando</i></td><td><i>stavano lavorando</i></td></tr>
</table>
<p>Mit dem imperfetto von stare erzählt man, was gerade lief, als etwas passierte: <i>Quando hai chiamato, stavo facendo la doccia.</i></p>
<p><b>stare per + Infinitiv</b> = gleich etwas tun, kurz davor sein: <i>Il treno sta per partire.</i> (Der Zug fährt gleich ab.) · <i>Stavo per uscire.</i> (Ich wollte gerade gehen.)</p>
<div class="tip">💡 Reflexivpronomen stehen vor stare: <i>Mi sto preparando.</i> (Ich mache mich gerade fertig.)
Nicht mit essere verwechseln: <i>sono mangiando</i> gibt es nicht!</div>`,
  ex: [
    { t: 'c', l: 2, q: 'Cosa stai ___?', o: ['facendo', 'fando', 'fatto', 'facento'], e: 'fare → facendo.' },
    { t: 'c', l: 2, q: 'Io sto ___ la cena. (preparare)', o: ['preparando', 'preparendo', 'preparato', 'preparare'], e: '-are → -ando.' },
    { t: 'c', l: 2, q: 'Noi ___ guardando un film.', o: ['stiamo', 'siamo', 'abbiamo', 'stanno'] },
    { t: 'c', q: 'Marco sta ___ il giornale. (leggere)', o: ['leggendo', 'leggiando', 'leggando', 'letto'], e: '-ere → -endo.' },
    { t: 'c', q: 'I bambini ___ dormendo.', o: ['stanno', 'sta', 'stano', 'sono'] },
    { t: 'c', q: 'Che cosa ___? – Niente, sto bevendo un caffè. (tu, fare)', o: ['stai facendo', 'stai faccendo', 'sei facendo', 'stai fatto'] },
    { t: 'c', q: 'Il treno sta ___ partire. Sbrigati!', o: ['per', 'a', 'di', 'da'], e: 'stare per + Infinitiv = gleich etwas tun.' },
    { t: 'c', l: 4, q: 'Quando mi hai chiamato, ___ la doccia. (fare)', o: ['stavo facendo', 'sto facendo', 'stavo fare', 'ero facendo'], e: 'In der Vergangenheit: imperfetto von stare + Gerundio.' },
    { t: 'c', l: 4, s: 'Wie sagt man …', q: 'Ich wollte gerade aus dem Haus gehen.', o: ['Stavo per uscire.', 'Stavo uscire.', 'Stavo per uscito.', 'Ero per uscire.'], e: 'stare per + Infinitiv, hier im imperfetto.' },
    { t: 'c', l: 4, q: 'Ci ___ preparando per la festa.', o: ['stiamo', 'stanno', 'siamo', 'stiate'], e: 'ci = wir → stiamo; das Reflexivpronomen steht vor stare.' },
    { t: 't', l: 2, q: 'Io sto ___. (lavorare)', a: 'lavorando' },
    { t: 't', q: 'Lei sta ___ con sua madre. (parlare)', a: 'parlando' },
    { t: 't', q: 'Voi ___ scrivendo una mail? (stare)', a: 'state' },
    { t: 't', q: 'Che cosa stai ___? Non ti sento. (dire)', a: 'dicendo', e: 'dire → dicendo.' },
    { t: 't', l: 4, q: 'Il film ___ per cominciare. (stare)', a: 'sta' },
    { t: 't', l: 4, q: 'Ieri alle otto noi ___ cenando. (stare, imperfetto)', a: 'stavamo' },
    { t: 'o', l: 2, de: 'Ich esse gerade.', a: 'Sto mangiando', x: ['sono', 'mangiato'] },
    { t: 'o', de: 'Es fängt gleich an zu regnen.', a: 'Sta per piovere', x: ['a', 'piovendo'] },
  ],
},
);
