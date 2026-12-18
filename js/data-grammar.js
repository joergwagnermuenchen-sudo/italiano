/*
 * Grammatik – die Lektionen stehen in js/grammar/grammar-a.js (Stufe 1–2), grammar-b.js (Stufe 3), grammar-c.js (Stufe 4–5).
 * Jede Lektion: { id, level (1–5), icon, title, summary, html, ex: [ … ] }
 * Übungstypen:
 *   t:"c"  Auswahl      – q: Frage (___ = Lücke), o: Optionen (die ERSTE ist richtig, Reihenfolge wird gemischt)
 *   t:"t"  Eintippen    – q: Satz mit ___, a: richtige Antwort(en)
 *   t:"o"  Satz bauen   – de: deutscher Satz, a: italienischer Satz (oder Liste von Varianten), x: Zusatz-Wörter zum Verwirren
 *   l: eigene Schwierigkeitsstufe der Übung (sonst die der Lektion), s: Untertitel, e: Erklärung nach dem Antworten
 * Die Lektions-ID nicht ändern: Der Fortschritt ist darunter gespeichert.
 */
const GRAMMAR = [];
