export const home=`<h2>Schicksalsmatrix nach Geburtsdatum berechnen</h2>
<p>Du hast schon eine Matrix und möchtest die Zahlen prüfen? Vergleiche zuerst die drei äußeren Punkte für Tag, Monat und Jahr. Schon die erste Zahl über 22 kann dazu führen, dass zwei Rechner verschiedene Ergebnisse anzeigen.</p>
<h3>Beispiel für den 23. Juni 1992</h3>
<p>Der Juni zählt als 6. Die Ziffern des Jahres ergeben 1 + 9 + 9 + 2 = 21. Beim Tag unterscheiden sich die Rechenwege.</p>
<ul><li><strong>Quersumme wie in diesem Rechner</strong> · Aus 23 wird 2 + 3 = 5. Die Basis ist 5 + 6 + 21 = 32 → 5. Für die Mitte ergibt sich 32 + 5 = 37 → 10.</li>
<li><strong>22 abziehen</strong> · Aus 23 wird 1. Die Basis ist 1 + 6 + 21 = 28 → 6. Für die Mitte ergibt sich 28 + 6 = 34 → 12.</li></ul>
<p>Öffne nach der Berechnung „Rechenwege vergleichen“. Dort siehst du, wo sich die Werte für dein Datum zum ersten Mal unterscheiden. Für die <a href="/de/lesen/#linien">Deutung deiner Linien</a> gilt hier durchgehend die Quersumme.</p>`;
export const guide=`<h2 id="linien">Schicksalsmatrix deuten, wenn die Mitte gleich bleibt</h2>
<p>Vergleiche den 23. Juni 1992 mit dem 29. Juli 1994. Beide Male steht die <a href="/de/zahlen-bedeutung/#a10">10</a> in der Mitte. Auch der <a href="/de/karmischer-schweif/">karmische Schweif</a> ist mit 15 → 20 → 5 gleich. Warum steht am Herz einmal die 7 und einmal die 18?</p>
<p>Schau nach rechts zum Jahr. Für 1992 ergibt sich 21. Zusammen mit der Mitte erhältst du 21 + 10 = 31 → 4 als Start der Geldlinie. Von dort kommst du mit 4 + 15 = 19 zum Ausgleich. Am Herz steht 15 + 19 = 34 → 7, am Geldpunkt 4 + 19 = 23 → 5.</p>
<p>Für 1994 ergibt sich 23 → 5. Beide Linien beginnen bei 15, treffen sich bei 30 → 3 und haben in der Mitte jeweils die 18.</p>
<h3>Ein gemeinsamer Urlaub als Beispiel</h3>
<p>Bei der 7 am Herz könntest du fragen, wer das Reiseziel festlegt. Die 5 am Geldpunkt lenkt den Blick auf Familienregeln. Wer hat dir beigebracht, was ein Urlaub kosten darf? Bei der 18 geht es um offene Fragen. Habt ihr euch wirklich auf einen Ort geeinigt? Sind die Nebenkosten im Mietpreis enthalten?</p>`;
export function germanQuestions(moon){
 return [null,null,null,
 ['Welche kleine Geste hat dir zuletzt gezeigt, dass jemand an dich denkt?', 'Wie viel Zeit für die Betreuung nach dem Kauf hast du im Preis berücksichtigt?'],
 ['Welche Abmachung erleichtert euch den Alltag zu Hause?', 'Ab welchem Betrag besprecht ihr gemeinsame Ausgaben vorher?'],
 ['Welches Familienritual würdest du gerne weiterführen?', 'Welche Regel über Geld hast du von zu Hause übernommen?'],
 ['Wie entscheidet ihr, wenn ihr beide den freien Tag anders verbringen wollt?', 'Welchen von zwei geplanten Käufen könntest du leichter verschieben?'],
 ['Wer hat das Ziel eurer letzten Reise ausgesucht?', 'An welchem Ergebnis würdest du erkennen, dass sich der Kurs gelohnt hat?'],
 ['Wer denkt an die Termine und wer übernimmt die Fahrten?', 'Wie teilt ihr die Miete auf, wenn die Zimmer unterschiedlich groß sind?'],
 ['Wie sagst du, wann du nach einer Pause weiterreden möchtest?', 'Welche Anschaffung würdest du gerne eine Nacht überdenken?'],
 ['Bei welcher Gelegenheit beginnt immer wieder derselbe Streit?', 'Welche jährliche Rechnung überrascht dich jedes Mal aufs Neue?'],
 ['Woran merkst du im Gespräch, dass du eine Pause brauchst?', 'Wie viele zusätzliche Aufträge kannst du ohne Überstunden schaffen?'],
 ['Wie würde dein Gegenüber das letzte Missverständnis beschreiben?', 'Welche Position in deinem Angebot würdest du als Kunde hinterfragen?'],
 ['Welche Gewohnheit habt ihr nach dem Umzug abgelegt?', 'Welches Abo läuft nach dem Ende eines Projekts noch weiter?'],
 ['Wie verbindet ihr den Wunsch nach Ruhe mit dem Wunsch, Freunde zu treffen?', 'Wie unterscheiden sich eure Ausgaben im Sommer und im Winter?'],
 ['Wann hast du aus Angst vor einer Enttäuschung zugesagt?', 'Was hast du nur gekauft, um die Versandkosten zu sparen?'],
 ['Was habt ihr übereinander erfahren, als ein gemeinsamer Plan platzte?', 'Welche unerwartete Ausgabe hat die letzte Reise verteuert?'],
 ['Was könnt ihr diese Woche tun, um einem gemeinsamen Ziel näherzukommen?', 'Wie viel würde ein erster Versuch mit deiner Idee kosten?'],
 moon,
 ['Für welche Hilfe möchtest du dich heute bedanken?', 'Welche Vorarbeit ist auf deiner Rechnung kaum zu erkennen?'],
 ['Welche alte Absprache passt seit dem Jobwechsel nicht mehr?', 'Wie hat sich dein Verbrauch seit dem letzten Tarifwechsel verändert?'],
 ['Was habt ihr gemeinsam geschafft und wie habt ihr es gefeiert?', 'Welche Zahlung steht nach der Übergabe noch aus?'],
 ['Was würdet ihr gerne zusammen zum ersten Mal ausprobieren?', 'Was könntest du für ein neues Hobby zunächst ausleihen?']];
}
