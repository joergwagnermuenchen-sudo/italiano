/*
 * Grammatik-Lektionen Teil C – Stufen 4 und 5
 * (Pronomen, ci/ne, Imperativ, Condizionale, Trapassato, Congiuntivo, Passato remoto, Passiv)
 */
GRAMMAR.push(
{
  id: 'pronomi-diretti', level: 4, icon: '👉', title: 'Direkte Objektpronomen', summary: 'lo, la, li, le – ihn, sie, es; l\'ho vista',
  html: `
<p>Direkte Objektpronomen ersetzen das <b>Akkusativobjekt</b> (wen? was?): <i>Conosci Marco? – Sì, lo conosco.</i></p>
<table>
<tr><th>Person</th><th>Pronomen</th><th>Beispiel</th></tr>
<tr><td>mich</td><td><b>mi</b></td><td><i>Mi senti?</i></td></tr>
<tr><td>dich</td><td><b>ti</b></td><td><i>Ti aspetto.</i></td></tr>
<tr><td>ihn / es</td><td><b>lo</b></td><td><i>Il libro? Lo leggo.</i></td></tr>
<tr><td>sie (Sg.) / Sie</td><td><b>la</b> / <b>La</b></td><td><i>La pizza? La mangio.</i> · <i>La ringrazio.</i></td></tr>
<tr><td>uns</td><td><b>ci</b></td><td><i>Ci vedi?</i></td></tr>
<tr><td>euch</td><td><b>vi</b></td><td><i>Vi chiamo domani.</i></td></tr>
<tr><td>sie (Pl., m)</td><td><b>li</b></td><td><i>I biglietti? Li compro io.</i></td></tr>
<tr><td>sie (Pl., f)</td><td><b>le</b></td><td><i>Le chiavi? Le cerco.</i></td></tr>
</table>
<p><b>Stellung:</b> vor dem konjugierten Verb (<i>Non lo so.</i>). Beim Infinitiv wird das Pronomen angehängt:
<i>Voglio vederlo.</i> = <i>Lo voglio vedere.</i></p>
<p><b>Passato prossimo:</b> <i>lo</i> und <i>la</i> werden vor <i>ho, hai, ha …</i> zu <b>l'</b>.
Das Partizip richtet sich nach dem Pronomen:</p>
<table>
<tr><td><i>Il film? L'ho visto.</i></td><td>m Sg. → -o</td></tr>
<tr><td><i>La torta? L'ho mangiata.</i></td><td>f Sg. → -a</td></tr>
<tr><td><i>I libri? Li ho letti.</i></td><td>m Pl. → -i</td></tr>
<tr><td><i>Le foto? Le ho viste.</i></td><td>f Pl. → -e</td></tr>
</table>
<div class="tip">💡 <b>li</b> und <b>le</b> werden nie apostrophiert: <i>li ho visti</i>, <i>le ho comprate</i>.
Die Höflichkeitsform <b>La</b> (Sie) gilt für Frauen und Männer: <i>Signor Rossi, La chiamo domani.</i></div>`,
  ex: [
    { t: 'c', l: 3, q: 'Conosci Marco? – Sì, ___ conosco bene.', o: ['lo', 'la', 'li', 'gli'], e: 'Marco ist männlich Singular → lo.' },
    { t: 'c', l: 3, q: 'Compri la frutta? – Sì, ___ compro al mercato.', o: ['la', 'lo', 'le', 'li'], e: 'la frutta ist weiblich Singular → la.' },
    { t: 'c', q: 'Mi senti? – Sì, ___ sento benissimo.', o: ['ti', 'te', 'tu', 'mi'], e: 'dich = ti. te steht nur nach Präpositionen oder vor lo/la/ne.' },
    { t: 'c', q: 'Hai visto i ragazzi? – No, non ___ ho visti.', o: ['li', 'le', 'gli', 'lo'], e: 'i ragazzi ist männlich Plural → li (wird nie apostrophiert).' },
    { t: 'c', q: 'Dove hai messo le chiavi? – ___ ho messe sul tavolo.', o: ['Le', 'Li', 'La', 'Gli'], e: 'le chiavi ist weiblich Plural → le; das Partizip endet auf -e.' },
    { t: 'c', q: "Hai visto Giulia? – Sì, l'ho ___ ieri.", o: ['vista', 'visto', 'visti', 'viste'], e: "l' steht hier für la (Giulia) → Partizip weiblich: vista." },
    { t: 'c', l: 5, q: 'Le lettere? Non le ho ancora ___.', o: ['scritte', 'scritto', 'scritti', 'scritta'], e: 'le (lettere, f Pl.) → scritte.' },
    { t: 'c', l: 5, q: 'Il film? Voglio ___ stasera.', o: ['vederlo', 'lo vedere', 'vederli', 'vedergli'], e: 'Beim Infinitiv wird das Pronomen angehängt: vederlo (oder: lo voglio vedere).' },
    { t: 'c', l: 5, s: 'Wie sagt man … (höflich)', q: 'Ich lade Sie ein.', o: ['La invito.', 'Lo invito.', 'Le invito.', 'Ti invito.'], e: 'Die Höflichkeitsform im Akkusativ ist La – für Frauen und Männer.' },
    { t: 't', q: 'Il caffè? ___ prendo senza zucchero. (ihn)', a: ['Lo', 'lo'] },
    { t: 't', q: 'Le scarpe? ___ compro domani. (sie)', a: ['Le', 'le'] },
    { t: 't', q: "La pizza? L'ho già ___. (mangiare)", a: 'mangiata', e: "l' = la pizza → mangiata." },
    { t: 't', l: 5, q: 'I biglietti? Li hai ___? (prendere)', a: 'presi', e: 'prendere → preso; li (m Pl.) → presi.' },
    { t: 'o', l: 3, de: 'Ich kenne ihn nicht.', a: 'Non lo conosco', x: ['gli'] },
    { t: 'o', de: 'Ich habe sie (Maria) gestern gesehen.', a: ["L'ho vista ieri", "Ieri l'ho vista"], x: ['visto'] },
    { t: 'o', de: 'Wir rufen euch morgen an.', a: ['Vi chiamiamo domani', 'Domani vi chiamiamo'], x: ['ci'] },
  ],
},
{
  id: 'pronomi-indiretti', level: 4, icon: '🎁', title: 'Indirekte & kombinierte Pronomen', summary: 'mi, ti, gli, le – me lo, glielo',
  html: `
<p>Indirekte Objektpronomen ersetzen das <b>Dativobjekt</b> (wem?) – im Italienischen meist <b>a + Person</b>:
<i>Telefono a Marco.</i> → <i>Gli telefono.</i></p>
<table>
<tr><th>Person</th><th>Pronomen</th><th>Beispiel</th></tr>
<tr><td>mir</td><td><b>mi</b></td><td><i>Mi piace.</i></td></tr>
<tr><td>dir</td><td><b>ti</b></td><td><i>Ti scrivo.</i></td></tr>
<tr><td>ihm</td><td><b>gli</b></td><td><i>Gli telefono.</i></td></tr>
<tr><td>ihr / Ihnen</td><td><b>le</b> / <b>Le</b></td><td><i>Le regalo un libro.</i> · <i>Le posso offrire un caffè?</i></td></tr>
<tr><td>uns</td><td><b>ci</b></td><td><i>Ci manda una cartolina.</i></td></tr>
<tr><td>euch</td><td><b>vi</b></td><td><i>Vi spiego tutto.</i></td></tr>
<tr><td>ihnen</td><td><b>gli</b> (gehoben: <i>loro</i> nach dem Verb)</td><td><i>Gli do i compiti.</i></td></tr>
</table>
<p>Achtung bei Verben, die im Deutschen anders funktionieren: <i>telefonare a</i> (jemanden anrufen), <i>chiedere a</i> (jemanden fragen), <i>piacere</i> (gefallen).</p>
<p><b>Kombinierte Pronomen</b> (wem + was): Das indirekte Pronomen steht vorne, aus <b>-i</b> wird <b>-e</b>.
<i>gli</i> und <i>le</i> werden beide zu <b>glie-</b> und mit dem zweiten Pronomen zusammengeschrieben.</p>
<table>
<tr><th></th><th>+ lo</th><th>+ la</th><th>+ li</th><th>+ le</th></tr>
<tr><td>mi</td><td><i>me lo</i></td><td><i>me la</i></td><td><i>me li</i></td><td><i>me le</i></td></tr>
<tr><td>ti</td><td><i>te lo</i></td><td><i>te la</i></td><td><i>te li</i></td><td><i>te le</i></td></tr>
<tr><td>gli / le / Le</td><td><i>glielo</i></td><td><i>gliela</i></td><td><i>glieli</i></td><td><i>gliele</i></td></tr>
<tr><td>ci</td><td><i>ce lo</i></td><td><i>ce la</i></td><td><i>ce li</i></td><td><i>ce le</i></td></tr>
<tr><td>vi</td><td><i>ve lo</i></td><td><i>ve la</i></td><td><i>ve li</i></td><td><i>ve le</i></td></tr>
</table>
<div class="tip">💡 <i>Mi dai il libro? – Sì, te lo do.</i> · <i>Hai dato le chiavi a Paolo? – Sì, gliele ho date.</i>
Im passato prossimo richtet sich das Partizip nach dem <b>direkten</b> Pronomen (lo, la, li, le).</div>`,
  ex: [
    { t: 'c', l: 3, q: 'Telefono a Marco. → ___ telefono.', o: ['Gli', 'Lo', 'Le', 'Li'], e: 'telefonare a qualcuno → indirekt: a Marco = gli.' },
    { t: 'c', l: 3, q: 'Scrivo ad Anna. → ___ scrivo.', o: ['Le', 'La', 'Gli', 'Lo'], e: 'ad Anna (ihr) → le.' },
    { t: 'c', l: 3, q: 'Questa musica ___ piace molto. (mir)', o: ['mi', 'me', 'io', 'ci'], e: 'piacere: Mi piace = Es gefällt mir.' },
    { t: 'c', l: 3, s: 'Wie sagt man …', q: 'Gefällt dir Rom?', o: ['Ti piace Roma?', 'Te piace Roma?', 'Tu piaci Roma?', 'Ti piaci Roma?'], e: 'Roma ist das Subjekt: Roma piace a te → Ti piace Roma?' },
    { t: 'c', q: 'Signora, ___ posso offrire un caffè?', o: ['Le', 'La', 'Gli', 'Lei'], e: 'offrire qualcosa a qualcuno → Dativ; höflich: Le.' },
    { t: 'c', q: 'Mi presti la penna? – Sì, ___ presto.', o: ['te la', 'te lo', 'ti la', 'gliela'], e: 'dir (ti → te) + sie (la penna) → te la.' },
    { t: 'c', q: 'Quando mi mandi le foto? – ___ mando stasera.', o: ['Te le', 'Ti le', 'Te li', 'Gliele'], e: 'dir + sie (le foto, f Pl.) → te le.' },
    { t: 'c', l: 5, q: 'Hai dato il libro a Luca? – Sì, ___ dato.', o: ["gliel'ho", "gli l'ho", "l'ho gli", 'glielo'], e: "gli + lo → glielo; vor ho wird daraus gliel'ho." },
    { t: 'c', l: 5, q: 'Signor Rossi, il problema? ___ spiego subito.', o: ['Glielo', 'Le lo', 'Lo Le', 'Gli lo'], e: 'Le (Ihnen) + lo → glielo.' },
    { t: 't', q: 'Che cosa regali a tua madre? – ___ regalo un libro. (ihr)', a: ['Le', 'le'] },
    { t: 't', q: 'Ai bambini piace il gelato? – Sì, ___ piace molto. (ihnen)', a: ['gli', 'Gli'], e: 'Für „ihnen“ sagt man in der Alltagssprache gli.' },
    { t: 't', l: 5, q: 'Mi dai il numero? – Sì, ___ do subito. (ihn dir)', a: ['te lo', 'Te lo'] },
    { t: 't', l: 5, q: 'Puoi dare queste chiavi a Paolo? – Sì, ___ do io. (sie ihm)', a: ['gliele', 'Gliele'], e: 'gli + le → gliele.' },
    { t: 'o', l: 3, de: 'Ich schreibe dir morgen.', a: ['Ti scrivo domani', 'Domani ti scrivo'], x: ['te'] },
    { t: 'o', de: 'Ich gebe es dir morgen.', a: ['Te lo do domani', 'Domani te lo do'], x: ['ti'] },
    { t: 'o', l: 5, de: 'Ich erkläre es ihm sofort.', a: 'Glielo spiego subito', x: ['gli', 'lo'] },
  ],
},
{
  id: 'ci-ne', level: 4, icon: '📍', title: 'Die Partikel ci und ne', summary: 'Ci vado. Ne voglio due.',
  html: `
<p><b>ci</b> ersetzt einen <b>Ort</b> (dort, dorthin) oder eine Ergänzung mit <b>a</b>:</p>
<table>
<tr><td><i>Vai a Roma? – Sì, ci vado domani.</i></td><td>dorthin</td></tr>
<tr><td><i>Pensi alle vacanze? – Sì, ci penso sempre.</i></td><td>daran (pensare a)</td></tr>
<tr><td><i>Credi ai fantasmi? – No, non ci credo.</i></td><td>daran (credere a)</td></tr>
</table>
<p>Feste Ausdrücke: <i>c'è / ci sono</i> (es gibt), <i>ci vuole / ci vogliono</i> (man braucht), <i>ci metto un'ora</i> (ich brauche eine Stunde).</p>
<p><b>ne</b> ersetzt eine <b>Menge</b> (davon) oder eine Ergänzung mit <b>di</b>:</p>
<table>
<tr><td><i>Quante mele vuoi? – Ne voglio tre.</i></td><td>davon</td></tr>
<tr><td><i>Hai fratelli? – Sì, ne ho due.</i></td><td>davon</td></tr>
<tr><td><i>Che ne pensi?</i></td><td>darüber (pensare di)</td></tr>
<tr><td><i>Parliamo di politica? – No, non ne parliamo.</i></td><td>darüber (parlare di)</td></tr>
</table>
<div class="tip">💡 Mit <b>ne</b> richtet sich das Partizip nach der Menge: <i>Quante pizze avete mangiato? – Ne abbiamo mangiate quattro.</i><br>
<i>Me ne vado.</i> = Ich gehe weg (andarsene).</div>`,
  ex: [
    { t: 'c', l: 3, q: 'Vai a Roma domani? – Sì, ___ vado in treno.', o: ['ci', 'ne', 'lo', 'la'], e: 'Ort (a Roma) → ci.' },
    { t: 'c', l: 3, q: 'Quante mele vuoi? – ___ voglio tre.', o: ['Ne', 'Ci', 'Le', 'Li'], e: 'Menge (tre davon) → ne.' },
    { t: 'c', q: 'Pensi spesso alle vacanze? – Sì, ___ penso sempre.', o: ['ci', 'ne', 'le', 'gli'], e: 'pensare a qualcosa → ci.' },
    { t: 'c', q: 'Che ___ pensi di questo film?', o: ['ne', 'ci', 'lo', 'gli'], e: 'pensare di (Meinung) → ne: Che ne pensi?' },
    { t: 'c', q: 'Hai dei fratelli? – Sì, ___ ho due.', o: ['ne', 'ci', 'li', 'gli'], e: 'Mengenangabe → ne.' },
    { t: 'c', q: 'Quanto tempo ___ vuole per arrivare a Firenze?', o: ['ci', 'ne', 'si', 'lo'], e: 'ci vuole = man braucht (Zeit).' },
    { t: 'c', l: 5, q: 'Per fare questo lavoro ___ vogliono tre giorni.', o: ['ci', 'ne', 'si', 'lo'], e: 'ci vogliono + Plural: Ci vogliono tre giorni.' },
    { t: 'c', l: 5, q: 'Quante pizze avete mangiato? – ___ abbiamo mangiate quattro.', o: ['Ne', 'Le', 'Ci', 'Li'], e: 'Menge → ne; das Partizip passt sich an (pizze → mangiate).' },
    { t: 'c', l: 5, s: 'Wie sagt man …', q: 'Ich gehe weg.', o: ['Me ne vado.', 'Mi ne vado.', 'Ci ne vado.', 'Me ci vado.'], e: 'andarsene: mi + ne → me ne vado.' },
    { t: 't', q: 'Sei mai stato a Napoli? – No, non ___ sono mai stato. (dort)', a: 'ci' },
    { t: 't', q: 'Vuoi del vino? – Sì, ___ prendo un bicchiere. (davon)', a: 'ne' },
    { t: 't', q: 'Parlate spesso di politica? – No, non ___ parliamo mai. (darüber)', a: 'ne', e: 'parlare di → ne.' },
    { t: 't', l: 5, q: 'Credi ai fantasmi? – No, non ___ credo. (daran)', a: 'ci', e: 'credere a → ci.' },
    { t: 'o', l: 3, de: 'Wir gehen morgen hin.', a: ['Ci andiamo domani', 'Domani ci andiamo'], x: ['ne'] },
    { t: 'o', de: 'Ich möchte zwei davon.', a: 'Ne vorrei due', x: ['ci'] },
    { t: 'o', l: 5, de: 'Wie lange brauchst du?', a: 'Quanto tempo ci metti', x: ['ne', 'vuole'] },
  ],
},
{
  id: 'imperativo', level: 4, icon: '📢', title: 'Der Imperativ', summary: 'Parla! Non parlare! Dimmi! Mi dica!',
  html: `
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>sentire</th></tr>
<tr><td>tu</td><td>parl<b>a</b>!</td><td>prend<b>i</b>!</td><td>sent<b>i</b>!</td></tr>
<tr><td>Lei</td><td>parl<b>i</b>!</td><td>prend<b>a</b>!</td><td>sent<b>a</b>!</td></tr>
<tr><td>noi</td><td>parl<b>iamo</b>!</td><td>prend<b>iamo</b>!</td><td>sent<b>iamo</b>!</td></tr>
<tr><td>voi</td><td>parl<b>ate</b>!</td><td>prend<b>ete</b>!</td><td>sent<b>ite</b>!</td></tr>
</table>
<p><b>noi</b> und <b>voi</b> sind gleich wie im Präsens. Bei <b>Lei</b> sind die Endungen „vertauscht“ (-are → -i, -ere/-ire → -a).</p>
<p><b>Verneinung:</b> bei <b>tu</b> mit <i>non</i> + Infinitiv: <i>Non parlare!</i> – sonst einfach <i>non</i> davor: <i>Non parlate!</i> · <i>Non parli!</i></p>
<p><b>Unregelmäßig:</b></p>
<table>
<tr><th></th><th>tu</th><th>Lei</th></tr>
<tr><td>andare</td><td><i>va'</i> / <i>vai</i></td><td><i>vada</i></td></tr>
<tr><td>fare</td><td><i>fa'</i> / <i>fai</i></td><td><i>faccia</i></td></tr>
<tr><td>dare</td><td><i>da'</i> / <i>dai</i></td><td><i>dia</i></td></tr>
<tr><td>dire</td><td><i>di'</i></td><td><i>dica</i></td></tr>
<tr><td>venire</td><td><i>vieni</i></td><td><i>venga</i></td></tr>
</table>
<p><b>Mit Pronomen:</b> bei tu, noi, voi wird das Pronomen <b>angehängt</b>: <i>Fallo!</i> · <i>Mangiamolo!</i> · <i>Ditemi!</i>
Bei den Kurzformen <i>di', fa', da', va', sta'</i> verdoppelt sich der Konsonant: <i>dimmi</i>, <i>fammi</i>, <i>dammi</i>, <i>dimmelo</i>.
Bei <b>Lei</b> steht das Pronomen <b>davor</b>: <i>Mi dica!</i> · <i>Si accomodi!</i></p>
<div class="tip">💡 Verneint bei tu: <i>Non farlo!</i> oder <i>Non lo fare!</i> – beides ist richtig.</div>`,
  ex: [
    { t: 'c', l: 3, q: 'Marco, ___ la porta, per favore! (chiudere)', o: ['chiudi', 'chiude', 'chiuda', 'chiudere'], e: 'tu-Imperativ bei -ere: -i → chiudi.' },
    { t: 'c', l: 3, q: 'Ragazzi, ___ attenzione! (fare)', o: ['fate', 'fa', 'facciate', 'fanno'], e: 'voi = wie im Präsens: fate.' },
    { t: 'c', q: 'Paolo, non ___! (piangere)', o: ['piangere', 'piangi', 'pianga', 'piange'], e: 'Verneinter tu-Imperativ: non + Infinitiv.' },
    { t: 'c', q: 'Signora, ___ pure! (entrare)', o: ['entri', 'entra', 'entrate', 'entrare'], e: 'Lei-Imperativ bei -are: -i → entri.' },
    { t: 'c', q: 'Mi ___, signora! Che cosa desidera? (dire)', o: ['dica', 'dici', "di'", 'dite'], e: 'Lei-Form von dire: dica – das Pronomen steht davor.' },
    { t: 'c', q: 'Non ho voglia di cucinare. ___ una pizza! (noi, ordinare)', o: ['Ordiniamo', 'Ordinate', 'Ordini', 'Ordinano'], e: 'noi-Imperativ = Präsens: ordiniamo.' },
    { t: 'c', q: 'Il compito? ___ adesso, non domani! (tu)', o: ['Fallo', 'Falo', 'Falla', 'Fagli'], e: "fa' + lo → fallo (Doppel-l). il compito ist männlich → lo." },
    { t: 'c', l: 5, q: 'Hai un segreto? ___ subito!', o: ['Dimmelo', 'Dimelo', 'Mi dillo', 'Dirmelo'], e: "di' + mi + lo → dimmelo (mi → me, Konsonant verdoppelt)." },
    { t: 't', q: "Luca, ___ la verità! (dire)", a: ["di'", 'dì', 'di'], e: "tu-Imperativ von dire: di'." },
    { t: 't', q: 'Signor Bianchi, ___ qui, per favore. (firmare)', a: 'firmi' },
    { t: 't', q: 'Bambini, non ___ la TV! (guardare)', a: 'guardate', e: 'Verneinter voi-Imperativ: non + Präsensform.' },
    { t: 't', l: 5, q: 'Questo libro è bellissimo: ___! (tu, leggere + lo)', a: 'leggilo' },
    { t: 't', l: 5, q: 'Signora, si ___! (accomodare)', a: 'accomodi', e: 'Lei-Form: Si accomodi! = Nehmen Sie Platz!' },
    { t: 'o', l: 3, de: 'Sprich bitte langsamer.', a: ['Parla più lentamente per favore', 'Per favore parla più lentamente'], x: ['parli'] },
    { t: 'o', de: 'Gib mir das Buch.', a: 'Dammi il libro', x: ['Dami', 'mi'] },
    { t: 'o', l: 5, de: 'Mach es nicht!', a: ['Non farlo', 'Non lo fare'], x: ['fallo', 'fai'] },
  ],
},
{
  id: 'condizionale', level: 4, icon: '🙏', title: 'Condizionale presente', summary: 'vorrei, potrei, dovrei – höflich und hypothetisch',
  html: `
<p>Das Condizionale entspricht dem deutschen <b>„würde / hätte / könnte“</b>.</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th></tr>
<tr><td>io</td><td>parl<b>erei</b></td><td>prend<b>erei</b></td><td>dorm<b>irei</b></td></tr>
<tr><td>tu</td><td>parl<b>eresti</b></td><td>prend<b>eresti</b></td><td>dorm<b>iresti</b></td></tr>
<tr><td>lui/lei</td><td>parl<b>erebbe</b></td><td>prend<b>erebbe</b></td><td>dorm<b>irebbe</b></td></tr>
<tr><td>noi</td><td>parl<b>eremmo</b></td><td>prend<b>eremmo</b></td><td>dorm<b>iremmo</b></td></tr>
<tr><td>voi</td><td>parl<b>ereste</b></td><td>prend<b>ereste</b></td><td>dorm<b>ireste</b></td></tr>
<tr><td>loro</td><td>parl<b>erebbero</b></td><td>prend<b>erebbero</b></td><td>dorm<b>irebbero</b></td></tr>
</table>
<p><b>Unregelmäßig</b> (gleicher Stamm wie im Futur): <i>essere → sarei</i>, <i>avere → avrei</i>, <i>andare → andrei</i>,
<i>potere → potrei</i>, <i>dovere → dovrei</i>, <i>volere → vorrei</i>, <i>venire → verrei</i>, <i>bere → berrei</i>, <i>fare → farei</i>.</p>
<p><b>Verwendung:</b></p>
<table>
<tr><td>Höflichkeit</td><td><i>Vorrei un caffè.</i> · <i>Potrebbe aiutarmi?</i></td></tr>
<tr><td>Wunsch</td><td><i>Mi piacerebbe visitare la Sicilia.</i></td></tr>
<tr><td>Rat</td><td><i>Dovresti dormire di più.</i></td></tr>
<tr><td>Unbestätigte Meldung</td><td><i>Secondo i giornali, il ministro sarebbe malato.</i></td></tr>
</table>
<div class="tip">💡 Achtung auf ein oder zwei m: <i>parleremo</i> (wir werden sprechen, Futur) – <i>parleremmo</i> (wir würden sprechen).</div>`,
  ex: [
    { t: 'c', l: 3, q: 'Io ___ un caffè, per favore. (volere)', o: ['vorrei', 'volerei', 'vorrebbe', 'vorrò'], e: 'volere hat den Stamm vorr-: vorrei.' },
    { t: 'c', l: 3, q: '___ aprire la finestra, per favore? (Lei, potere)', o: ['Potrebbe', 'Potresti', 'Poterebbe', 'Potrei'], e: 'Höflichkeitsform Lei = 3. Person: potrebbe.' },
    { t: 'c', q: 'Sei stanco: ___ andare a letto presto. (dovere)', o: ['dovresti', 'dovrei', 'doveresti', 'dovrebbero'], e: 'Rat an tu: dovresti.' },
    { t: 'c', q: 'Mi ___ visitare la Sicilia.', o: ['piacerebbe', 'piacerei', 'piacerebbero', 'piacerebbi'], e: 'Subjekt ist „visitare la Sicilia“ → 3. Person Singular: mi piacerebbe.' },
    { t: 'c', q: 'Al tuo posto io non lo ___. (fare)', o: ['farei', 'faresti', 'farò', 'facerei'], e: 'An deiner Stelle würde ich … → farei.' },
    { t: 'c', s: 'Wie sagt man …', q: 'Könntest du mir helfen?', o: ['Potresti aiutarmi?', 'Potrebbe aiutarmi?', 'Potrei aiutarti?', 'Puoi aiutarti?'], e: 'du → potresti. Potrebbe wäre die Sie-Form.' },
    { t: 'c', l: 5, q: 'Noi ___ volentieri, ma non abbiamo tempo. (venire)', o: ['verremmo', 'veniremmo', 'verremo', 'verreste'], e: 'verremmo (mm) = wir würden kommen; verremo = wir werden kommen.' },
    { t: 't', l: 3, q: "Mi ___ un bicchiere d'acqua? (tu, dare)", a: 'daresti' },
    { t: 't', q: 'Loro ___ comprare una casa al mare. (volere)', a: 'vorrebbero' },
    { t: 't', q: 'Con più soldi, noi ___ in Australia. (andare)', a: 'andremmo', e: 'andare → andr-: andremmo.' },
    { t: 't', q: 'Che cosa ___ al mio posto? (voi, fare)', a: 'fareste' },
    { t: 't', l: 5, q: 'Io ___ volentieri una birra. (bere)', a: 'berrei', e: 'bere → berr-: berrei.' },
    { t: 't', l: 5, q: 'Secondo la polizia, il ladro ___ ancora in città. (essere)', a: 'sarebbe', e: 'Unbestätigte Meldung → Condizionale.' },
    { t: 'o', l: 3, de: 'Ich hätte gern ein Glas Wein.', a: 'Vorrei un bicchiere di vino', x: ['voglio'] },
    { t: 'o', de: 'Du solltest mehr schlafen.', a: 'Dovresti dormire di più', x: ['dovrei'] },
    { t: 'o', l: 5, de: 'Würden Sie mir die Rechnung bringen?', a: 'Mi porterebbe il conto', x: ['porteresti'] },
  ],
},
{
  id: 'trapassato', level: 4, icon: '⏮️', title: 'Trapassato prossimo', summary: 'avevo mangiato, ero andato – Plusquamperfekt',
  html: `
<p>Das Trapassato prossimo entspricht dem deutschen <b>Plusquamperfekt</b> („ich hatte gegessen“, „ich war gegangen“).
Es beschreibt etwas, das <b>vor</b> einem anderen Ereignis in der Vergangenheit passiert ist.</p>
<p><b>Bildung:</b> Imperfetto von <i>avere</i> oder <i>essere</i> + Partizip.</p>
<table>
<tr><th></th><th>mangiare</th><th>andare</th></tr>
<tr><td>io</td><td><i>avevo mangiato</i></td><td><i>ero andato/a</i></td></tr>
<tr><td>tu</td><td><i>avevi mangiato</i></td><td><i>eri andato/a</i></td></tr>
<tr><td>lui/lei</td><td><i>aveva mangiato</i></td><td><i>era andato/a</i></td></tr>
<tr><td>noi</td><td><i>avevamo mangiato</i></td><td><i>eravamo andati/e</i></td></tr>
<tr><td>voi</td><td><i>avevate mangiato</i></td><td><i>eravate andati/e</i></td></tr>
<tr><td>loro</td><td><i>avevano mangiato</i></td><td><i>erano andati/e</i></td></tr>
</table>
<p>Die Wahl von avere/essere und die Angleichung des Partizips sind <b>wie im passato prossimo</b>.</p>
<div class="tip">💡 <i>Quando sono arrivato alla stazione, il treno era già partito.</i><br>
Erst fuhr der Zug ab (trapassato), dann kam ich an (passato prossimo). Typische Signalwörter: <i>già</i>, <i>prima</i>, <i>perché</i>, <i>quando</i>.</div>`,
  ex: [
    { t: 'c', l: 3, q: 'Quando sono arrivato alla stazione, il treno ___ già partito.', o: ['era', 'aveva', 'è', 'ha'], e: 'partire → essere; und es geschah vorher → era partito.' },
    { t: 'c', l: 3, q: 'Non avevo fame perché ___ già mangiato.', o: ['avevo', 'ero', 'ho', 'sono'], e: 'mangiare → avere; vorher → avevo mangiato.' },
    { t: 'c', q: 'Maria era stanca perché ___ tutta la notte. (lavorare)', o: ['aveva lavorato', 'era lavorata', 'ha lavorato', 'lavorerà'], e: 'Die Arbeit lag vor der Müdigkeit → trapassato mit avere.' },
    { t: 'c', q: 'Le ragazze erano ___ in Italia due volte prima di quel viaggio.', o: ['state', 'stati', 'stato', 'stata'], e: 'essere → Angleichung an le ragazze (f Pl.): state.' },
    { t: 'c', s: 'Wie sagt man …', q: 'Ich hatte den Film schon gesehen.', o: ['Avevo già visto il film.', 'Ero già visto il film.', 'Ho già visto il film.', 'Avevo già vedere il film.'] },
    { t: 'c', q: 'Giulia mi ha detto che ___ il suo lavoro.', o: ['aveva perso', 'era persa', 'avevo perso', 'avere perso'], e: 'Sie hatte die Arbeit verloren (vor dem Erzählen): aveva perso.' },
    { t: 'c', l: 5, q: "Non sono andato al cinema perché quel film l'___ già visto.", o: ['avevo', 'ero', 'avrò', 'avendo'], e: "l'avevo visto = ich hatte ihn schon gesehen." },
    { t: 'c', l: 5, q: 'Dopo che gli ospiti ___, abbiamo lavato i piatti.', o: ['erano andati via', 'avevano andati via', 'andavano via', 'saranno andati via'], e: 'andare → essere; vorher → erano andati via.' },
    { t: 't', l: 3, q: 'Avevamo già ___ quando è arrivato Paolo. (mangiare)', a: 'mangiato' },
    { t: 't', q: "Ero contento perché ___ l'esame. (io, superare)", a: 'avevo superato' },
    { t: 't', q: 'Marco era nervoso perché non ___ abbastanza. (dormire)', a: 'aveva dormito' },
    { t: 't', q: 'Quando le ho telefonato, Sara ___ già uscita. (essere)', a: 'era' },
    { t: 't', l: 5, q: 'I bambini erano felici perché ___ al mare. (andare)', a: 'erano andati', e: 'andare → essere; i bambini → andati.' },
    { t: 'o', l: 3, de: 'Wir hatten schon gegessen.', a: 'Avevamo già mangiato', x: ['eravamo'] },
    { t: 'o', de: 'Ich hatte die Schlüssel vergessen.', a: 'Avevo dimenticato le chiavi', x: ['ero'] },
    { t: 'o', l: 5, de: 'Sie war noch nie in Rom gewesen.', a: 'Non era mai stata a Roma', x: ['aveva', 'stato'] },
  ],
},
{
  id: 'congiuntivo', level: 5, icon: '💭', title: 'Congiuntivo presente', summary: 'Penso che sia … – Meinung, Wunsch, Gefühl',
  html: `
<p>Der Congiuntivo ist die Möglichkeitsform. Er steht in Nebensätzen mit <b>che</b>, wenn der Hauptsatz
eine <b>Meinung, einen Wunsch, ein Gefühl oder eine Unsicherheit</b> ausdrückt.</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th><th>capire</th></tr>
<tr><td>io/tu/lui</td><td>parl<b>i</b></td><td>prend<b>a</b></td><td>dorm<b>a</b></td><td>cap<b>isca</b></td></tr>
<tr><td>noi</td><td>parl<b>iamo</b></td><td>prend<b>iamo</b></td><td>dorm<b>iamo</b></td><td>cap<b>iamo</b></td></tr>
<tr><td>voi</td><td>parl<b>iate</b></td><td>prend<b>iate</b></td><td>dorm<b>iate</b></td><td>cap<b>iate</b></td></tr>
<tr><td>loro</td><td>parl<b>ino</b></td><td>prend<b>ano</b></td><td>dorm<b>ano</b></td><td>cap<b>iscano</b></td></tr>
</table>
<p><b>Unregelmäßig:</b> <i>essere → sia</i>, <i>avere → abbia</i>, <i>andare → vada</i>, <i>fare → faccia</i>, <i>potere → possa</i>,
<i>volere → voglia</i>, <i>dovere → debba</i>, <i>venire → venga</i>, <i>dire → dica</i>, <i>stare → stia</i>, <i>sapere → sappia</i>.</p>
<p><b>Auslöser:</b></p>
<table>
<tr><td>Meinung</td><td><i>Penso che</i>, <i>credo che</i>, <i>mi sembra che</i></td></tr>
<tr><td>Wunsch</td><td><i>Voglio che</i>, <i>spero che</i></td></tr>
<tr><td>Gefühl</td><td><i>Sono contento che</i>, <i>ho paura che</i></td></tr>
<tr><td>Unpersönlich</td><td><i>È importante che</i>, <i>bisogna che</i>, <i>è possibile che</i></td></tr>
<tr><td>Konjunktionen</td><td><i>benché</i>, <i>sebbene</i>, <i>affinché</i>, <i>prima che</i>, <i>purché</i></td></tr>
</table>
<div class="tip">💡 Bei Gewissheit steht der Indikativ: <i>So che è vero.</i> · <i>È chiaro che ha ragione.</i><br>
Gleiches Subjekt → <b>di + Infinitiv</b>: <i>Penso di avere ragione.</i> (nicht: Penso che io abbia …)</div>`,
  ex: [
    { t: 'c', l: 4, q: 'Penso che Marco ___ ragione.', o: ['abbia', 'abbi', 'abbiano', 'avere'], e: 'penso che → congiuntivo: lui abbia.' },
    { t: 'c', l: 4, q: 'È importante che tu ___ attenzione.', o: ['faccia', 'fai', 'facciate', 'fare'], e: 'è importante che → congiuntivo: tu faccia.' },
    { t: 'c', l: 4, q: 'Spero che voi ___ bene.', o: ['stiate', 'state', 'stiamo', 'stanno'], e: 'spero che → congiuntivo: voi stiate.' },
    { t: 'c', q: 'So che Luca ___ a Roma.', o: ['abita', 'abiti', 'abitasse', 'abitino'], e: 'sapere drückt Gewissheit aus → Indikativ: abita.' },
    { t: 'c', q: 'Benché ___ stanco, continua a lavorare.', o: ['sia', 'è', 'fosse', 'sarà'], e: 'benché verlangt immer den Congiuntivo; Hauptsatz im Präsens → sia.' },
    { t: 'c', q: 'Credo che loro ___ domani.', o: ['partano', 'partono', 'partino', 'parteno'], e: 'partire → che loro partano.' },
    { t: 'c', s: 'Gleiches Subjekt: Ich glaube, dass ich recht habe.', q: 'Penso ___ ragione.', o: ['di avere', 'a avere', 'che ho', 'avere'], e: 'Gleiches Subjekt → di + Infinitiv.' },
    { t: 'c', q: 'Ti presto i soldi purché me li ___ presto.', o: ['restituisca', 'restituisci', 'restituirai', 'restituissi'], e: 'purché (vorausgesetzt dass) → congiuntivo: tu restituisca.' },
    { t: 't', l: 4, q: 'Voglio che tu ___ la verità. (dire)', a: 'dica' },
    { t: 't', l: 4, q: 'È possibile che domani ___. (piovere)', a: 'piova' },
    { t: 't', q: 'Sono contento che voi ___ qui. (essere)', a: 'siate' },
    { t: 't', q: 'Bisogna che noi ___ presto. (partire)', a: 'partiamo' },
    { t: 't', q: 'Non credo che lui ___ venire. (potere)', a: 'possa' },
    { t: 't', q: 'Lo spiego di nuovo affinché tutti ___. (capire)', a: 'capiscano', e: 'affinché → congiuntivo; capire mit -isc-: capiscano.' },
    { t: 'o', l: 4, de: 'Ich glaube, dass er krank ist.', a: 'Credo che sia malato', x: ['è'] },
    { t: 'o', de: 'Ich hoffe, dass du kommst.', a: 'Spero che tu venga', x: ['vieni'] },
  ],
},
{
  id: 'congiuntivo-imperfetto', level: 5, icon: '🔮', title: 'Congiuntivo imperfetto & Bedingungssätze', summary: 'Se avessi tempo, verrei.',
  html: `
<p>Der Congiuntivo imperfetto wird aus dem Imperfetto-Stamm gebildet und ist sehr regelmäßig:</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th><th>essere</th></tr>
<tr><td>io</td><td>parl<b>assi</b></td><td>prend<b>essi</b></td><td>dorm<b>issi</b></td><td><i>fossi</i></td></tr>
<tr><td>tu</td><td>parl<b>assi</b></td><td>prend<b>essi</b></td><td>dorm<b>issi</b></td><td><i>fossi</i></td></tr>
<tr><td>lui/lei</td><td>parl<b>asse</b></td><td>prend<b>esse</b></td><td>dorm<b>isse</b></td><td><i>fosse</i></td></tr>
<tr><td>noi</td><td>parl<b>assimo</b></td><td>prend<b>essimo</b></td><td>dorm<b>issimo</b></td><td><i>fossimo</i></td></tr>
<tr><td>voi</td><td>parl<b>aste</b></td><td>prend<b>este</b></td><td>dorm<b>iste</b></td><td><i>foste</i></td></tr>
<tr><td>loro</td><td>parl<b>assero</b></td><td>prend<b>essero</b></td><td>dorm<b>issero</b></td><td><i>fossero</i></td></tr>
</table>
<p>Weitere: <i>fare → facessi</i>, <i>dire → dicessi</i>, <i>bere → bevessi</i>, <i>dare → dessi</i>, <i>stare → stessi</i>.
Er steht nach einem Hauptsatz in der Vergangenheit oder im Condizionale: <i>Pensavo che fosse vero.</i> · <i>Vorrei che tu venissi.</i></p>
<p><b>Bedingungssätze (periodo ipotetico):</b></p>
<table>
<tr><th>Typ</th><th>se-Satz</th><th>Hauptsatz</th></tr>
<tr><td>real</td><td><i>Se piove,</i></td><td><i>resto a casa.</i></td></tr>
<tr><td>möglich / irreal</td><td><i>Se avessi tempo,</i> (cong. imperfetto)</td><td><i>verrei.</i> (condizionale)</td></tr>
<tr><td>Vergangenheit</td><td><i>Se avessi saputo,</i> (cong. trapassato)</td><td><i>sarei venuto.</i> (condizionale passato)</td></tr>
</table>
<p>Congiuntivo trapassato = <i>avessi / fossi</i> + Partizip. Condizionale passato = <i>avrei / sarei</i> + Partizip.</p>
<div class="tip">💡 Nach <b>se</b> steht <b>nie</b> das Condizionale! Falsch: <i>Se avrei …</i> – richtig: <i>Se avessi …</i></div>`,
  ex: [
    { t: 'c', l: 4, q: 'Se ___ tempo, verrei con voi.', o: ['avessi', 'avrei', 'avevo', 'abbia'], e: 'Nach se → congiuntivo imperfetto: avessi.' },
    { t: 'c', l: 4, q: 'Se fossi ricco, ___ una villa.', o: ['comprerei', 'comprassi', 'compro', 'comprerò'], e: 'Hauptsatz → condizionale: comprerei.' },
    { t: 'c', l: 4, q: 'Se tu ___ più attento, non faresti errori.', o: ['fossi', 'saresti', 'eri', 'sia'], e: 'se + congiuntivo imperfetto: fossi.' },
    { t: 'c', q: 'Pensavo che Marco ___ italiano.', o: ['fosse', 'sia', 'fossi', 'è'], e: 'Hauptsatz in der Vergangenheit → congiuntivo imperfetto: fosse.' },
    { t: 'c', q: 'Vorrei che tu ___ con me.', o: ['venissi', 'venga', 'verresti', 'vieni'], e: 'Nach vorrei che → congiuntivo imperfetto.' },
    { t: 'c', q: 'Se ___ saputo, sarei venuto prima.', o: ['avessi', 'avrei', 'fossi', 'avevo'], e: 'Vergangenheit: se + congiuntivo trapassato (avessi saputo).' },
    { t: 'c', q: 'Se avessimo preso il treno delle otto, ___ in tempo.', o: ['saremmo arrivati', 'saremmo arrivato', 'avremmo arrivati', 'fossimo arrivati'], e: 'Condizionale passato: arrivare → essere, noi → arrivati.' },
    { t: 'c', s: 'Wie sagt man …', q: 'Wenn ich du wäre, würde ich das nicht machen.', o: ['Se fossi in te, non lo farei.', 'Se sarei in te, non lo farei.', 'Se ero in te, non lo farei.', 'Se fossi in te, non lo facessi.'] },
    { t: 't', l: 4, q: 'Se io ___ le ali, volerei. (avere)', a: 'avessi' },
    { t: 't', q: 'Se noi ___ in Italia, parleremmo italiano ogni giorno. (vivere)', a: 'vivessimo' },
    { t: 't', q: 'Era necessario che voi ___ subito. (partire)', a: 'partiste' },
    { t: 't', q: 'Se loro ___ di più, guadagnerebbero di più. (lavorare)', a: 'lavorassero' },
    { t: 't', q: 'Se me lo ___, ti aiuterei. (tu, chiedere)', a: 'chiedessi' },
    { t: 't', q: "Se avessi studiato, ___ l'esame. (superare, condizionale passato)", a: 'avrei superato' },
    { t: 'o', l: 4, de: 'Wenn ich Zeit hätte, würde ich kommen.', a: ['Se avessi tempo verrei', 'Verrei se avessi tempo'], x: ['avrei'] },
    { t: 'o', de: 'Wenn ich es gewusst hätte, wäre ich gekommen.', a: ["Se l'avessi saputo sarei venuto", 'Se lo avessi saputo sarei venuto', "Sarei venuto se l'avessi saputo"], x: ['avrei', 'fossi'] },
  ],
},
{
  id: 'passato-remoto', level: 5, icon: '📜', title: 'Passato remoto', summary: 'fu, ebbe, fece, disse – die Erzählzeit',
  html: `
<p>Das Passato remoto ist die Zeit der <b>Literatur, Märchen und Geschichtsbücher</b>. Es beschreibt abgeschlossene Ereignisse
in ferner Vergangenheit. Im Norden Italiens spricht man es kaum, im Süden hört man es auch im Alltag.
Für dich ist vor allem wichtig: <b>erkennen</b>.</p>
<table>
<tr><th></th><th>parlare</th><th>credere</th><th>dormire</th></tr>
<tr><td>io</td><td>parl<b>ai</b></td><td>cred<b>ei</b> / cred<b>etti</b></td><td>dorm<b>ii</b></td></tr>
<tr><td>tu</td><td>parl<b>asti</b></td><td>cred<b>esti</b></td><td>dorm<b>isti</b></td></tr>
<tr><td>lui/lei</td><td>parl<b>ò</b></td><td>cred<b>é</b> / cred<b>ette</b></td><td>dorm<b>ì</b></td></tr>
<tr><td>noi</td><td>parl<b>ammo</b></td><td>cred<b>emmo</b></td><td>dorm<b>immo</b></td></tr>
<tr><td>voi</td><td>parl<b>aste</b></td><td>cred<b>este</b></td><td>dorm<b>iste</b></td></tr>
<tr><td>loro</td><td>parl<b>arono</b></td><td>cred<b>erono</b> / cred<b>ettero</b></td><td>dorm<b>irono</b></td></tr>
</table>
<p><b>Die wichtigsten unregelmäßigen Formen</b> (3. Person Singular / Plural):</p>
<table>
<tr><td>essere</td><td><i>fu</i> – <i>furono</i></td><td>avere</td><td><i>ebbe</i> – <i>ebbero</i></td></tr>
<tr><td>fare</td><td><i>fece</i> – <i>fecero</i></td><td>dire</td><td><i>disse</i> – <i>dissero</i></td></tr>
<tr><td>venire</td><td><i>venne</i> – <i>vennero</i></td><td>vedere</td><td><i>vide</i> – <i>videro</i></td></tr>
<tr><td>nascere</td><td><i>nacque</i></td><td>prendere</td><td><i>prese</i></td></tr>
<tr><td>scrivere</td><td><i>scrisse</i></td><td>vivere</td><td><i>visse</i></td></tr>
</table>
<div class="tip">💡 Märchenschluss: <i>E vissero felici e contenti.</i> = Und sie lebten glücklich bis ans Ende ihrer Tage.<br>
Wie im passato prossimo gilt: Beschreibungen und Hintergrund stehen im <b>Imperfetto</b> – <i>C'era una volta un re che aveva tre figlie.</i></div>`,
  ex: [
    { t: 'c', l: 4, q: 'Dante ___ a Firenze nel 1265. (nascere)', o: ['nacque', 'nascé', 'nasceva', 'nacqui'], e: 'nascere → nacque (3. Person Singular).' },
    { t: 'c', l: 4, q: 'Garibaldi ___ in Sicilia nel 1860. (arrivare)', o: ['arrivò', 'arrivo', 'arrivà', 'arrivé'], e: '-are-Verben: 3. Person Singular auf -ò.' },
    { t: 'c', l: 4, s: 'Wie lautet der Infinitiv?', q: 'fu', o: ['essere', 'fare', 'fuggire', 'avere'], e: 'fu = war (essere).' },
    { t: 'c', l: 4, s: 'Wie lautet der Infinitiv?', q: 'ebbe', o: ['avere', 'essere', 'bere', 'andare'], e: 'ebbe = hatte (avere).' },
    { t: 'c', l: 4, s: 'Wie lautet der Infinitiv?', q: 'fece', o: ['fare', 'finire', 'fingere', 'dire'], e: 'fece = machte (fare).' },
    { t: 'c', s: 'Wie lautet der Infinitiv?', q: 'disse', o: ['dire', 'dare', 'discutere', 'dovere'], e: 'disse = sagte (dire). discutere → discusse.' },
    { t: 'c', s: 'Wie lautet der Infinitiv?', q: 'venne', o: ['venire', 'vendere', 'vedere', 'volere'], e: 'venne = kam (venire). vedere → vide, volere → volle.' },
    { t: 'c', q: 'Il re ___ di partire subito. (decidere)', o: ['decise', 'decidé', 'decisse', 'decisi'], e: 'decidere → decise; decisi wäre die io-Form.' },
    { t: 'c', q: 'Quando lo vide, Lucia ___ a piangere. (cominciare)', o: ['cominciò', 'cominciai', 'cominciarono', 'comincia'], e: 'Lucia = 3. Person Singular: cominciò.' },
    { t: 't', l: 4, q: "Colombo ___ l'America nel 1492. (scoprire)", a: 'scoprì' },
    { t: 't', q: 'Quel giorno noi ___ a casa presto. (tornare)', a: 'tornammo' },
    { t: 't', q: 'I soldati ___ tutta la notte. (combattere)', a: ['combatterono', 'combattettero'] },
    { t: 't', q: "Napoleone ___ a Sant'Elena nel 1821. (morire)", a: 'morì' },
    { t: 't', q: 'Gli ospiti ___ tardi. (venire)', a: 'vennero' },
    { t: 'o', l: 4, de: 'Er sagte nichts.', a: 'Non disse niente', x: ['dice'] },
    { t: 'o', de: 'Und sie lebten glücklich und zufrieden.', a: 'E vissero felici e contenti', x: ['vivevano'] },
  ],
},
{
  id: 'passivo', level: 5, icon: '🔄', title: 'Passiv & si impersonale', summary: 'è stato costruito, si vendono case',
  html: `
<p><b>Passiv mit essere</b> + Partizip (das Partizip richtet sich nach dem Subjekt). Der Urheber wird mit <b>da</b> angeschlossen:</p>
<table>
<tr><td><i>Il libro è scritto da Umberto Eco.</i></td><td>Präsens</td></tr>
<tr><td><i>La casa è stata costruita nel 1900.</i></td><td>passato prossimo</td></tr>
<tr><td><i>Il ponte fu costruito dai Romani.</i></td><td>passato remoto</td></tr>
</table>
<p><b>Passiv mit venire</b> – nur in einfachen Zeiten, betont den Vorgang: <i>Il museo viene visitato da molti turisti.</i> · <i>Il pacco verrà consegnato domani.</i></p>
<p><b>andare</b> + Partizip = „muss … werden“: <i>Questo lavoro va fatto subito.</i></p>
<p><b>si impersonale</b> = „man“: <i>In Italia si mangia bene.</i> Mit Adjektiv steht die Pluralform: <i>Quando si è stanchi …</i></p>
<p><b>si passivante:</b> Mit einem Objekt richtet sich das Verb nach diesem:</p>
<table>
<tr><td><i>Si vende la casa.</i></td><td>Singular</td></tr>
<tr><td><i>Si vendono case.</i></td><td>Plural</td></tr>
<tr><td><i>Si sono vendute molte case.</i></td><td>zusammengesetzte Zeit mit essere</td></tr>
</table>
<div class="tip">💡 Auf Schildern liest du ständig: <i>Si affitta</i> (zu vermieten), <i>Vendesi</i> (zu verkaufen), <i>Si parla inglese</i> (Hier spricht man Englisch).</div>`,
  ex: [
    { t: 'c', l: 4, q: 'La Divina Commedia ___ scritta da Dante.', o: ['è stata', 'ha stata', 'ha', 'è stato'], e: 'Passiv: essere + Partizip; la Divina Commedia → stata, scritta.' },
    { t: 'c', l: 4, q: 'In Italia ___ molta pasta.', o: ['si mangia', 'si mangiano', 'mangia si', 'si mangiare'], e: 'molta pasta ist Singular → si mangia.' },
    { t: 'c', l: 4, q: 'Le lettere ___ spedite ieri.', o: ['sono state', 'sono stati', 'hanno state', 'hanno stati'], e: 'Passiv mit essere; le lettere (f Pl.) → state.' },
    { t: 'c', l: 4, q: 'Il pacco ___ consegnato domani.', o: ['verrà', 'avrà', 'farà', 'ha'], e: 'Passiv mit venire: verrà consegnato.' },
    { t: 'c', q: 'In questo negozio ___ libri usati.', o: ['si vendono', 'si vende', 'si venduti', 'vendono si'], e: 'libri ist Plural → si vendono.' },
    { t: 'c', q: 'Il ponte ___ costruito nel 1950.', o: ['fu', 'ebbe', 'avesse', 'fece'], e: 'Passiv im passato remoto: fu costruito.' },
    { t: 'c', s: 'Diese Arbeit muss bis Freitag erledigt werden.', q: 'Questo lavoro ___ fatto entro venerdì.', o: ['va', 'ha', 'sta', 'fa'], e: 'andare + Partizip = muss … werden.' },
    { t: 'c', q: 'Quando si è ___, si lavora male.', o: ['stanchi', 'stanco', 'stanchezza'], e: 'si impersonale + Adjektiv → männlich Plural: stanchi.' },
    { t: 'c', q: 'Ieri ___ molte case in questa zona.', o: ['si sono vendute', 'si è venduto', 'si hanno vendute', 'si sono venduti'], e: 'si passivante mit essere; Angleichung an case (f Pl.).' },
    { t: 't', l: 4, q: 'Il museo ___ visitato da migliaia di turisti ogni anno. (venire)', a: 'viene' },
    { t: 't', l: 4, q: 'Come ___ dice „Danke“ in italiano? (man)', a: 'si' },
    { t: 't', q: 'Le finestre sono state ___ dal vento. (rompere)', a: 'rotte', e: 'rompere → rotto; le finestre → rotte.' },
    { t: 't', q: 'In questo ristorante ___ ottimi vini. (si + servire)', a: 'si servono' },
    { t: 't', q: 'La riunione ___ rimandata a lunedì. (essere, passato prossimo)', a: 'è stata' },
    { t: 'o', l: 4, de: 'Das Haus wurde 1900 gebaut.', a: ['La casa è stata costruita nel 1900', 'La casa fu costruita nel 1900'], x: ['ha'] },
    { t: 'o', de: 'Hier spricht man Italienisch.', a: ['Qui si parla italiano', 'Si parla italiano qui'], x: ['parlano'] },
  ],
},
);
