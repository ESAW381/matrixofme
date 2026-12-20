import {labels} from './publisher.mjs';
import {routes} from '../i18n/routes.mjs';
import {readFileSync,writeFileSync} from 'node:fs';

const trust={
 en:['How it works and privacy','Your birth date stays in this browser. The calculator adds digits when a result exceeds 22. The questions are symbolic and cannot predict what will happen. A saved PDF stays on your device after you clear the form.'],
 es:['Cómo se calcula y privacidad','Tu fecha se procesa en este navegador. Si un resultado supera 22, sumamos sus cifras. La lectura es simbólica y no predice el futuro. Borrar el formulario no elimina el PDF que hayas guardado.'],
 'pt-BR':['Como funciona e privacidade','O cálculo é feito neste navegador. Se o resultado passar de 22, somamos os algarismos. A leitura é simbólica e não prevê o futuro. Limpar o formulário não apaga o PDF salvo.'],
 de:['Rechenweg und Datenschutz','Dein Geburtsdatum bleibt im Browser. Bei Zahlen über 22 bilden wir die Quersumme. Die Fragen dienen der Selbstreflexion und sagen keine Ereignisse voraus. Gespeicherte Dateien bleiben nach dem Leeren des Formulars erhalten.'],
 fr:['Calcul et confidentialité','Votre date reste dans ce navigateur. Au-delà de 22, nous additionnons les chiffres du résultat. La lecture symbolique ne prédit pas l’avenir. Effacer le formulaire ne supprime pas les fichiers enregistrés.'],
 pl:['Obliczenia i prywatność','Data urodzenia pozostaje w przeglądarce. Gdy wynik przekracza 22, dodajemy jego cyfry. Pytania służą do refleksji i nie przewidują przyszłości. Wyczyszczenie formularza nie usuwa zapisanych plików.'],
 it:['Calcolo e privacy','La data resta nel browser. Se il risultato supera 22, sommiamo le cifre. La lettura è simbolica e non prevede il futuro. Cancellare i dati dal modulo non elimina i file salvati.'],
 ru:['Расчёт и конфиденциальность','Дата остаётся в браузере. Если результат больше 22, мы складываем его цифры. Вопросы помогают обдумать свой опыт и не предсказывают будущее. Очистка формы не удаляет сохранённые файлы.'],
 tr:['Hesaplama ve gizlilik','Doğum tarihiniz tarayıcınızda kalır. Sonuç 22’yi geçerse rakamlarını toplarız. Bu sembolik yorum geleceği öngörmez. Formu temizlemek kaydettiğiniz dosyaları silmez.']
};

export function languagePicker(caption,current,menu){
 return '<details class="languagePicker"><summary><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>'+caption+' · '+current+'</summary><div>'+menu+'</div></details>';
}

export function calculatorNote(html,locale){
 const [title,body]=trust[locale];
 const method=locale==='en'?'Calculation method':labels[locale][2]+' (English)';
 const privacy=locale==='en'?'Privacy':labels[locale][4];
 const note='<details class="calculationNote"><summary>'+title+'</summary><p>'+body+'</p><p><a href="/method/" hreflang="en">'+method+'</a> · <a href="'+routes.switchTo('/privacy/',locale)+'">'+privacy+'</a></p></details>';
 return html.replace(/<details class="calculationNote">[\s\S]*?<\/details>/g,'').replace('</form>',note+'</form>');
}

// Keep classic scripts in execution order. The on-demand PDF writer stays separate.
export function homeScripts(html){
 const files=['core','frequency','questions','reading','cards','chart-paths','home','walkthrough','ui'];
 const src='<script defer src="/calculator.js"></script>';
 const removed=[];
 const stripped=html.replace(/<script defer src="\/?([\w-]+)\.js"><\/script>/g,(tag,name)=>{
  if(!files.includes(name))return tag;
  removed.push(name);return '';
 });
 if(!html.includes(src)&&removed.join()!==files.join())throw Error('Review homepage script order');
 writeFileSync('calculator.js',files.map(name=>readFileSync(name+'.js','utf8')).join('\n;\n'));
 return stripped.includes(src)?stripped:stripped.replace('</head>',src+'</head>');
}

// Load only the imports needed to enable the current calculator.
export function preloadImports(html){
 const clean=html.replace(/<link rel="modulepreload" href="\/i18n\/[\w-]+\.mjs">/g,'');
 const id=clean.match(/<script type="module" src="\/i18n\/([\w-]+)\.mjs"/)?.[1];
 const files={'pt-tools':['pt-symbols','pt-results'],'pt-love':['pt-symbols','pt-results'],'es-tools':['es-results'],edition:['matrix-view']}[id];
 if(!files)return clean;
 return clean.replace('</head>',files.map(f=>'<link rel="modulepreload" href="/i18n/'+f+'.mjs">').join('')+'</head>');
}
