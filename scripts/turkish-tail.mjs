export const tail={
 name:'Karmik kuyruk',title:'Karmik kuyruk hesaplama ve 26 kodun anlamı',
 desc:'Doğum tarihinizle kader matrisindeki karmik kuyruğu ücretsiz hesaplayın. Üç sayıyı sırayla kontrol edin veya elinizdeki kodu girerek örneğini okuyun.',
 calculate:'Karmik kuyruğumu hesapla',orText:'Matrisiniz hazırsa doğum tarihi yerine üç sayıyı girin.',
 code:'Karmik kuyruk kodu',check:'Kodu kontrol et',list:'26 karmik kuyruk kodundan birini seçin',
 one:'Hangi davranışı fark ettiniz?',two:'Neyi yeniden değerlendirebilirsiniz?',three:'İlk adımınız ne olabilir?',
 disclaimer:'Bu yorumlar kendinize soru sormanız için sembolik örneklerdir. Geleceği ya da geçmiş yaşamları göstermez.',
 input:'1 ile 22 arasında üç sayı girin. Örneğin 15-20-5 veya 15 20 5.',
 missing:'Bu kod hesaplama yöntemimizde çıkmıyor. Merkezin altındaki üç sayıyı kontrol edin veya doğum tarihinizle hesaplayın.',
 ok:'Kod listede var. İlk sayı merkeze en yakın noktadır. Son sayı en alttaki dairedir.',
 reverse:'Girdiğiniz sıra listede yok. Aşağıda ters sıradaki geçerli kodu görüyorsunuz. İlk sayının merkezin hemen altında olduğunu kontrol edin.',
 values:'Gün, ay ve yıl değerleri sırasıyla',base:'Taban',center:'Merkez',first:'İlk sayı',second:'İkinci sayı',last:'Son sayı',
 verify:'Bu örnekte ilk sayı için merkezle tabanı toplayın. İkinci sayı için ilk sayıya tabanı ekleyin. Sonuç 22’yi aşarsa rakamlarını toplayın.',
 article:`<h2>Kader matrisinde karmik kuyruk nerede?</h2>
<p>Matrisin merkezinden aşağı doğru düz bir çizgi izleyin. Merkezdeki sayıyı atlayın. Hemen altındaki iki daireyi ve en alttaki büyük daireyi okuyun. İlk daire aynı zamanda aşk çizgisinin başlangıcıdır. Kuyruğu okurken kalp simgesine doğru dönmeyin.</p>
<h2>15-20-5 karmik kuyruğu nasıl hesaplanır?</h2>
<p>29 Temmuz 1994 tarihini deneyin. Gün 2 + 9 = 11, ay 7, yıl ise 1 + 9 + 9 + 4 = 23 → 5 olur. Yalnızca 22’yi aşan sonuçların rakamlarını topluyoruz.</p>
<ol><li>Taban için 11 + 7 + 5 = 23 → 5 bulunur.</li><li>Merkez için tabanı da ekleyin. 11 + 7 + 5 + 5 = 28 → 10.</li><li>Merkezin altındaki ilk sayı 10 + 5 = 15, ikinci sayı 15 + 5 = 20 olur. En alta tabandaki 5’i yazın.</li></ol>
<p>Bir arkadaşınız her cuma vardiyasını değiştirmenizi istiyor. <a href="/tr/sayilarin-anlamlari/#a15">15</a> için sizi her seferinde evet demeye iten duyguyu düşünün. <a href="/tr/sayilarin-anlamlari/#a20">20</a> için son üç cuma ne olduğunu hatırlayın. <a href="/tr/sayilarin-anlamlari/#a5">5</a> için «İyi bir arkadaş her zaman yardım eder» kuralını gözden geçirin. Hangi cuma gerçekten müsaitsiniz?</p>
<h2>9-9-18 ile 18-9-9 aynı anlama mı gelir?</h2>
<p>İki kod da geçerlidir. En alttaki dairede 18 varsa 9-9-18, 9 varsa bu iki seçenekten 18-9-9 doğru sıradır. Yalnızca sayılara bakarak hangi yönden başladığınızı bilemeyiz. Emin değilseniz <a href="/tr/">kader matrisinizi hesaplayın</a> ve tabanı kontrol edin.</p>
<h2>Neden yalnızca 26 kod var?</h2>
<p>Üç sayı birbirine bağlıdır. Gün, ay ve yıl değerlerinin toplamı 3 ile 56 arasındadır. Bu toplamların her birine aynı işlemleri uyguladığımızda bazıları aynı üçlüyü verir. Bu yöntemde 26 farklı sonuç kalır. <a href="/tr/nasil-okunur/">Matrisi okuma rehberinde</a> diğer çizgilerin nasıl ayrıldığını görebilirsiniz.</p>`
};
export const situations={
 '3-7-22':'Birine yardım etmeden önce hangi işi kendi başına denemek istediğini sorun.',
 '3-13-10':'Çocuğunuz artık çantasını kendi hazırlıyorsa sabah rutininizden hangi adımı çıkarabilirsiniz?',
 '3-22-19':'Yeni bir işe başlayan arkadaşınıza destek olurken ilk başarısını kendisinin anlatmasına fırsat verin.',
 '6-5-17':'Meslek seçerken ailenizin önerilerini bir kenara yazın. Sizin merak ettiğiniz alan hangisi?',
 '6-8-20':'Ortak tatil kararını gözden geçirin. En uzun yolu kimin gideceğini hesaba kattınız mı?',
 '6-14-8':'Hafta sonu ziyaretlerini sırayla yapıyorsunuz. Yolculuk sürelerini de sayınca paylaşım hâlâ adil mi?',
 '6-17-11':'Birlikte koşmaya karar verdiniz. Yoğun bir haftada ikinizin de sürdürebileceği en kısa antrenman nedir?',
 '6-20-14':'Yeni çalışma saatlerinize göre akşam yemeği planını bir haftalığına değiştirip sonucu konuşun.',
 '9-3-21':'Tek başınıza hazırladığınız bir taslağı bitirmek için kimden tek bir konuda yardım isteyebilirsiniz?',
 '9-9-18':'Bir mesajı defalarca okuyorsanız metinde yazanlarla kendi tahminlerinizi iki ayrı sütuna yazın.',
 '9-12-3':'Bir tartışmadan sonra konuyu karşı tarafın gözünden düşünün. Hangi küçük yardım işini kolaylaştırır?',
 '9-15-6':'Evde kalmayı alışkanlık hâline getirdiyseniz bu hafta hangi buluşmaya gerçekten katılmak istersiniz?',
 '9-18-9':'Gece aklınıza takılan soruyu yazın. Sabah yeniden baktığınızda elinizde hangi yeni bilgi var?',
 '12-16-4':'Toplantı yeri son anda değişti. Bir sonraki buluşmada adresi kim, ne zaman doğrulayacak?',
 '12-19-7':'Ekip kararsız kaldığında gözlemlediğiniz bir ayrıntıyı paylaşın ve ilk adımı birlikte seçin.',
 '15-5-8':'Her bayram aynı kişi yemek yapıyor. Bu yıl alışverişi ve bulaşığı kim üstlenecek?',
 '15-8-11':'Birinin yerine nöbet tutmadan önce son ay kaç kez yer değiştirdiğinizi kontrol edin.',
 '15-20-5':'Son üç yardım isteğini hatırlayın. Hangi isteğe yalnızca ayıp olmasın diye evet dediniz?',
 '18-3-12':'Bir yakınınız sessiz kaldığında onun adına plan yapmadan önce neye ihtiyacı olduğunu sorun.',
 '18-6-6':'İki seçenek arasında kaldığınızda başkalarına danışmadan önce kendi tercihinizi yazın.',
 '18-6-15':'Aynı kararı kaç kişiye sordunuz? Yeni bir görüşün hangi eksik bilgiyi tamamlayacağını belirleyin.',
 '18-9-9':'Kısa bir cevabın anlamından emin değilseniz biraz bekleyin. Sonra doğrudan sorabileceğiniz tek bir soru seçin.',
 '21-4-10':'Her teslimden sonra aynı dosya kayboluyorsa ekipçe ortak bir klasör adı belirleyin.',
 '21-7-13':'Proje teslim edildi. Yeni bir düzeltmeye başlamadan önce hangi ölçüte göre işi bitmiş saydığınızı kontrol edin.',
 '21-10-7':'Bir kurs biter bitmez yenisine yazılmadan önce öğrendiğiniz bir beceriyi nerede kullanacağınızı seçin.',
 '21-10-16':'Son iki teslimde aynı aksilik yaşandıysa bir sonraki işe başlarken hangi varsayımı sınayabilirsiniz?'
};
