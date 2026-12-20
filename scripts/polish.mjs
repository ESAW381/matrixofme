const prompts=[
 'Kto poświęca czas na przygotowanie zamówienia? Sprawdź, czy w wycenie jest też pakowanie.',
 'Ustal, kto może zatwierdzić wspólny wydatek i od jakiej kwoty potrzebna jest rozmowa.',
 'Przypomnij sobie zasadę dotyczącą pieniędzy wyniesioną z domu. Kiedy ostatnio ci pomogła?',
 'Porównaj dwa wydatki, na których ci zależy. Z którego łatwiej byłoby zrezygnować na miesiąc?',
 'Po czym poznasz, że masz już cały sprzęt potrzebny do rozpoczęcia pracy?',
 'Przy podziale kosztów wyjazdu uwzględnij też czas osoby, która zajęła się rezerwacjami.',
 'Zanim zapytasz innych o opinię, zapisz, jakie warunki zakupu są dla ciebie ważne.',
 'Który rachunek co roku cię zaskakuje, choć termin jest z góry znany?',
 'Ile zleceń udało ci się wykonać w zwykłym tygodniu, bez pracy po godzinach?',
 'Spójrz na wycenę oczami klienta. Która pozycja wymaga wyjaśnienia?',
 'Czy po zakończeniu projektu nadal płacisz za narzędzie używane tylko przy tym zleceniu?',
 'Które duże zadanie można podzielić na mniejsze etapy i rozliczać osobno?',
 'Co skłania cię do kolejnego zakupu w programie lojalnościowym? Policz, ile kosztowało zdobycie nagrody.',
 'Który koszt w twoim planie opiera się na starej cenie? Sprawdź aktualną ofertę.',
 'Wybierz jeden mały krok, który przybliża cię do wymarzonego projektu. Ile kosztuje jego wypróbowanie?',
 'Która kwota w budżecie jest tylko przypuszczeniem? Porównaj ją z ostatnim rachunkiem.',
 'Czy w podsumowaniu projektu widać wkład każdej osoby, która przy nim pracowała?',
 'Wróć do ostatniej zmiany abonamentu. Co warto dziś zmienić i dlaczego?',
 'Czy po oddaniu pracy zostało jeszcze coś do rozliczenia? Sprawdź umowę i listę płatności.',
 'Jak można przetestować nowy pomysł z użyciem rzeczy, które już masz?'
];
export function polishExamples(chart){
 const dates=new Map();
 // Use public dates only. Stop as soon as all attainable money values have examples.
 for(let year=1990;year<=1999 && dates.size<20;year++){
  for(let month=1;month<=12;month++)for(let day=1;day<=22;day++){
   const date=[year,String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
   const {Money}=chart(date).p;
   if(!dates.has(Money))dates.set(Money,date);
  }
 }
 function formula(key,date){
  const c=chart(date),{inputs,total,value}=c.trace[key];
  const terms=inputs.map(i=>typeof i==='number'?i:c.p[i]);
  return terms.join(' + ')+(terms.length>1?' = '+total:'')+(total===value?'':' → '+value);
 }
 function money(n,time){
  if(n<=2)return '<p><strong>Finanse</strong> · W tej metodzie punkt finansów nie przyjmuje wartości '+n+'. Sprawdź, czy patrzysz na środkową liczbę linii pieniędzy.</p>';
  const date=dates.get(n);
  if(!date||!prompts[n-3])throw Error('Missing Polish example '+n);
  return '<p data-position="Money"><strong>Finanse</strong> · '+time(date)+'<br>'+formula('Money',date)+'<br>'+prompts[n-3]+'</p>';
 }
 return {money,formula};
}
export const compare=`<h2 id="kolejnosc">9-9-18 czy 18-9-9? Jak sprawdzić kolejność liczb?</h2>
<p>Oba kody występują w tej metodzie. W obu przykładach środek ma wartość 9, więc sam środek nie rozstrzyga, który kod pasuje do daty. Sprawdź najniższy punkt wykresu. To ostatnia liczba ogona.</p>
<h3>7 stycznia 1999 · 9 → 9 → 18</h3>
<p>Rok daje 1 + 9 + 9 + 9 = 28 → 10. Podstawa to 7 + 1 + 10 = 18. Środek to 18 + 18 = 36 → 9. Pierwszy punkt ogona wynosi 9 + 18 = 27 → 9. Drugi obliczasz tak samo. Na końcu wpisujesz 18.</p>
<h3>16 stycznia 1999 · 18 → 9 → 9</h3>
<p>Podstawa to 16 + 1 + 10 = 27 → 9. Środek to 27 + 9 = 36 → 9. Pierwszy punkt wynosi 9 + 9 = 18, a drugi 18 + 9 = 27 → 9. Na końcu zostaje 9.</p>
<p>Wyobraź sobie, że po wysłaniu oferty przez kilka dni nie dostajesz odpowiedzi. Przy końcowej <a href="/pl/znaczenie-liczb/#a18">18</a> oddziel fakty od domysłów. Czy klient podał termin odpowiedzi? Przy końcowej <a href="/pl/znaczenie-liczb/#a9">9</a> zastanów się, ile czasu chcesz dać sobie na spokojne przemyślenie kolejnego kroku.</p>`;
export const start=`<h2 id="wynik">Jak sprawdzić wynik kalkulatora matrycy losu?</h2>
<p>Wybierz „Pokaż przykład”. Dla 29 lipca 1994 r. środek wynosi 10. Liczba 15 tuż pod nim to początek <a href="/pl/ogon-karmiczny/">ogona karmicznego</a>. Jeśli przepisujesz wynik z obrazka, zapisz osobno środek i trzy liczby poniżej.</p>
<p>W tym przykładzie zarówno serce, jak i punkt finansów mają wartość 18. Przy sercu pomyśl o rozmowie, po której nie masz pewności, co druga osoba miała na myśli. Przy finansach sprawdź, czy podana cena obejmuje dostawę. Zobacz, jak zmienia się <a href="/pl/znaczenie-liczb/#a18">znaczenie liczby 18 w różnych miejscach</a>.</p>`;
