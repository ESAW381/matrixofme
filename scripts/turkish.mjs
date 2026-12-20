// The personal heart and money positions can each take values 3 through 22.
export function lineQuestions(moon){
 return [null,null,null,
 ['Bir yakınınız zor bir gün geçirdiğinde neye ihtiyacı olduğunu nasıl öğrenirsiniz?', 'Bir siparişin fiyatını hesaplarken hazırlık ve paketleme için harcadığınız zamanı da saydınız mı?'],
 ['Evde hangi sorumluluğun kime ait olduğunu yeniden konuşmak istersiniz?', 'Ortak bir harcama yapmadan önce hangi tutarın üzerinde birbirinize danışıyorsunuz?'],
 ['Ailenizden öğrendiğiniz hangi geleneği ilişkinizde sürdürmek istiyorsunuz?', 'Çocukken duyduğunuz hangi para kuralı bugünkü koşullarınıza hâlâ uyuyor?'],
 ['Birlikte yapacağınız bir plan için ikinizin de önemsediği birer şeyi söyleyebilir misiniz?', 'İki harcama arasında kaldığınızda hangisini ertelemek daha kolay olur?'],
 ['Bir sonraki ortak hedefinizi belirlerken ilk öneriyi kim yaptı?', 'Bir proje için alışverişi bırakıp işe başlamaya hazır olduğunuzu nasıl anlarsınız?'],
 ['Ev işlerini paylaşırken planlama ve hatırlatma yükünü de hesaba katıyor musunuz?', 'Bir gezi masrafını kişi başına mı, kalınan gece sayısına göre mi bölmek size daha adil geliyor?'],
 ['Biraz yalnız kalmanız gerektiğinde konuşmaya ne zaman döneceğinizi nasıl söylersiniz?', 'Başkalarının görüşünü almadan önce bir üründe aradığınız üç özelliği yazabilir misiniz?'],
 ['Son üç tartışmada aynı konu hangi anda gündeme geldi?', 'Her yıl aynı ayda gelen hangi ödeme sizi yine hazırlıksız yakaladı?'],
 ['Sabrınız tükenmeden önce kısa bir ara istediğinizi nasıl ifade edersiniz?', 'Fazla mesai yapmadan bir haftada kaç işi tamamlayabiliyorsunuz?'],
 ['Son anlaşmazlığınızı karşınızdaki kişinin gözünden nasıl anlatırdınız?', 'Müşterinizin yerinde olsanız teklifteki hangi kalemi açıklamanızı isterdiniz?'],
 ['Hayatınızda bir dönem kapandıktan sonra hangi alışkanlığı birlikte değiştirdiniz?', 'Biten bir proje için aldığınız hangi abonelik hâlâ yenileniyor?'],
 ['Biriniz dinlenmek, diğeriniz dışarı çıkmak istediğinde nasıl bir plan yaparsınız?', 'Büyük bir gideri hangi aşamalara ayırabilirsiniz?'],
 ['Birini memnun etmek için kendi planınızı en son ne zaman değiştirdiniz?', 'Puan kazanmak için yaptığınız alışverişin ne kadarı zaten listenizdeydi?'],
 ['Ortak bir plan bozulduğunda hangi varsayımınızın yanlış olduğunu fark ettiniz?', 'Bütçenizde hangi tutar artık geçerli olmayan bir fiyata dayanıyor?'],
 ['Birlikte kurduğunuz bir hayale bu hafta nasıl küçük bir adım atabilirsiniz?', 'Aklınızdaki fikri küçük ölçekte denemenin maliyeti nedir?'],
 moon,
 ['Bir yakınınızın hangi katkısı için ona teşekkür etmek istersiniz?', 'Bir işin toplam ücretini paylaşırken kimin emeği gözden kaçıyor?'],
 ['Koşullarınız değiştiği için hangi eski anlaşmayı yeniden konuşmak istersiniz?', 'Son tarife değişikliğinizden beri kullanımınız nasıl değişti?'],
 ['Birlikte başladığınız bir işi ikiniz de hangi noktada bitmiş sayarsınız?', 'Teslim ettiğiniz bir işin kapanması için hangi ödeme veya belge eksik?'],
 ['Birlikte ilk kez denemek istediğiniz şey nedir?', 'Yeni bir uğraşı satın alma yapmadan nasıl deneyebilirsiniz?']
 ];
}
export const home=`<h2>Hesaplamadan sonra hangi sayıya bakmalıyım?</h2>
<p>Önce ortadaki daireyi bulun. “Örneği göster” seçeneğiyle açılan 29 Temmuz 1994 tarihli matriste merkez 10, hemen altındaki sayı 15’tir. 15, karmik kuyruğun ilk sayısıdır. Merkez sayısını arıyorsanız bir üstteki daireye bakın.</p>
<p>Elinizde bir ekran görüntüsü varsa doğum tarihinizi girmeden <a href="/tr/nasil-okunur/#konum">konuma göre sayınızı yorumlayabilirsiniz</a>. İki kişinin sonuçlarını karşılaştırmak için <a href="/tr/uyum/">uyum hesaplamasını</a> kullanın.</p>`;
export const guide=`<h2 id="konum">Kader matrisi nasıl yorumlanır?</h2>
<p>Önce sayının yerini belirleyin. Merkez, yatay ve dikey çizgilerin kesiştiği dairedir. Kalp ve para noktalarını bulmak için ilgili çizgideki üç sayıdan ortadakini seçin. Aynı sayı iki yerde çıkarsa her biri için ayrı bir soru sorun.</p>
<div class="worked" id="yorum" hidden>
<div class="matrixSplit"><label>Konum<select id="konumSec"><option value="E">Merkez</option><option value="Love">Kalp</option><option value="Money">Para noktası</option><option value="A">Gün</option></select></label>
<label>Matrisinizdeki sayı<select id="sayiSec"></select></label></div>
<div aria-live="polite" aria-atomic="true"><p id="konumBaslik"></p><p id="konumSoru"></p></div>
<a id="konumLink" href="#a10">Sayıyı inceleyin</a>
</div>
<h3>Merkez sayısı 10 nasıl okunur?</h3>
<p>29 Temmuz 1994 örneğinde gün 11, ay 7, yıl 5 ve taban 5 olur. Merkez için 11 + 7 + 5 + 5 = 28 → 10 sonucunu bulursunuz. <a href="/tr/sayilarin-anlamlari/#a10">Kader Çarkı</a> tekrar eden durumları düşünmek için bir simgedir. Her cuma işiniz uzuyorsa son üç haftaya bakın. Hangi bilgi her seferinde geç geldi?</p>
<h3>Kalp ve para noktasında neden aynı sayı var?</h3>
<p>Bu örnekte iki çizginin de başlangıcı 15, ortak denge noktası 3’tür. Her iki çizgide de 15 + 3 = 18 çıkar. <a href="/tr/sayilarin-anlamlari/#a18">Ay</a> belirsizliği simgeler. Kalp noktasında bir arkadaşınızın kısa mesajına yüklediğiniz anlamı düşünün. Para noktasında ise aldığınız taşınma teklifine asansör ücretinin dahil olup olmadığını sorun. Aynı işlemin sonucu iki farklı soruya yol açar.</p>
<details><summary>Kader matrisinden evlilik yaşı hesaplanabilir mi?</summary><p>Doğum tarihinden evleneceğiniz yaşı güvenilir biçimde belirleyemezsiniz. Kalp noktasındaki 18 bir yaş değildir. İlişkiniz hakkında konuşmak istiyorsanız <a href="/tr/uyum/">iki kişilik örnekteki</a> sorulardan birini seçin.</p></details>`;
