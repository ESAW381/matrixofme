import {routes} from '../i18n/routes.mjs';
// Keep the English policy destinations explicit in each edition.
export const labels={
 es:['Información en inglés','Quién publica el sitio','Método de cálculo','Política editorial y correcciones','Privacidad','Ayuda con los cálculos','Matrix of Me utiliza inteligencia artificial para redactar las guías y desarrollar las calculadoras. Los ejemplos son ilustrativos.'],
 'pt-BR':['Informações em inglês','Quem publica o site','Método de cálculo','Política editorial e correções','Privacidade','Ajuda com os cálculos','A Matrix of Me usa inteligência artificial na redação dos guias e no desenvolvimento das calculadoras. Os exemplos são ilustrativos.'],
 pl:['Informacje po angielsku','O wydawcy','Metoda obliczeń','Zasady redakcyjne i poprawki','Prywatność','Pomoc w obliczeniach','Matrix of Me korzysta ze sztucznej inteligencji przy pisaniu poradników i tworzeniu kalkulatorów. Przykłady służą do nauki.'],
 tr:['İngilizce bilgiler','Yayıncı hakkında','Hesaplama yöntemi','Yayın ilkeleri ve düzeltmeler','Gizlilik','Hesaplama yardımı','Matrix of Me, rehberleri yazarken ve hesaplama araçlarını geliştirirken yapay zekâdan yararlanır. Örnekler açıklama amaçlıdır.'],
 ru:['Материалы на английском','Об издателе','Метод расчёта','Редакционные правила и исправления','Конфиденциальность','Помощь с расчётами','Matrix of Me использует искусственный интеллект при подготовке текстов и разработке калькуляторов. Примеры служат для пояснения.'],
 it:['Informazioni in inglese','Chi pubblica il sito','Metodo di calcolo','Criteri editoriali e correzioni','Privacy','Aiuto con i calcoli','Matrix of Me usa l’intelligenza artificiale per scrivere le guide e sviluppare i calcolatori. Gli esempi sono illustrativi.'],
 de:['Informationen auf Englisch','Über den Herausgeber','Rechenweg','Redaktion und Korrekturen','Datenschutz','Hilfe zur Berechnung','Matrix of Me nutzt KI beim Schreiben der Anleitungen und bei der Entwicklung der Rechner. Die Beispiele dienen der Veranschaulichung.'],
 fr:['Informations en anglais','Qui publie ce site ?','Méthode de calcul','Politique éditoriale et corrections','Confidentialité','Aide au calcul','Matrix of Me utilise l’intelligence artificielle pour rédiger les guides et développer les calculateurs. Les exemples servent à illustrer la méthode.']
};
export function publisherFooter(html,locale){
 if(locale==='en')return html;
 const [heading,...items]=labels[locale];
 const disclosure=items.pop();
 const privacy=items.splice(3,1)[0];
 const local='<a href="'+routes.switchTo('/privacy/',locale)+'">'+privacy+'</a>';
 const links=['about','method','editorial-policy','contact'].map((path,i)=>
  '<a href="/'+path+'/" hreflang="en">'+items[i]+'</a>').join('');
 const start=html.indexOf('<footer>');
 const end=html.indexOf('</footer>',start);
 const footer=html.slice(start,end);
 const split=footer.lastIndexOf('<div');
 if(start<0||end<0||split<0||!footer.slice(split).includes('/contact/'))throw Error('Check localized footer '+locale);
 return html.slice(0,start)+footer.slice(0,split).replace(/<p class="publisherNote">.*?<\/p>/,'').replace('</div>','<p class="publisherNote">'+disclosure+' <br>'+local+'</p></div>')+
  '<div class="publisherLinks"><strong>'+heading+'</strong>'+links+'</div>'+html.slice(end);
}
