{
/* Oyun rehberi içeriği. Her dil aynı bölüm sırasını kullanır. Yeni dil eklerken bu nesneye bir anahtar ekle. */
const W={};
const IDS=["genel","baslangic","kategoriler","tedarik","depo-dukkan","satis","piyasa","pazar","seviye","gelisim","basarimlar","uretim","ulkeler","doviz","banka","araclar","siralama","davet","vip","yakinda","sss"];

W.tr={side:"Bölümler",prev:"Önceki",next:"Sonraki",s:[
["Tradehold nedir?",`<div class="hero"><div><h1>Ucuza al, kârla sat, holding ol.</h1><p>Tradehold, Türkiye, Almanya, İngiltere ve Azerbaycan haritalarında geçen çok oyunculu bir ticaret oyunu. Ülkenin dört bir yanından mal alırsın, deponu ve dükkanlarını kurarsın, gerçek oyuncularla aynı canlı piyasada satarsın.</p><p>Fiyatlar telefonunda değil, sunucuda herkes için birlikte belirlenir. Senin kararların piyasayı, piyasa da senin kazancını etkiler.</p></div><img src="logo.png" alt="Tradehold logosu"></div>
<h2>Oyunun özü</h2>
<div class="cards">
<a href="#tedarik"><b>Al</b><span>Her ürün her ilde üretilir. Yakın pahalı ama hızlı, uzak ucuz ama yavaş.</span></a>
<a href="#depo-dukkan"><b>Taşı</b><span>Malın kargoyla deponuna gelir, oradan dükkanlarına gider.</span></a>
<a href="#satis"><b>Sat</b><span>E-ticarette ya da kendi dükkanlarında fiyatını sen belirlersin.</span></a>
<a href="#piyasa"><b>Piyasayı oku</b><span>Oyuncular ve günlük haberler fiyatları her gün oynatır.</span></a>
<a href="#pazar"><b>Oyuncularla ticaret</b><span>Oyuncu pazarında diğer tüccarlardan al, onlara sat.</span></a>
<a href="#seviye"><b>Büyü</b><span>Seviye atla, araştır, üret, yeni ülkelere açıl.</span></a>
</div>
<div class="tip">Oyun internet bağlantısı ister. Satışların sen çevrimdışıyken de sunucuda devam eder, para kasana kendiliğinden geçer.</div>`],
["Başlangıç",`<h1>Başlangıç</h1>
<p>Oyunu ilk açtığında kısa bir hoş geldin rehberi oyunun mantığını tek sayfada anlatır. Sonra iki seçim yaparsın:</p>
<ol><li><b>Kategorini seç.</b> Kendi kategorinde daha ucuza alırsın ve ileride orada üretim yaparsın. Seçim ekranında her kategoride kaç tüccar olduğu görünür.</li>
<li><b>Merkezini kur.</b> Şirket merkezini ve ilk depoyu bir il ve ilçede açarsın. Konumun, mal alırken kargo mesafesini ve dükkanlarının satacağı yeri belirler.</li></ol>
<p>Ardından oyun seni adım adım ilk alışına ve ilk satışına götürür: Tedarik sekmesinden bir ürün seçersin, tedarikçiyi ve adedi belirlersin, mal kargoyla deponuna gelir, Satış sekmesinden fiyatını seçip satışa koyarsın.</p>
<h2>Hesap</h2>
<p>Misafir olarak hemen başlayabilirsin. İlerlemen kaybolmasın diye hesabını Google ile bağlaman önerilir. Oyuncu pazarında diğer oyuncularla ticaret için bağlı bir hesap gerekir.</p>
<div class="tip">Unuttuğun bir şey olursa ekranlardaki soru işaretine dokun, o anlatım tekrar açılır. Rehberin tamamını Ayarlar > Yardım'dan yeniden izleyebilirsin.</div>
<h2>Hızlı erişim (yeni sürümle geliyor)</h2>
<p>Soldaki menüde altı yer senindir; yedinci yer her zaman Daha fazla düğmesidir. Daha fazla'ya dokununca sağda bir panel açılır, oradan istediğin ekrana doğrudan girersin.</p>
<p>Panelde Düzenle'ye dokununca menünü kendine göre dizersin: iki simgeye sırayla dokun ya da birini sürükle, yer değiştirirler. Eksi işareti simgeyi menüden çıkarır, Varsayılan ilk sırayı geri getirir. Sıran hesabına kaydolur; başka telefonda da aynı gelir.</p>
<h2>Başlangıç ülkesi</h2>
<p>Türkiye, Almanya, İngiltere ya da Azerbaycan'dan istediğinle başlarsın. Ülkeler eşittir: hiçbiri daha kolay ya da daha zor değildir. Her ülkenin kendi parası, haritası ve piyasası vardır.</p>
<h2>Baştan başla</h2>
<p>Seçimin kesin değil. İlk 72 saatte Ayarlar > Baştan başla ile bir kez ücretsiz olarak yeniden başlayabilirsin; sonrasında iki sıfırlama arasında 7 gün beklenir. Bankaya borcun varken sıfırlama yapılamaz. Satın aldığın VIP ve elmaslar kalır; yeni oyuncu yardımları her hesap ve cihaz için sadece bir kez verilir.</p>`],
["Kategoriler",`<h1>Kategoriler</h1>
<p>Oyunda 12 kategori var. Başta birini seçersin; o kategoride alış fiyatın daha düşüktür ve gelişim ağacında sana özel araştırmalar açılır.</p>
<div class="scroll"><table><tr><th>Kategori</th><th>Kategori</th></tr>
<tr><td>Tekstil</td><td>Elektronik</td></tr><tr><td>Kozmetik</td><td>Mobilya</td></tr><tr><td>Oyuncak</td><td>Ayakkabı ve Çanta</td></tr><tr><td>Spor ve Outdoor</td><td>Ev ve Mutfak</td></tr><tr><td>Kırtasiye ve Kitap</td><td>Evcil Hayvan</td></tr><tr><td>Anne ve Bebek</td><td>Takı ve Aksesuar</td></tr></table></div>
<h2>Rekabet</h2>
<p>Kalabalık kategoride aynı ürünü satan çok kişi olur, fiyatlar baskılanır. Az tüccarlı kategoride pazar daha rahattır. Kendi kategorinin dışındaki ürünleri de alıp satabilirsin, sadece biraz daha pahalıya alırsın.</p>
<div class="tip">Bir ürünü çok kişi satıyorsa ürünün yanında kırmızı <b>Piyasa doydu</b> etiketi çıkar. Alırken kapıdaki maliyetin piyasa fiyatını geçiyorsa al ekranında kırmızı bir uyarı satırı görürsün. O ürünle zararına satarsın, kârı yüksek başka bir ürüne bak.</div>
<h2>Öncü hediyesi</h2>
<p>Bir ülkede bazı kategoriler diğerlerine göre çok az tüccar barındırıyorsa, kategori seçerken yanlarında hediye simgesi görürsün. Aynı anda en fazla 3 kategori öncü olur ve bu sadece ülke yeterince kalabalıkken (en az 60 tüccar) devreye girer.</p>
<p>Öncü kategoriyle başlarsan 48 saat (gerçek zaman) sadece o kategorinin ürünlerinde: satışlar %15 hızlı, alış %5 ucuz ve satış deneyimi %15 fazla. Ayrıca gizli <b>Öncü</b> başarım rozetini kalıcı olarak alırsın. Hediye her cihazda bir kez verilir; baştan başlamada tekrar verilmez.</p>
<div class="tip">Hediye para ya da kalıcı güç vermez. İlk günlerde yaklaşık bir seviye öne geçirir, bir ay sonunda öncü olan ve olmayan oyuncu aynı yerdedir.</div>`],
["Tedarik ve kargo",`<h1>Tedarik ve kargo</h1>
<p>Her ürün ülkenin dört bir yanında üretilir. Hangi tedarikçiden alacağını sen seçersin, varsayılan bir seçim yoktur.</p>
<div class="scroll"><table><tr><th></th><th>Yakından almak</th><th>Uzaktan almak</th></tr>
<tr><td>Adet fiyatı</td><td>Pahalı</td><td>Ucuz</td></tr><tr><td>Kargo ücreti</td><td>Düşük</td><td>Yüksek</td></tr><tr><td>Varış süresi</td><td>Kısa</td><td>Uzun</td></tr></table></div>
<p><b>Her ürünün bir ebadı var:</b> mont, bot ya da masa tişörtten çok yer kaplar. Satın alma ekranında "1 adet = 7 birim yer" gibi yazar; depo, araç ve raf bu birimle dolar.</p>
<p>Mesafe gerçek kilometreye göre ve senin deponun yerine göre hesaplanır. Kimse hem yakından hem ucuza alamaz; kararı sen verirsin.</p>
<h2>Araçlar</h2>
<p>Siparişte malı hangi araçla taşıyacağını seçersin. Büyük araç tek seferde çok mal taşır ama dolu gitmesi gerekir. Başta kargo şirketi taşır; Seviye 8'de araç kiralayabilir, Seviye 11'de kendi aracını alabilirsin (bkz. Araçlar ve garajlar).</p>
<div class="scroll"><table><tr><th>Araç</th><th>Kapasite</th><th>Açılış</th></tr>
<tr><td>Kamyonet</td><td>400 birim</td><td>Baştan açık</td></tr><tr><td>Kamyonet (kasa II)</td><td>800 birim</td><td>Seviye 3 + araştırma</td></tr><tr><td>Kamyonet (kasa III)</td><td>1.500 birim</td><td>Seviye 5 + araştırma</td></tr><tr><td>Kamyon</td><td>4.000 birim</td><td>Seviye 10 + araştırma</td></tr><tr><td>Tır</td><td>9.000 birim</td><td>Seviye 16 + araştırma</td></tr></table></div>
<div class="tip">Yoldaki bir kargoda kısa bir video izleyerek kalan süreyi yarıya indirebilirsin. VIP'te bu tek dokunuştur.</div>`],
["Depo ve dükkanlar",`<h1>Depo ve dükkanlar</h1>
<h2>Depo</h2>
<p>Depon il düzeyindedir. Aldığın her mal önce depona gelir. Deponun kapasitesi sınırlıdır: dolarsa yeni alım yapamazsın, önce satman gerekir. Depo dolmak üzereyken oyun sana haber verir.</p>
<h2>Dükkanlar</h2>
<p>Seviye 4'te ilçelerde dükkan açabilirsin. Dükkan tek seferde satın alınır, kira yoktur. Dükkan satışından komisyon kesilmez ama açık dükkanın her gün gideri vardır: fatura ve personel. Dükkan büyüdükçe personel artar. Satış olmasa da gider işler.</p>
<ul><li>Dükkan deposu, aç/kapat ve personel gideri oyunun yeni sürümüyle gelir. Eski sürümde mal kendiliğinden rafa çıkar ve personel gideri yoktur.</li>
<li>Gönderdiğin mal önce dükkanın deposuna gelir. Satılması için onu rafa sen koyarsın; hangi ürünün kaça satılacağına sen karar verirsin.</li>
<li>Dükkanı istediğin an kapatıp açabilirsin. Kapalı dükkan satış yapmaz, gider de ödemez; içindeki mal durur. Kapalı dükkanın müşterisi aynı ilçedeki açık dükkanlara dağılır.</li>
<li>Mal bitince dükkan hemen kapanmaz, gideri işlemeye devam eder. Bitmeye yakın telefonuna bildirim gelir; mal koyar ya da dükkanı kapatırsın. 7 gün boş kalan dükkan kapatılır ve gideri durur; kapanmasına 2 gün kala haber verilir. Yeniden açmak için birikmiş gideri ve bir günlük gider kadar açma ücretini ödersin.</li>
<li>Otomatik ödeme açıkken gider kasadan kendiliğinden ödenir. Kapatırsan borç birikir; iki günlük gideri geçince dükkanın satışı durur.</li>
<li>Dükkanın satışı ilçenin nüfusuna bağlıdır: büyük ilçede daha çok satar. Aynı ilçedeki dükkanlar o ilçenin talebini paylaşır.</li>
<li>Mal depodan dükkana taşınır. Uzak ilçede dükkan açmak daha fazla kargo ücreti ve süre demektir.</li></ul>
<h2>Müdür</h2>
<p>5 dükkanın olunca müdür tutabilirsin. Müdür iki işi tek dokunuşla yapar: bütün açık dükkanların raflarını aynı ildeki deponla ve dükkan deposunda bekleyen malla doldurur; depolarında bekleyen malı boş e-ticaret yerlerine piyasa fiyatından koyar. Satılmasını istemediğin ürünün işaretini kaldırırsın.</p>
<p>Müdür elmasla tutulur: 7 gün 60, 15 gün 100, 30 gün 180 elmas. VIP'te dahildir. Sadece sen dokununca çalışır; sen yokken alım ya da satış yapmaz.</p>`],
["Satış",`<h1>Satış</h1>
<p>Satış ekranında her kart bir satış yeridir: e-ticaret ya da dükkanların. Eline geçecek para ve tahmini süre önceden hesaplı gösterilir.</p>
<h2>E-ticaret</h2>
<p>İnternetten satışta müşteriler oyunun kendisidir ve bulunduğun il fark etmez. Satıştan komisyon kesilir.</p>
<h2>Dükkan mı, e-ticaret mi?</h2>
<p>E-ticaret hızlı satar ama komisyon ve müşteri kargosu keser. Dükkan aynı adedi aşağı yukarı iki katı sürede satar, komisyon yoktur: adet başı daha çok kazandırır. Kalabalık ilçe dükkanı biraz hızlandırır, küçük ilçe biraz yavaşlatır. Rafta çok mal varsa daha çok müşteri gelir; mal azaldıkça satış yavaşlar. Rakip dükkanlar ve aynı ilçedeki kendi diğer dükkanların satışı en fazla 1,5 kat uzatır; kalabalığın asıl etkisi o ilçenin fiyatında görünür.</p>
<h2>Fiyat ve hız</h2>
<ul><li>Piyasa fiyatına yakın koyarsan dengeli satar.</li><li>Pahalı koyarsan kâr artar ama yavaş satar.</li><li>Ucuza koyarsan hızlı satar ama zarar edebilirsin.</li></ul>
<p>Müşteriler malını parça parça alır, para kendiliğinden kasana geçer. İlanın fiyatı sabit kalır ama piyasa oynar: piyasa yükselirse ilanın ucuz kalır ve hızlanır, düşerse yavaşlar. "Piyasaya uyarla" ile fiyatını bugünkü piyasaya göre yeniden ayarlayabilirsin.</p>
<h2>Yarısını hemen sat</h2>
<p>Satıştaki bir ilanda kısa bir video izlersen malın yarısı hemen satılır, kalan yarı da yarı sürede biter. Hemen satılan kısım senin fiyatından satılır, ama en fazla piyasanın %10 üstünden.</p>
<div class="tip">Bu özelliği kullandığın ilan kilitlenir ve kaldırılamaz. Fiyatını da sadece piyasanın o zamandan beri oynadığı kadar, aynı yönde değiştirebilirsin.</div>
<h2>İlan başına adet</h2>
<p>Bir ilana başta en fazla 50 adet koyarsın. Gelişim ağacının e-ticaret dalındaki adımlarla bu sınır 500'e kadar çıkar.</p>
<h2>Hepsini satışa koy</h2>
<p>Depolarında birden çok ürün varsa tek dokunuşla hepsini piyasa fiyatından satışa koyabilirsin. Önce özet görürsün, sonra onaylarsın. Satış slotu yetmezse değeri yüksek mallar önce konur.</p>
<h2>Para hareketleri</h2>
<p>Üstteki parana dokun: kasana giren ve çıkan son tutarları nedeniyle görürsün. Faturalar kendiliğinden ödenince üstte kısa kırmızı bir not çıkar.</p>`],
["Canlı piyasa ve haberler",`<h1>Canlı piyasa ve haberler</h1>
<p>Tradehold'da fiyatlar sunucuda, tüm oyuncular için ortak belirlenir.</p>
<ul><li>Oyuncular bir ürünü çok satarsa fiyatı düşer, çok alırsa yükselir.</li><li>Her ürün kendi yolunda gider: tişört düşerken şemsiye yükselebilir.</li><li>Oyuncu azken de piyasa boş kalmasın diye fiyatlar hafifçe dalgalanır.</li></ul>
<h2>Günlük haberler</h2>
<p>Her gün yeni olaylar olur: bir ilde kıtlık, bir üründe talep patlaması gibi. Haberler ekranında bugünün olaylarını ve piyasa raporunu görürsün. Haberi önce okuyan fırsatı önce yakalar.</p>
<h2>Talep kayması</h2>
<p>Bir ürünün fiyatı çok düşerse müşterilerinin bir kısmı aynı kategorideki daha az satılan ürünlere yönelir. Bu yüzden herkesin kaçtığı ürün bazen fırsat olur. Bu etki küçüktür ve tavanlıdır.</p>
<p>Gelir-gider raporunda kendi şirketinin nereden kazanıp nereye harcadığını görebilirsin.</p>`],
["Oyuncu pazarı",`<h1>Oyuncu pazarı</h1>
<p>Oyuncu pazarı tüm ülkeler için tek bir dünya pazarıdır. Diğer tüccarların ilanlarından mal alır, kendi malını onlara satarsın. Pazarı gelişim ağacının e-ticaret dalından açarsın (Seviye 10'dan sonra).</p>
<ul><li>Her ilanda satıcının bayrağı ve deposunun bulunduğu şehir görünür.</li>
<li>Satıcı fiyatı kendi parasıyla koyar; sen fiyatı kendi paranla, bozdurma dahil görürsün. Para çevirmeyi oyun kendisi yapar, ücretsizdir.</li>
<li>Başka bir ülkedeki oyuncudan almak için o ülkenin e-ticaret lisansın olmalıdır.</li>
<li>Pazardan aldığın mal depona gelir. Onu e-ticarette satabilir ya da dükkanının rafına gönderebilirsin.</li>
<li>Kendi ilanını alamazsın. İlan fiyatları piyasa fiyatının belli bir alt ve üst aralığında olmalıdır.</li>
<li>Oyuncular arası ticaret için hesabın Google ya da Apple ile bağlı olmalıdır.</li></ul>
<div class="tip">Hep aynı kişiyle alışveriş yapan hesaplar gibi şüpheli işlemler bir insan tarafından incelenir; otomatik ceza verilmez. Ayrıntı için Kullanım Koşulları'na bak.</div>`],
["Seviye ve deneyim",`<h1>Seviye ve deneyim</h1>
<p>Ticaret yaptıkça deneyim puanı (XP) kazanır ve seviye atlarsın. Oyunda 60 seviye var ve ilerleme bilerek yavaş tutulur: imparatorluk birkaç günde değil, haftalar ve aylar içinde kurulur.</p>
<h2>Deneyim nereden gelir?</h2>
<!--v:xp-->
<p>Satıştan gelen XP sattığın adete değil cirona bağlıdır. Böylece ucuz ürün satan da pahalı ürün satan da aynı adil hızla ilerler.</p>
<h2>Seviyeyle neler açılır?</h2>
<!--v:levels-->
<h2>Görevler</h2>
<p><b>Ana görev</b> hiç bitmez: biri bitince yenisi gelir ve her zaman seni bir sonraki mantıklı adıma yönlendirir. "Git" düğmesi seni ilgili ekrana götürür. Ödülü para ve XP'dir, seviyen arttıkça büyür.</p>
<p>Yanında her gün yenilenen küçük günlük görevler ve Seviye 4'ten itibaren her pazartesi gelen haftalık görevler vardır. Görev ödülleri bilerek ölçülü tutulur: seni asıl büyüten ticarettir.</p>
<h2>Sipariş panosu</h2>
<p>Seviye 5'te sipariş panosu açılır. Otel, okul, butik gibi müşteriler belli bir üründen belli adet ister; malı deponda varsa teslim eder, para ve XP kazanırsın. Yeni sipariş birkaç saatte bir gelir. Pano tek siparişle başlar; Seviye 8, 10, 12 ve 15'te birer sipariş yeri daha açılır. Siparişi teslim edince istersen bir video izleyip yenisini beklemeden getirirsin; aynı yerde bir sonraki bekleme normal geçer. Reddettiğin siparişte video yoktur. VIP üyeler aynı hakkı video izlemeden kullanır.</p>
<p><b>Acil siparişler (yeni sürümle geliyor):</b> Seviye 6'da panoya ikinci bir bölüm açılır. Aceleci bir alıcı 30 dakika içinde az miktarda mal ister. Elindekini parça parça verebilirsin; para hemen gelir, kargo ödemezsin. Tamamlayınca yaklaşık 15 dakika sonra yenisi gelir. Yetiştiremezsen ceza yoktur, verdiklerinin parası sende kalır ve hemen yeni bir sipariş gelir. Gün içinde tamamladıkça istenen miktar artar. Her gün ilk 6 sipariş piyasanın üstünde öder; sonrakilerin ödemesi azalır ve ertesi gün yenilenir.</p>
<p><b>Parça parça teslim:</b> Acil siparişte verdiğin her parçanın parası piyasa fiyatından hemen gelir. Siparişi süresinde tamamlarsan prim ve ek XP de gelir; yetişemezsen ceza yoktur, sadece prim gelmez. Yeni sürümle normal siparişlerde de "elindekini gönder" düğmesi gelir: her parça ayrı kargoyla gider ve parası varınca gelir. Kalanını sipariş süresi bitmeden yola çıkarırsan son parça varınca prim de gelir. Önemli olan son parçanın yola çıkması, varması değil; uzak ildeki depodan gönderen oyuncu bundan zarar görmez.</p>
<p>Oyuna girmesen de dükkanların raftaki mal bitene kadar satmaya devam eder; gün sınırı yoktur.</p>
<div class="tip">Kilitli sistemlerin sadece adı ve kilidi görünür. İçini o seviyeye gelince keşfedersin.</div>`],
["Gelişim ağacı",`<h1>Gelişim ağacı</h1>
<p>Seviye 7'de gelişim ağacı açılır. Araştırmalar şirketini kalıcı olarak güçlendirir: daha ucuz alım, daha hızlı kargo, daha çok dükkan, daha düşük komisyon gibi.</p>
<!--v:rules-->
<h2>Dallar</h2>
<!--v:branches-->
<h2>Örnek yol: Filo dalı</h2>
<!--v:vtree-->
<p>Bazı düğümler kademelidir: aynı araştırmayı birkaç kez yapıp etkisini büyütürsün. "Yakında" yazan düğümler ağaçta görünür ama henüz açılmaz.</p>`],
["Başarımlar",`<h1>Başarımlar</h1>
<p>Her oyun tarzı için başarımlar var: satış, tedarik, lojistik, dükkan, üretim, piyasa ve daha fazlası. Çoğu beş kademelidir. Her kademe biraz para ve XP verir, üst kademeler elmas da verir.</p>
<!--v:tiers-->
<h2>Başarım grupları</h2>
<!--v:agroups-->
<p>Ödüller bilerek küçük tutulur: seni asıl büyüten ticarettir, başarım sadece kutlar.</p>
<h2>Gizli başarımlar</h2>
<p>Bazı başarımların nasıl kazanıldığı yazmaz. Oynarken tesadüfen ya da merakla bulursun; burada da söylemiyoruz.</p>`],
["Üretim",`<h1>Üretim</h1>
<p>Seviye 15'te üretim açılır. Hammaddeyi kendi tesisinde çıkarır, fabrikanda ürüne çevirir ve satarsın. Tedarikçiye bağlı kalmadan kendi zincirini kurar, kâr payını büyütürsün.</p>
<!--v:pflow-->
<h2>Şu anki zincirler</h2>
<!--v:chains-->
<p>Şu an 5 kategoride üretim var. Tesis ve fabrikalar seviye yükseltildikçe daha hızlı üretir. Her üretim bir süre alır ve XP kazandırır.</p>
<h2>Çok adımlı üretim <span class="tag">Yakında</span></h2>
<p>Üretim, oyunun en büyük bölümü olacak. Bir ürün birden fazla hammadde ve ara ürün isteyecek; örneğin tişört için pamuktan kumaş, çiçekten boya. Zamanla tüm kategorilere üretim gelecek.</p>
<!--v:future-->`],
["Ülkeler",`<h1>Ülkeler</h1>
<p>Oyunda dört ülke var: Türkiye (TL), Almanya (Euro), İngiltere (Sterlin) ve Azerbaycan (Manat). Her birinin kendi haritası, haberleri ve piyasası vardır. Yeni ülkeler güncellemelerle eklenir.</p>
<h2>Harita</h2>
<p>Dört ülkenin haritası da il il ve ilçe ilçe açılır: Türkiye'de 81 il ve 973 ilçe, Almanya'da 16 eyalet ve 417 ilçe (Berlin ve Hamburg semtleriyle), İngiltere'de 12 bölge ve 361 yerel yönetim (Londra'nın 33 semti dahil), Azerbaycan'da 13 ekonomik bölge ve 88 rayon ve şehir. Haritada ülkeye dokun, sonra bir ile dokunup ilçelerini aç.</p>
<p>Depo il düzeyindedir, dükkan bir ilçeye açılır. Kalabalık ilçede dükkanın daha çok müşteri bulur, küçük ilçede daha az. Bölgenin talebi de toplam nüfusundan gelir: Kuzey Ren-Vestfalya, Bavyera veya Londra gibi kalabalık bölgelerde mal daha kolay satılır. Nüfuslar resmi istatistiklerden gelir.</p>
<h2>Neden yurt dışı?</h2>
<p>Her ülke bazı ürünleri ucuza üretir, bazılarını pahalıya alır. Bir ülkede ucuz olan ürünü pahalı olduğu ülkede satmak genelde evde satmaktan biraz daha kârlıdır; ama piyasa oynadıkça bu fark kapanabilir, hatta tersine dönebilir. Yurt dışı ana ülkenin yerine değil yanına ek pazar ve ek ilan yeri açar.</p>
<h2>Yeni ülke açmak</h2>
<div class="scroll"><table><tr><th>Kaçıncı ülken</th><th>Seviye</th><th>Bedel (yaklaşık, TL karşılığı)</th></tr><tr><td>2.</td><td>14</td><td>200 bin</td></tr><tr><td>3.</td><td>19</td><td>2,5 milyon</td></tr><tr><td>4.</td><td>25</td><td>10 milyon</td></tr></table></div>
<p>Bedel kendi paranla ödenir ve her ülkenin parasında aynı değerdir. Ülke açılınca o ülkede e-ticaret hemen açılır; depo ve dükkan izinleri sonra gelir.</p>
<h2>Mal nasıl gider?</h2>
<ul><li><b>Doğrudan satış:</b> Depo açmadan, kendi ülkendeki depodan o ülkenin e-ticaretinde satabilirsin. Gümrük ve yol ücreti satıştan kesilir, teslim daha uzun sürer.</li>
<li><b>Depodan depoya sevk:</b> O ülkede depo açınca malı topluca gönderir, orada yerel olarak satarsın. Adet başına daha kârlıdır; ilk parti yavaş gelir.</li></ul>
<p>Uluslararası taşıma ücreti mal değerinin küçük bir yüzdesidir ve mesafeyle artar. Uçak çok daha hızlı ama daha pahalıdır.</p>
<div class="tip">Yabancı satıcılar bir ülkenin yerli piyasasını ancak sınırlı ölçüde etkileyebilir. Hiçbir ülkenin dengesi dışarıdan bozulamaz.</div>
<h2>Güvenilir İhracatçı</h2>
<p>Bir ülkeden yurt dışına sattıkça o ülkede o kategorinin gümrüğü kademe kademe düşer. Beş kademe vardır: Bronz ilk günlerde gelir, Elmas birkaç ay ister.</p>
<div class="scroll"><table><tr><th>Kademe</th><th>Gümrük</th></tr><tr><td>Başlangıç</td><td>%5</td></tr><tr><td>Bronz</td><td>%4,5</td></tr><tr><td>Gümüş</td><td>%4</td></tr><tr><td>Altın</td><td>%3,5</td></tr><tr><td>Platin</td><td>%3</td></tr><tr><td>Elmas</td><td>%2,5</td></tr></table></div>
<ul><li>Sadece yurt dışında tamamlanan satış sayılır. Malı başka ülkedeki depona göndermek tek başına yetmez; orada satılınca, malın çıktığı ülkeye yazılır.</li>
<li>Malı ülkeler arasında dolaştırmak ilerletmez. Aynı mal bir kez sayılır, kendi ülkesine dönen mal sayılmaz. Başka oyunculara yapılan satış da sayılmaz.</li>
<li>Kategorideki bütün ürünler hedefe gelince kademe açılır. Önden giden ürünler arkada ilerlemeye devam eder.</li>
<li>Pahalı üründe hedef az, ucuz üründe çoktur. Kazanılan kademe geri alınmaz.</li></ul>
<p>İkinci ülkeni açınca ilerlemeni Ülke detayında görürsün: bir kategoriye dokun, ürün ürün durumu açılır.</p>
<h2>Ülke detayı</h2>
<p>Ülkeler ekranındaki <b>Ülke detayı</b> düğmesi o ülkenin kısa bir özetini açar: yerel tüccar, dükkan ve depo sayısı, her kategoride kaç tüccar olduğu ve il il dükkan ve depo dağılımı. Öncü hediyesi verilen kategoriler hediye, ihracat kademen olan kategoriler uçak simgesiyle işaretlenir. Ayrıca bu ay o ülkeden en çok hangi kategorinin ihraç edildiği yazar: bütün oyuncuların yurt dışında sattığı mal sayılır, oyuncular arası satış sayılmaz. Bu satır yaklaşık saatte bir, diğer bilgiler birkaç dakikada bir yenilenir.</p>`],
["Döviz",`<h1>Döviz</h1>
<p>TL, Euro, Sterlin ve Manat oyunda birbirine yakın değerlerdedir (gerçek hayattaki kurlar değil). Kurlar canlıdır: zamanla ve oyuncuların alış-satışıyla oynar, bazen biri diğerini geçer, ama hep ortalama bir değer çevresinde kalır.</p>
<ul><li>Banka ekranındaki Döviz bölümünde her paranın senin paranla grafiğini görürsün.</li>
<li>Para bozdururken küçük bir alış-satış farkı vardır. Çok büyük tutarları kısa sürede bozdurmak ek fark doğurur.</li>
<li>Çok alınan para değer kazanır, çok satılan değer kaybeder. Etkiyi tek kişinin tutarı değil, o paranın toplam hacmi içindeki payı belirler.</li>
<li>Kurların nereye gideceğini kimse önceden bilemez; hesap sunucuda yapılır.</li></ul>
<div class="tip">Döviz bekletmek bazen kazandırabilir, ama ticaret her zaman daha kârlıdır.</div>`],
["Banka",`<h1>Banka</h1>
<p>Banka Seviye 9'da açılır. Kredi alabilir ya da paranı faize yatırabilirsin. Faiz oranları her ülkede aynıdır.</p>
<h2>Kredi</h2>
<ul><li>Kredi limitin küçük başlar; seviyene ve net varlığına göre büyür. Kredi puanın 0'dan başlar ve 0'dayken limitin yarısı açıktır. Zamanında kapattığın her kredi puanı yavaşça doldurur (limitine göre küçük krediler daha az puan verir). Puan 100'e yaklaştıkça limit %150'ye çıkar ve faiz %25'e kadar düşer. Geciktirirsen ya da ödemezsen puan düşer; ödemezsen limit ayrıca yarıya iner.</li>
<li>Vadeler gerçek gündür (ör. 1, 3, 7 gün) ve faiz baştan bellidir; kısa vade daha ucuzdur.</li>
<li><b>Otomatik ödeme:</b> Vade dolunca borç kasandan kendiliğinden ödenir, sana bildirim gelir.</li>
<li><b>Ödenemezse:</b> Kalan borca %10 gecikme cezası eklenir ve 24 saat ek süre tanınır; bildirim gelir.</li>
<li>Ek süre de dolarsa depodaki malın ucuza satılarak borca sayılır; kalan borç gelirinden kesilir.</li></ul>
<h2>Mevduat</h2>
<p>Paranı 24 saat kilitli olarak faize yatırabilirsin. Faiz düşüktür; ticaret her zaman daha kârlıdır.</p>
<h2>Geçmiş ve grafik</h2>
<p>Banka ekranındaki Geçmiş sekmesinde borcunu ve birikimini grafik olarak, aldığın kredileri, ödemeleri ve mevduatlarını tek listede görürsün.</p>
<h2>Banka haczi ve iflas</h2>
<p>Borcunu ödeyemediğinde (kredin gecikti ya da borcun varlığını aştı) Banka ekranında bankanın teklifi çıkar. Bu her zaman senin kararındır, kendiliğinden olmaz. Malların başka oyunculara satılmaz, banka alır.</p>
<ul>
<li>Banka her şeye tek tek değer biçer: mallar, satıştaki ve yoldaki ürünler, araçlar, garajlar, dükkanlar, tesisler ve depolar. Her birini değerinin %55'ine alır.</li>
<li><b>Borcun kapanıyorsa:</b> Banka yalnızca borcuna yetecek kadarını alır. Aynı seviyede, kalanlarla devam edersin. 1. seviye bir depo hep sende kalır. Bu sıfırlama sayılmaz, ama kredi puanın düşebilir.</li>
<li><b>Her şey alınsa da yetmiyorsa:</b> İflas edebilirsin. Seviye, mallar, rozetler, koleksiyon, lig ve gelir gider kaydın silinir, kalan borcun da silinir. Yeni kategori, merkez ve istersen yeni ad seçip tertemiz başlarsın. Bu bir sıfırlama sayılır ve geri alınamaz.</li>
<li>Elmasların, VIP'in, oyuncu kodun ve Google ya da Apple bağlantın her durumda kalır. Elması daha önce alınmış bir başarım, yeniden kazanılınca ikinci kez elmas vermez.</li>
</ul>
<div class="tip">Bankaya borcun varken Baştan başla kullanılamaz.</div>`],
["Araçlar ve garajlar",`<h1>Araçlar ve garajlar</h1>
<p>Başta mallarını kargo şirketi taşır. Seviye 6'da günlük kiralık araç tutabilir, Seviye 8'de kendi aracını alabilirsin.</p>
<ul><li><b>Kargo şirketi:</b> Hep hazırdır; sefer ücreti ve km başı ücret ödersin.</li>
<li><b>Kiralık araç:</b> Günlük kira ödersin, seferlerde sadece yakıt ödersin.</li>
<li><b>Kendi aracın:</b> Bir kez satın alırsın, seferlerde yakıt ve bakım ödersin. Satarsan bedelinin bir kısmını geri alırsın.</li></ul>
<p>Araçlar garajda durur: tırlar garajda, trenler tren deposunda, gemiler tersanede, uçaklar hangarda. Garajı günlük kirayla tutabilir ya da satın alabilirsin. Her garajın sınırlı yeri vardır.</p>
<h2>Taşıma seçimi</h2>
<p>Mal alırken ve depolar arası sevk yaparken kargo şirketi, kiralık aracın ya da kendi aracın arasından seçersin. Araçlar ekranında her aracın km başı ücreti, günlük kirası ve yakıtı açıkça yazar; hangisinin sana uygun olduğunu sen hesaplarsın.</p>
<p>Araçlar sol menüdeki ayrı Araçlar sekmesindedir ve gelişim ağacının Filo dalından açılır.</p>
<h2>Araç türleri</h2>
<ul><li><b>Kara:</b> kamyonet, kamyon (Seviye 10) ve tır (Seviye 16). Kamyonetin kasası gelişim ağacıyla büyür (400 → 800 → 1.500).</li>
<li><b>Tren, gemi ve uçak:</b> her birinin küçük, orta ve büyük boyu vardır. Sadece tren hattı, limanı ya da havaalanı olan illerde kullanılır; bu iller haritada küçük simgelerle gösterilir.</li>
<li><b>Aktarma merkezi:</b> Filo dalında gemiden sonra açılır. Varış ilinde liman ya da havaalanı yoksa malın en yakın limana/havaalanına gider, oradan kara yoluyla devam eder.</li></ul>
<p>Garajların 3 yerle başlar, geliştirince 5 (Seviye 10) ve 8 yere (Seviye 16) çıkar.</p>
<div class="scroll"><table><tr><th>Araç</th><th>Küçük</th><th>Orta</th><th>Büyük</th></tr>
<tr><td>Tren</td><td>Seviye 14</td><td>Seviye 16</td><td>Seviye 18</td></tr><tr><td>Gemi</td><td>Seviye 19</td><td>Seviye 21</td><td>Seviye 23</td></tr><tr><td>Kargo uçağı</td><td>Seviye 25</td><td>Seviye 27</td><td>Seviye 29</td></tr></table></div>
<p>Her biri ayrıca gelişim ağacının Filo dalında bir araştırma ister. Aktarma merkezi Seviye 20'de açılır.</p>
<h2>Seçim ekranı</h2>
<p>Önce küçük düğmelerle kargo şirketi, kiralık araç ya da kendi aracın arasından seçersin; seçince altında km, günlük kira ve yakıt gibi ham bilgiler çıkar. Henüz açmadığın seçenekler soluk ve kilitli görünür.</p>`],
["Sıralama",`<h1>Sıralama</h1>
<p>Ekranın üstünde dört sekme var: <b>Lig</b>, <b>Bu hafta</b> (haftalık kâr, kategorin), <b>Dünya</b> (zenginlik, seviye) ve <b>ülken</b> (aylık kâr, ihracat, zenginlik, seviye). Ortada ilk 10, sağda 11. sıradan sonrası durur; elmas ödülü her tüccarın kendi satırında yazar.</p>
<p>Zenginlik, net varlığındır: nakit paran, depodaki, yoldaki ve satıştaki malın, araçların, depoların ve dükkanların. Farklı paralar ortak oyun değeriyle karşılaştırılır, böylece hangi ülkeden oynadığın sıranı değiştirmez.</p>
<div class="tip">Her sıralamada ilk 100 tüccar görünür.</div>
<p>Ekran önce <b>Sana yakın</b> listesini açar: senin sıran, hemen üstündeki ve altındaki tüccarlar ve bir üst sıraya ne kadar kaldığı. <b>İlk 100</b> düğmesi zirveyi gösterir. Haftalık kârda hafta dönerken yaptığın satış yeni haftaya yazılır, geçen haftanın ödülü kaybolmaz.</p>
<h2>Haftalık lig</h2>
<p>Yeni sürümle gelir. 3. seviyeden sonra haftanın ilk satışını yapınca kendiliğinden bir gruba girersin (çoğunlukla 20 tüccar). Puanın o haftaki ticaret kârındır; kredi ve ödüller sayılmaz, oyun kapalıyken olan satışların sayılır.</p>
<p>Hafta pazartesi 00.00'da (UTC) döner. İlk 5 bir üst lige çıkar, üst liglerde son 5 bir alta düşer, ortadakiler ligde kalır. Eksik grupta bu sayılar orantılı azalır, grup yarısından azsa kimse düşmez. Oynamadığın hafta ligin değişmez.</p>
<p>10 lig var: Mahalle, İlçe, Şehir, Bölge, Ülke, Kıta, Dünya, Usta, Efsane, Zirve. En alt ligde birinci 12, 2-3. sıra 8, 4-5. sıra 5 elmas kazanır; her üst ligde 2 elmas artar. Haftanın ilk girişinde sonucunu görürsün, eski haftaların <b>Lig geçmişi</b>nde durur. </p>
<p><b>Rakiplerin:</b> Grubundaki tüccarlar seviyesi sana en yakın olanlardır: önce aranızda en çok 1 seviye fark olanlara, sonra senin kadar sık oynayanlara bakılır. Yakınında yeterince tüccar yoksa aralık biraz açılır, ama bir grupta seviye farkı girişte 25. seviyeye kadar 2-3'ü, 40. seviyede 4'ü, normalde 10'u geçmez. Bu yüzden grup 20'den az olabilir. Ama grup en az 5 kişidir: az kalan grup perşembe ve cumartesi seviyesi en yakın gruba eklenir, yalnız bunun için seviye farkı bu sınırı geçebilir. Liginde toplam 5 tüccar yoksa hepiniz aynı gruptasınız. Tek başına kalırsan ligin değişmez, kâr ettiysen 5 elmas alırsın. Harcanan paraya bakılmaz.</p>
<p><b>Geç giriş:</b> Yeni giriş cuma bitince (UTC) kapanır, hafta sonu ilk satışını yapan pazartesiyi bekler. Perşembeden itibaren giren o hafta alt lige düşmez, ama iyi oynarsa çıkabilir.</p>
<p><b>Haftalık kâr sıralaması</b> ligden ayrıdır, bütün tüccarlar arasındadır ve elmas verir: birinci 70, 2-3. sıra 45, 4-10. sıra 25, 11-100. sıra 8.</p>
<h2>Aylık kâr ve ihracat</h2>
<p>Her ülkenin iki aylık sıralaması var. <b>Aylık kâr</b>, o ayki ticaret kârındır. <b>İhracat</b>, kendi ülken dışındaki müşterilere yaptığın satıştır; oyunculara satış ve maliyetin altında satış sayılmaz.</p>
<p>İkisi de aynı ödülü verir: birinci 160, ikinci 100, üçüncü 55, 4-10. sıra 25, 11-50. sıra 10, 51-100. sıra 5 elmas. Ülkende o ay en az 10 tüccar sıralamaya girdiyse ilk üç her zaman ödül alır; kalabalık ülkede en üstteki %10 alır. 10'dan azsa yalnız birinci alır. Aynı telefondaki hesaplardan yalnız en üstteki kazanır. Ay, ayın 1'inde 00.00'da (UTC) biter, elmas kendiliğinden gelir.</p>
<p>Kategori, zenginlik ve seviye sıralamalarının ödülü yoktur.</p>`],
["Davet ve paylaşım",`<h1>Davet ve paylaşım</h1>
<h2>Arkadaş daveti</h2>
<p>Davet kodun oyuncu ID'ndir. Arkadaşın kayıt olurken isteğe bağlı Davet kodu alanına senin ID'ni yazar. Oyundan paylaştığın davet bağlantısı bir sayfa açar: Android'de bu sayfadan oyunu kuranın kodu kendiliğinden gelir, iPhone'da kodu kopyalayıp yapıştırmak yeterlidir.</p>
<ul><li>Arkadaşın Seviye 6'ya gelip hesabını Google ya da Apple ile bağlayınca ikinize de ödül verilir.</li>
<li>Misafir hesaplar ve aynı telefondaki hesaplar sayılmaz.</li>
<li>Ödüller posta kutuna düşer; "Al" ile alırsın. Sayılan her arkadaş için 10 elmas, belirli sayılarda da ek kademe ödülü gelir.</li>
<li>Arkadaşın Seviye 6 olunca ikinize de adıyla bir posta gelir: ona seni, sana onu yazar. Her postanın kendi "Al" düğmesi vardır; alana kadar gelen kutunda bekler.</li>
<li>Davet ekranındaki "Davetlerim" sekmesinde kodunla katılan arkadaşlarını, seviyelerini ve ödüle ne kaldığını görürsün. Oyunu indirip kodunu yazmayan kişi listede çıkmaz.</li></ul>
<div class="scroll"><table><tr><th>Sayılan davet</th><th>Kademe ödülü</th><th>Toplam kazandığın</th></tr><tr><td>1</td><td>20 elmas</td><td>30 elmas</td></tr><tr><td>10</td><td>150 elmas</td><td>270 elmas</td></tr><tr><td>20</td><td>230 elmas</td><td>600 elmas</td></tr><tr><td>30</td><td>250 elmas</td><td>950 elmas</td></tr><tr><td>40</td><td>300 elmas</td><td>1350 elmas</td></tr><tr><td>50</td><td>350 elmas</td><td>1800 elmas</td></tr></table></div>
<p>10 davetin toplamı 30 günlük VIP Lite, 20 davetin toplamı 30 günlük VIP eder. Kademeler bir kez alınır.</p>
<h2>Paylaş ekranı</h2>
<p>Elmas mağazasındaki ya da davet ekranındaki "Paylaş" düğmesi sana özel bir görsel hazırlar: şirketin, haftalık kârın ya da elindeki malın gerçek fiyat grafiği ve davet kodun. Instagram, TikTok, WhatsApp, Threads ya da X'i seçersin; uygulama paylaşmaya hazır açılır. Arkadaşına sadece kısa davet yazısını da gönderebilirsin.</p>
<p>Paylaşmanın kendisine ödül verilmez. Ödül, kodunla gelen arkadaşın Seviye 6'ya gelip hesabını bağlayınca ikinize birlikte gelir. Güzel bir an yaşadığında oyun günde en çok bir kez paylaşmayı önerir; kapatman yeterli.</p>
<h2>Canlı etkinlikler</h2>
<p>Zaman zaman bütün tüccarlar için aynı anda etkinlik başlar: kargo hızlanır, kargo ucuzlar, satış hızlanır, seviye puanı artar, tedarik ucuzlar, üretim hızlanır ya da pazaryeri komisyonu düşer. Etkinlik sürerken Merkez'de bir şerit görünür; dokununca neyin değiştiğini ve ne zaman biteceğini okursun. Etki kendiliğinden işler, bir şey açman gerekmez. Etkinlikten önce yola çıkan kargonun süresi değişmez, satıştaki ilanların etkinlik boyunca hızlanır.</p>
<h2>Tradehold satışları <span class="tag">Yakında</span></h2>
<p>Arada sırada Tradehold oyunculara doğrudan mal satar. İki türü var:</p>
<ul><li><b>Fırsat satışı:</b> fiyat sabit ve piyasadan ucuzdur. Stok herkese ortaktır, bitince satış kapanır. Aldığın mal hemen depona girer.</li>
<li><b>Açık artırma:</b> mal partilere bölünür ve her partiyi en yüksek teklif veren alır. Her yeni teklif en az %5 yüksek olmalıdır. Teklif verince tutar kasandan ayrılır; biri seni geçerse aynı anda eksiksiz geri döner. Son dakikada gelen teklif o partiyi 1 dakika uzatır.</li></ul>
<p>Ne satılacağı başlamadan 1 saat önce, adetler ve fiyatlar 30 dakika önce oyunda açıklanır. "Hatırlat" dersen telefonun haber verir. Kazandığın mal depoda yer yoksa kaybolmaz, teslim almanı bekler. Bazı satışlarda kişi başı sınır, seviye şartı ya da bağlı hesap şartı olabilir; ekranda yazar.</p>
<p>Buradan alınan mal piyasa fiyatlarını etkilemez. Açık artırmada öndeki oyuncunun şirket adı herkese görünür.</p>`],
["VIP, video ve elmas",`<h1>VIP, video ve elmas</h1>
<p>Tradehold'da oyun parası satılmaz. Kazanmak her zaman senin kararlarına bağlıdır; para harcamak sadece bekleme süresini kısaltır.</p>
<h2>Videolar (isteğe bağlı)</h2>
<ul><li>Yoldaki kargonun süresini yarıya indirir.</li><li>Satıştaki ilanın yarısını hemen satar.</li><li>Süren araştırmayı 30 dakika kısaltır; 30 dakikadan az kaldıysa bitirir. İki video arası 15 dakika.</li><li>Günlük hediyeyi aldıktan sonra bir video ile aynı hediyeyi bir kez daha alırsın (günde bir).</li><li>Uzun aradan sonra gelen dönüş paketinin süresini bir kez ikiye katlar.</li><li>Sipariş panosunda teslimden sonra yeni siparişi hemen getirir (aynı yerde bir videolu, bir normal bekleme).</li><li>Video bitince ekranın ortasında küçük bir özet çıkar: kaç dakika kazandın, hemen ne kadar para geldi ve piyasa fiyatından ne kadar fazla sattın.</li></ul>
<h2>Elmas mağazası</h2>
<p>Üst çubuktaki elmasa dokununca açılır. Solda dört bölüm var: <b>VIP</b>, <b>Elmas</b>, <b>Elmasla al</b> ve <b>Bedava elmas</b>. Bir karta dokununca sağdaki panelde ne verdiği, gün başına fiyatı ve satın alma düğmesi görünür. Fiyatlar Google Play ya da App Store'dan gelir; yerel para ve vergi dahildir.</p>
<h2>VIP Lite</h2>
<ul><li>Otomatik piyasa takibi: ilan fiyatın piyasayla birlikte kendiliğinden güncellenir.</li><li>Piyasa ekranının tamamı.</li><li>10 fiyat alarmı (herkeste 3).</li><li>Video ödülleri yine videoyla alınır.</li></ul>
<p><b>7, 15 ve 30 günlük paketler</b> tek seferliktir, kendiliğinden yenilenmez. Süre bitince biter; sürüyorsa yeni günler üstüne eklenir. <b>Aylık abonelik</b> gün başına en ucuz seçenektir ve ilk ay yarı fiyatadır.</p>
<h2>VIP <span class="tag">Abonelik</span></h2>
<ul><li>VIP Lite'ın her şeyi.</li><li>Müdür dahil.</li><li>20 fiyat alarmı.</li><li>Reklam yok; video ödülleri video izlemeden, tek dokunuşla gelir.</li><li>Bekleme süreleri ve sınırlar herkesle aynıdır.</li>
<li><b>Piyasa ekranı:</b> Açtığın ülkelerde en çok satanlar, doymuş ürünler, yükselen ve düşenler, son 24 saat ve 1 haftalık ülke ekonomisi. Bu ekran sadece herkesin görebildiği bilgiyi toplar, kâr hesabı yapmaz. VIP olmayan oyuncu kendi ülkesinin ilk 3 satırını görür.</li></ul>
<p>Aylık abonelikte ilk ay yarı fiyattır; tek seferlik 7, 15 ve 30 günlük paketler de vardır. VIP alınca kalan VIP Lite ve müdür günlerin durur, VIP bitince devam eder. İlanlarını kendin takip edersen aynı kazancı VIP olmadan da alırsın.</p>
<h2>Elmas</h2>
<p>Elmas paketleri 50 ile 1.700 elmas arasındadır; büyük paketlerde aynı paraya %41'e kadar daha fazla elmas gelir. <b>İlk elmas alımında 2 kat elmas</b> gelir.</p>
<p>Elmasla VIP Lite (7 gün 90, 15 gün 160, 30 gün 270 elmas) ve VIP günleri (7 gün 225, 15 gün 400, 30 gün 650 elmas) alınır, müdür tutulur. Elmasla oyun parası alınmaz.</p>
<p><b>Bedava elmas:</b> günlük hediye, arkadaş daveti, başarımlar ve haftalık lig elmas verir. Günlük hediyede bir gün kaçırırsan 1. güne dönersin; her gün uğradıkça hediye büyür.</p>
<h2>Teklifler</h2>
<ul><li><b>Başlangıç paketi:</b> her şirket bir kez alabilir. 250 elmas, 7 gün VIP Lite ve sadece bu paketle gelen Kurucu rengi.</li>
<li><b>Aylık elmas kartı:</b> alınca 30 elmas, sonra 30 gün boyunca her gün girip 5 elmas alırsın (toplam 180). Girmediğin günün elması birikmez. Kendiliğinden yenilenmez.</li>
<li><b>Sezon kartı:</b> sezon takvim ayıdır. Görev ödülü aldıkça puan gelir (günlük ve rehber görevi 1, haftalık görev 3). Üst sıradaki ödüller herkese açıktır ve eşit aralıklıdır: iki ödül arasında en çok 2 boş basamak olur; kartı alan alt sıradaki elmasları, 3 gün VIP Lite'ı ve son adımda Sezon rengini de alır. Ay bitince puan sıfırlanır; kazanıp almadığın ödüller ilk girişinde kendiliğinden verilir.</li></ul>
<h2>Görünüm</h2>
<p>Şirket adının rengini değiştirir: üst çubukta ve haftalık ligde herkes görür. Altın, Zümrüt, Yakut, Safir ve Ametist 200'er elmastır; Kurucu ve Sezon renkleri satılmaz. Sadece görünüştür, oyuna hiçbir etkisi yoktur. Her kartın köşesindeki <b>?</b> kartı çevirir ve ne olduğunu yazar.</p>
<p>Abonelik ve satın alma kuralları <a href="terms.html#abonelik">Kullanım Koşulları</a> sayfasında.</p>`],
["Yakında",`<h1>Yakında</h1>
<p>Yol haritasındaki büyük sistemler. Oyunda Profil > Yakında ekranında "Bekliyorum" diyerek hangisini istediğini söyleyebilirsin; önceliği oyuncular belirler.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Yakında</span></b><span>Markanı başkalarına aç. Onlar işletir, sen pay alırsın.</span></a>
<a href="#yakinda"><b>Yeni ülkeler <span class="tag">Yakında</span></b><span>Her ülkenin fiyatı ve talebi farklı.</span></a>
<a href="#yakinda"><b>Yeni üretim hatları <span class="tag">Yakında</span></b><span>Hammaddeden rafa kendi zincirin.</span></a>
<a href="#yakinda"><b>Taşımacılık işi <span class="tag">Yakında</span></b><span>Araçlarınla başkalarının yükünü taşı.</span></a>
<a href="#yakinda"><b>Bayilik <span class="tag">Yakında</span></b><span>Bir markanın bölge bayisi ol.</span></a>
<a href="#yakinda"><b>Ortaklık <span class="tag">Yakında</span></b><span>Başka tüccarlarla birlikte büyük işler yap.</span></a>
</div>`],
["Sık sorulanlar",`<h1>Sık sorulanlar</h1>
<h2>Oyun çevrimdışı oynanır mı?</h2><p>Hayır, internet gerekir. Ama sen oyunda değilken ilanların satılmaya devam eder.</p>
<h2>Para harcamadan ilerleyebilir miyim?</h2><p>Evet. Oyun parası satılmaz; ödeme sadece beklemeyi kısaltır.</p>
<h2>İlerlemem kaybolur mu?</h2><p>Misafir hesap cihaza bağlıdır (telefon ya da tablet). Hesabını Google ile bağlarsan ilerlemen hesabında saklanır.</p>
<h2>Satın aldığım VIP veya elmas görünmüyor.</h2><p>Ayarlar'daki "Satın alımları geri yükle" düğmesini dene. Olmazsa <a href="support.html">Destek</a> sayfasından bize yaz.</p>
<h2>Hesabımı nasıl silerim?</h2><p>Ayarlar > Hesabımı sil. Ayrıntı: <a href="delete-account.html">Hesap silme</a>.</p>
<h2>Bir hata buldum ya da önerim var.</h2><p>Oyundaki destek sohbetinden ya da <a href="support.html">Destek</a> sayfasındaki e-postadan bize ulaş.</p>
<h2>Başka ülkeden başlarsam dezavantajlı olur muyum?</h2><p>Hayır. Ülkeler eşittir ve sıralama ortak oyun değeriyle yapılır.</p>
<h2>Kredimi ödeyemezsem ne olur?</h2><p>%10 gecikme cezası eklenir ve 24 saat ek süre verilir. Ayrıntı: Banka bölümü.</p>
<h2>Üstten çıkan bildirimleri kapatabilir miyim?</h2><p>Evet. Kargo gelince, ilan bitince, araştırma bitince ve banka işlemlerinde üstten kısa bir bildirim iner; aynı türdekiler birleşir. Ayarlar > Bildirimler'den tür tür kapatabilirsin.</p>
<h2>Telefonuma ne sıklıkla bildirim gelir?</h2><p>İşin bitince haber veririz. Yakın zamanda biten işler tek bildirimde birleşir. Oyuna girmedikçe bildirimlerin arası açılır, girince baştan başlar. Gece 23.00-08.00 arası sessizdir; birikenler sabah tek bildirimde gelir. İstediğin türün gece de gelmesini Ayarlar > Bildirimler'deki ay düğmesiyle açabilirsin.</p>`]
]};

W.en={side:"Sections",prev:"Previous",next:"Next",s:[
["What is Tradehold?",`<div class="hero"><div><h1>Buy low, sell high, build a holding.</h1><p>Tradehold is a multiplayer trading game set on the maps of Türkiye, Germany, the UK and Azerbaijan. Source goods from all over the country, build your warehouse and shops, and sell in the same live market as real players.</p><p>Prices are set on the server for everyone together, not on your phone. Your choices move the market, and the market moves your profit.</p></div><img src="logo.png" alt="Tradehold logo"></div>
<h2>The core loop</h2>
<div class="cards">
<a href="#tedarik"><b>Buy</b><span>Every product is made in every province. Near is pricey but fast, far is cheap but slow.</span></a>
<a href="#depo-dukkan"><b>Move</b><span>Goods ship to your warehouse, then on to your shops.</span></a>
<a href="#satis"><b>Sell</b><span>You set the price, online or in your own shops.</span></a>
<a href="#piyasa"><b>Read the market</b><span>Players and daily news move prices every day.</span></a>
<a href="#pazar"><b>Trade with players</b><span>Buy from and sell to other traders on the player market.</span></a>
<a href="#seviye"><b>Grow</b><span>Level up, research, produce and expand abroad.</span></a>
</div>
<div class="tip">The game needs an internet connection. Your listings keep selling on the server while you are offline, and the money goes into your safe automatically.</div>`],
["Getting started",`<h1>Getting started</h1>
<p>When you first open the game, a short welcome guide explains the idea on a single page. Then you make two choices:</p>
<ol><li><b>Pick your category.</b> You buy cheaper in your own category and later produce there. The picker shows how many traders are in each category.</li>
<li><b>Set up your headquarters.</b> You open your HQ and first warehouse in a province and district. Your location decides shipping distances and where your shops sell.</li></ol>
<p>The game then walks you through your first purchase and sale: pick a product in Supply, choose a supplier and quantity, the goods ship to your warehouse, and you list them in Sales at the price you choose.</p>
<h2>Account</h2>
<p>You can start right away as a guest. Linking your account to Google is recommended so you never lose progress. Trading with other players on the player market needs a linked account.</p>
<div class="tip">Forgot something? Tap the question mark on a screen to replay that guide. You can replay the whole guide from Settings > Help.</div>
<h2>Quick access (coming with the new version)</h2>
<p>Six places in the left menu are yours; the seventh is always the More button. Tap More to open a panel on the right and go straight to any screen.</p>
<p>Tap Edit in the panel to arrange your menu: tap two icons in turn, or drag one, and they swap places. The minus sign removes an icon, Default restores the original order. Your order is saved to your account and follows you to another phone.</p>
<h2>Starting country</h2>
<p>You can start in Türkiye, Germany, the United Kingdom or Azerbaijan. The countries are equal: none is easier or harder. Each has its own currency, map and market.</p>
<h2>Start over</h2>
<p>Your choice is not final. In the first 72 hours you can start over once for free from Settings > Start over; after that, 7 days must pass between resets. You cannot reset while you owe the bank. Purchased VIP and gems stay; new-player help is given only once per account and device.</p>`],
["Categories",`<h1>Categories</h1>
<p>There are 12 categories. You pick one at the start: you buy cheaper there and unlock research made for your sector.</p>
<div class="scroll"><table><tr><th>Category</th><th>Category</th></tr>
<tr><td>Textiles</td><td>Electronics</td></tr><tr><td>Cosmetics</td><td>Furniture</td></tr><tr><td>Toys</td><td>Shoes and Bags</td></tr><tr><td>Sports and Outdoor</td><td>Home and Kitchen</td></tr><tr><td>Stationery and Books</td><td>Pets</td></tr><tr><td>Mother and Baby</td><td>Jewellery and Accessories</td></tr></table></div>
<h2>Competition</h2>
<p>A crowded category means many sellers of the same products and pressure on prices. A quieter category is easier. You can also trade products outside your category; you just buy them at a slightly higher price.</p>
<div class="tip">When many traders sell the same product, a red <b>Market saturated</b> tag appears next to it. If your landed cost is above the market price, the buy screen shows a red warning line. You would sell that product at a loss, so look for one with a better margin.</div>
<h2>Pioneer gift</h2>
<p>When a country has far fewer traders in some categories than in the others, those categories show a gift icon on the category screen. At most 3 categories are pioneer categories at a time, and only once the country is busy enough (at least 60 traders).</p>
<p>Start in a pioneer category and for 48 hours (real time), on that category's products only, sales are 15% faster, buying is 5% cheaper and sales give 15% more experience. You also keep the hidden <b>Pioneer</b> achievement badge. The gift is given once per device and not again after a restart.</p>
<div class="tip">The gift gives no money and no permanent power. It puts you about one level ahead in the first days; after a month, pioneers and everyone else are in the same place.</div>`],
["Supply and shipping",`<h1>Supply and shipping</h1>
<p>Every product is made all over the country. You choose which supplier to buy from; nothing is preselected.</p>
<div class="scroll"><table><tr><th></th><th>Buying near</th><th>Buying far</th></tr>
<tr><td>Unit price</td><td>Higher</td><td>Lower</td></tr><tr><td>Shipping cost</td><td>Lower</td><td>Higher</td></tr><tr><td>Delivery time</td><td>Short</td><td>Long</td></tr></table></div>
<p><b>Every product has a size:</b> a coat, boots or a table take far more room than a T-shirt. The buying screen shows it, for example "1 piece = 7 room units"; warehouse, vehicle and shelf fill up by these units.</p>
<p>Distance is calculated in real kilometres from your own warehouse. Nobody can buy both near and cheap; the trade-off is yours.</p>
<h2>Vehicles</h2>
<p>You choose the vehicle for each order. Bigger vehicles carry more in one trip but need to travel well loaded. At first a cargo company carries your goods; at Level 8 you can rent vehicles and at Level 11 buy your own (see Vehicles and garages).</p>
<div class="scroll"><table><tr><th>Vehicle</th><th>Capacity</th><th>Unlock</th></tr>
<tr><td>Pickup</td><td>400 room units</td><td>From the start</td></tr><tr><td>Pickup (bed II)</td><td>800 room units</td><td>Level 3 + research</td></tr><tr><td>Pickup (bed III)</td><td>1,500 room units</td><td>Level 5 + research</td></tr><tr><td>Truck</td><td>4,000 room units</td><td>Level 10 + research</td></tr><tr><td>Semi-truck</td><td>9,000 room units</td><td>Level 16 + research</td></tr></table></div>
<div class="tip">Watch a short video on a shipment on the road to halve the remaining time. With VIP it is a single tap.</div>`],
["Warehouse and shops",`<h1>Warehouse and shops</h1>
<h2>Warehouse</h2>
<p>Your warehouse is at province level. Everything you buy arrives there first. Space is limited: when it is full you cannot buy more until you sell. The game warns you before it fills up.</p>
<h2>Shops</h2>
<p>At level 4 you can open shops in districts. A shop is bought once; there is no rent. Shop sales pay no commission, but an open shop has daily costs: bills and staff. Bigger shops need more staff. Costs run even without sales.</p>
<ul><li>Shop storage, opening and closing, and staff costs come with the new version of the game. In the old version goods go on the shelf by themselves and there are no staff costs.</li>
<li>Goods you send arrive in the shop's storage first. You put them on the shelf yourself and choose the price.</li>
<li>You can close and reopen a shop at any time. A closed shop sells nothing and pays no costs; its goods stay put. Its customers move to the open shops in the same district.</li>
<li>A shop does not close right away when goods run out; its costs keep running. You get a notification shortly before; add goods or close the shop. A shop left empty for 7 days is closed and its costs stop; you are warned 2 days ahead. To reopen it you pay the unpaid costs plus a fee worth one day of costs.</li>
<li>With auto-pay on, costs are paid from your safe. If you turn it off, debt builds up; past two days of costs the shop stops selling.</li>
<li>Shop sales depend on the district's population: bigger districts sell more. Shops in the same district share its demand.</li>
<li>Goods move from your warehouse to your shops. A shop in a far district means higher shipping cost and longer trips.</li></ul>
<h2>Manager</h2>
<p>With 5 shops you can hire a manager, who does two jobs in one tap: fills the shelves of all open shops from your warehouse in the same region and from goods waiting in shop storage; and lists waiting warehouse goods in your free e-commerce slots at market price. Untick any product you want to keep.</p>
<p>The manager is hired with gems: 60 for 7 days, 100 for 15 days, 180 for 30 days. Included in VIP. The manager works only when you tap, and never buys or sells while you are away.</p>`],
["Selling",`<h1>Selling</h1>
<p>On the Sales screen every card is a place to sell: e-commerce or one of your shops. The money you will receive and the expected time are shown before you list.</p>
<h2>E-commerce</h2>
<p>Online customers are run by the game, and your province does not matter. A commission is taken from each sale.</p>
<h2>Shop or e-commerce?</h2>
<p>E-commerce sells fast but takes commission and customer shipping. A shop sells the same amount in roughly twice the time with no commission, so it earns more per unit. A busy district speeds a shop up a little, a small one slows it a little. A full shelf draws more customers; as stock runs low, sales slow down. Rival shops and your own other shops in the same district stretch the time by at most 1.5x; crowding shows mainly in that district's price.</p>
<h2>Price and speed</h2>
<ul><li>Near the market price: steady sales.</li><li>Higher price: more profit, slower sales.</li><li>Lower price: fast sales, but you can make a loss.</li></ul>
<p>Customers buy your goods a few at a time and the money goes into your safe automatically. Your listing price stays fixed while the market moves: if the market rises your listing looks cheap and speeds up; if it falls it slows down. Use "Match market" to reset the price to today's market.</p>
<h2>Sell half now</h2>
<p>Watch a short video on a listing and half the goods sell immediately; the other half sells in half the time. The instant half sells at your price, capped at 10% above the market.</p>
<div class="tip">A listing that used this feature is locked and cannot be removed. You can only move its price as far as the market has moved since then, in the same direction.</div>
<h2>Units per listing</h2>
<p>At first a listing holds up to 50 units. Steps in the e-commerce branch of the tech tree raise this up to 500.</p>
<h2>List everything</h2>
<p>If your warehouses hold several products, one tap lists them all at the market price. You see a summary first, then confirm. If you run out of sale slots, the most valuable goods go first.</p>
<h2>Money movements</h2>
<p>Tap your money at the top to see the latest amounts in and out, each with its reason. When bills are paid automatically, a short red note appears at the top.</p>`],
["Live market and news",`<h1>Live market and news</h1>
<p>In Tradehold prices are set on the server and shared by all players.</p>
<ul><li>When players sell a lot of a product its price falls; when they buy a lot it rises.</li><li>Each product moves its own way: T-shirts can fall while umbrellas rise.</li><li>Prices also drift gently so the market stays alive when few players are online.</li></ul>
<h2>Daily news</h2>
<p>New events happen every day, such as a shortage in a province or a demand boom for a product. The News screen shows today's events and the market report. Whoever reads the news first catches the opportunity first.</p>
<h2>Demand shift</h2>
<p>If a product's price drops a lot, some of its customers move to less-sold products in the same category. So the product everyone avoids can sometimes be an opportunity. The effect is small and capped.</p>
<p>The income and expense report shows where your company earns and spends.</p>`],
["Player market",`<h1>Player market</h1>
<p>The player market is a single world market for all countries. You buy from other traders' listings and sell your own goods to them. You unlock it in the e-commerce branch of the tech tree (after level 10).</p>
<ul><li>Each listing shows the seller's flag and the city of their warehouse.</li>
<li>Sellers set prices in their own currency; you see the price in yours, conversion included. The game converts for you, free of charge.</li>
<li>To buy from a player in another country you need that country's e-commerce license.</li>
<li>Goods you buy arrive at your warehouse. You can sell them online or send them to a shop shelf.</li>
<li>You cannot buy your own listing. Listing prices must stay within a range around the market price.</li>
<li>Trading with other players requires an account linked to Google or Apple.</li></ul>
<div class="tip">Suspicious activity, such as accounts that always trade with the same person, is reviewed by a human; there are no automatic penalties. See the Terms of Use for details.</div>`],
["Levels and XP",`<h1>Levels and XP</h1>
<p>Trading earns you experience points (XP), and XP raises your level. There are 60 levels and progress is deliberately slow: an empire is built over weeks and months, not a few days.</p>
<h2>Where does XP come from?</h2>
<!--v:xp-->
<p>XP from sales depends on your revenue, not the number of items sold. Selling cheap or expensive goods moves you forward at the same fair pace.</p>
<h2>What do levels unlock?</h2>
<!--v:levels-->
<h2>Quests</h2>
<p>The <b>main quest</b> never ends: when one step is done the next one arrives and always points you to a sensible next move. The "Go" button takes you to the right screen. Rewards are money and XP and grow with your level.</p>
<p>Alongside it there are small daily quests that renew every day and, from Level 4, weekly quests that arrive every Monday. Quest rewards are kept modest on purpose: trading is what really grows your company.</p>
<h2>Order board</h2>
<p>The order board opens at Level 5. Customers such as hotels, schools and boutiques ask for a certain amount of a product; if you have it in your warehouse you deliver it and earn money and XP. A new order arrives every few hours. The board starts with one order slot; one more opens at Levels 8, 10, 12 and 15. After a delivery you can watch a video to get the next order without waiting; the following wait in the same slot is a normal one. Declined orders have no video option. VIP members get the same without watching.</p>
<p><b>Urgent orders (coming with the next version):</b> at Level 6 a second section opens on the board. A buyer in a hurry wants a small amount within 30 minutes. You can deliver bit by bit; the money arrives at once and there is no shipping fee. After you complete one, the next arrives in about 15 minutes. If you run out of time there is no penalty, you keep the money for what you delivered and a new order comes right away. The amount grows as you complete more during the day. The first 6 orders of each day pay above market; later ones pay less and reset the next day.</p>
<p><b>Partial delivery:</b> in urgent orders, each part you hand over is paid right away at market price. Complete the order in time and the bonus and extra XP come too; if you run out of time there is no penalty, you just miss the bonus. With the next version normal orders get a "send what you have" button as well: each part ships separately and is paid on arrival. Ship the rest before the order expires and the bonus arrives with the last part. What counts is that the last part leaves in time, not when it arrives, so shipping from a far-away depot is not a disadvantage.</p>
<p>Even when you are away, your shops keep selling until the shelves are empty; there is no day limit.</p>
<div class="tip">Locked systems show only their name and a lock. You discover what's inside when you reach that level.</div>`],
["Tech tree",`<h1>Tech tree</h1>
<p>The tech tree opens at level 7. Research makes your company permanently stronger: cheaper buying, faster shipping, more shops, lower commission and more.</p>
<!--v:rules-->
<h2>Branches</h2>
<!--v:branches-->
<h2>Example path: the Fleet branch</h2>
<!--v:vtree-->
<p>Some nodes have ranks: you research the same node several times to grow its effect. Nodes marked "Coming soon" are visible in the tree but can't be researched yet.</p>`],
["Achievements",`<h1>Achievements</h1>
<p>There are achievements for every play style: sales, supply, logistics, shops, production, market and more. Most have five tiers. Each tier gives a little money and XP, and the higher tiers also give gems.</p>
<!--v:tiers-->
<h2>Achievement groups</h2>
<!--v:agroups-->
<p>Rewards are deliberately small: trading is what really grows you, achievements just celebrate it.</p>
<h2>Secret achievements</h2>
<p>Some achievements don't say how to earn them. You find them by chance or curiosity while playing, and we won't tell you here either.</p>`],
["Production",`<h1>Production</h1>
<p>Production opens at level 15. You extract raw materials at your own facility, turn them into products at your factory and sell them. You build your own chain instead of depending on suppliers, and grow your margin.</p>
<!--v:pflow-->
<h2>Current chains</h2>
<!--v:chains-->
<p>Production is currently available in 5 categories. Facilities and factories produce faster as you upgrade them. Every production run takes some time and earns XP.</p>
<h2>Multi-step production <span class="tag">Coming soon</span></h2>
<p>Production will become the biggest part of the game. A product will need several raw materials and intermediate goods, for example fabric from cotton and dye from flowers for a T-shirt. Over time every category will get production.</p>
<!--v:future-->`],
["Countries",`<h1>Countries</h1>
<p>There are four countries: Türkiye (lira), Germany (euro), the United Kingdom (pound) and Azerbaijan (manat). Each has its own map, news and market. New countries arrive with updates.</p>
<h2>Map</h2>
<p>All four countries open region by region and district by district: Türkiye has 81 provinces and 973 districts, Germany 16 states and 417 districts (with the boroughs of Berlin and Hamburg), the UK 12 regions and 361 local authorities (including London's 33 boroughs), and Azerbaijan 13 economic regions and 88 districts and cities. Tap a country on the map, then tap a region to open its districts.</p>
<p>Warehouses are region level, a shop opens in a district. A busy district brings your shop more customers, a small one fewer. A region's demand also follows its total population: goods sell more easily in crowded regions such as North Rhine-Westphalia, Bavaria or London. Populations come from official statistics.</p>
<h2>Why go abroad?</h2>
<p>Every country produces some goods cheaply and buys others at a high price. Selling a product where it is expensive is usually a little more profitable than selling at home, but as the market moves the gap can close or even reverse. Going abroad adds market and listing room next to your home country; it does not replace it.</p>
<h2>Opening a new country</h2>
<div class="scroll"><table><tr><th>Your country no.</th><th>Level</th><th>Cost (approx., in lira)</th></tr><tr><td>2nd</td><td>14</td><td>200 thousand</td></tr><tr><td>3rd</td><td>19</td><td>2.5 million</td></tr><tr><td>4th</td><td>25</td><td>10 million</td></tr></table></div>
<p>You pay in your own currency and the cost has the same value in every currency. Once a country opens, online selling there opens immediately; warehouse and shop permits come later.</p>
<h2>How do goods travel?</h2>
<ul><li><b>Direct sales:</b> Without a warehouse there, you sell online in that country straight from your home warehouse. Customs and transport are deducted from the sale and delivery takes longer.</li>
<li><b>Warehouse to warehouse:</b> With a warehouse there, you ship goods in bulk and sell locally. This earns more per unit; the first batch arrives slowly.</li></ul>
<p>International transport costs a small percentage of the goods' value and grows with distance. Air is much faster but more expensive.</p>
<div class="tip">Foreign sellers can affect a country's local market only to a limited degree. No country's balance can be broken from outside.</div>
<h2>Trusted Exporter</h2>
<p>The more you sell abroad from a country, the lower your customs for that category there. There are five tiers: Bronze comes in the first days, Diamond takes a few months.</p>
<div class="scroll"><table><tr><th>Tier</th><th>Customs</th></tr><tr><td>Start</td><td>5%</td></tr><tr><td>Bronze</td><td>4.5%</td></tr><tr><td>Silver</td><td>4%</td></tr><tr><td>Gold</td><td>3.5%</td></tr><tr><td>Platinum</td><td>3%</td></tr><tr><td>Diamond</td><td>2.5%</td></tr></table></div>
<ul><li>Only completed sales abroad count. Sending goods to your depot in another country is not enough; once they sell there, they count for the country they left from.</li>
<li>Moving goods around between countries does not help. The same goods count once, and goods that return to their own country do not count. Sales to other players do not count either.</li>
<li>A tier opens when every product of the category reaches its goal. Products that are ahead keep progressing in the background.</li>
<li>Expensive products have lower goals, cheap ones higher. A tier you have earned is never taken back.</li></ul>
<p>Once you open your second country, you can follow your progress in Country details: tap a category to see it product by product.</p>
<h2>Country details</h2>
<p>The <b>Country details</b> button on the Countries screen opens a short summary of that country: local traders, shops and depots, how many traders each category has, and shops and depots province by province. Categories with a Pioneer gift are marked with a gift, and categories where you hold an export tier with a plane. It also shows which category was exported most from that country this month: goods all players sold abroad count, sales between players do not. That line refreshes about once an hour, the other figures every few minutes.</p>`],
["Currency exchange",`<h1>Currency exchange</h1>
<p>In the game, the lira, euro, pound and manat have values close to each other (not real-world rates). Rates are live: they move over time and with players' buying and selling, sometimes one overtakes another, but they always stay around an average value.</p>
<ul><li>The Exchange section of the Bank screen shows a chart of every currency against yours.</li>
<li>Exchanging has a small buy-sell spread. Exchanging very large amounts in a short time adds an extra spread.</li>
<li>A currency that is bought a lot gains value; one that is sold a lot loses value. What counts is the share of that currency's total volume, not one person's amount.</li>
<li>No one can know in advance where rates will go; they are calculated on the server.</li></ul>
<div class="tip">Holding currency can sometimes pay off, but trading is always more profitable.</div>`],
["Bank",`<h1>Bank</h1>
<p>The bank opens at Level 9. You can take a loan or deposit money for interest. Interest rates are the same in every country.</p>
<h2>Loans</h2>
<ul><li>Your credit limit starts small and grows with your level and net worth. Your credit score starts at 0, and at 0 half the limit is open. Every loan repaid on time fills the score slowly (loans that are small for your limit give fewer points). As the score nears 100 the limit rises to 150% and interest drops by up to 25%. Paying late or defaulting lowers the score; defaulting also halves the limit.</li>
<li>Terms are real days (e.g. 1, 3, 7 days) and the interest is known up front; shorter terms are cheaper.</li>
<li><b>Auto-pay:</b> When a loan is due it is paid from your cash automatically and you get a notification.</li>
<li><b>If it cannot be paid:</b> a 10% late fee is added to the remaining debt and you get 24 hours of extra time, with a notification.</li>
<li>If the extra time also runs out, goods in your warehouse are sold cheaply towards the debt; any remaining debt is taken from your income.</li></ul>
<h2>Deposits</h2>
<p>You can lock money for 24 hours to earn interest. The rate is low; trading is always more profitable.</p>
<h2>History and chart</h2>
<p>The History tab of the Bank screen shows your debt and savings on a chart, and your loans, payments and deposits in one list.</p>
<h2>Bank seizure and bankruptcy</h2>
<p>When you can't pay your debt (a loan is overdue, or the debt is larger than what you own), the bank's offer appears on the Bank screen. It is always your choice and never happens by itself. Your goods are not sold to other players; the bank takes them.</p>
<ul>
<li>The bank values everything item by item: goods, products on sale or on the way, vehicles, garages, shops, facilities and depots. It buys each at 55% of its value.</li>
<li><b>If that clears the debt:</b> The bank takes only as much as the debt needs. You go on at the same level with the rest. One level 1 depot always stays yours. This is not a reset, but your credit score may drop.</li>
<li><b>If everything together is not enough:</b> You can go bankrupt. Your level, goods, badges, collection, league and finance records are deleted, and so is the remaining debt. You pick a new category, base and, if you like, a new name. This counts as a reset and cannot be undone.</li>
<li>Diamonds, VIP, your player code and your Google or Apple link always stay. An achievement whose diamonds you already received does not pay them a second time.</li>
</ul>
<div class="tip">You cannot use Start over while you owe the bank.</div>`],
["Vehicles and garages",`<h1>Vehicles and garages</h1>
<p>At first a cargo company carries your goods. At Level 8 you can rent a vehicle by the day, and at Level 11 buy your own.</p>
<ul><li><b>Cargo company:</b> always available; you pay a trip fee and a per-km fee.</li>
<li><b>Rented vehicle:</b> you pay a daily rent and only fuel on trips.</li>
<li><b>Own vehicle:</b> you buy it once and pay fuel and maintenance on trips. If you sell it, you get part of the price back.</li></ul>
<p>Vehicles are kept in garages: trucks in a garage, trains in a rail depot, ships in a shipyard, planes in a hangar. You can rent a garage by the day or buy it. Each garage has limited space.</p>
<h2>Choosing transport</h2>
<p>When buying goods and when shipping between warehouses, you choose the cargo company, your rented vehicle or your own vehicle. The Vehicles screen clearly shows each vehicle's per-km fee, daily rent and fuel; you work out which one suits you.</p>
<p>Vehicles have their own Vehicles tab in the left menu and are unlocked in the Fleet branch of the development tree.</p>
<h2>Vehicle types</h2>
<ul><li><b>Road:</b> pickup, truck (Level 10) and semi-truck (Level 16). The pickup's cargo bed grows with the development tree (400 → 800 → 1,500).</li>
<li><b>Train, ship and plane:</b> each comes in small, medium and large. They can only be used in provinces with a rail line, port or airport; these provinces are marked on the map with small icons.</li>
<li><b>Transfer hub:</b> unlocked in the Fleet branch after ships. If the destination has no port or airport, your goods go to the nearest one and continue by road.</li></ul>
<p>Garages start with 3 spaces and can be upgraded to 5 (Level 10) and 8 (Level 16).</p>
<div class="scroll"><table><tr><th>Vehicle</th><th>Small</th><th>Medium</th><th>Large</th></tr>
<tr><td>Train</td><td>Level 14</td><td>Level 16</td><td>Level 18</td></tr><tr><td>Ship</td><td>Level 19</td><td>Level 21</td><td>Level 23</td></tr><tr><td>Cargo plane</td><td>Level 25</td><td>Level 27</td><td>Level 29</td></tr></table></div>
<p>Each also needs a research in the Fleet branch of the development tree. The transfer hub opens at Level 20.</p>
<h2>Choosing transport</h2>
<p>First you pick carrier, rented vehicle or your own vehicle with small buttons; then the raw details appear below, such as km, daily rent and fuel. Options you haven't unlocked yet look faded and locked.</p>`],
["Leaderboards",`<h1>Leaderboards</h1>
<p>There are four tabs at the top: <b>League</b>, <b>This week</b> (weekly profit, your category), <b>World</b> (wealth, level) and <b>your country</b> (monthly profit, exports, wealth, level). The top 10 are in the middle, 11th and below on the right; each trader's diamond reward is on their own row.</p>
<p>Wealth is your net worth: your cash, your goods in warehouses, on the road and on sale, your vehicles, warehouses and shops. Different currencies are compared by a common game value, so the country you play from does not change your rank.</p>
<div class="tip">Each leaderboard shows the top 100 traders.</div>
<p>The screen opens with <b>Near you</b>: your rank, the traders right above and below you, and how much is left to the next rank. <b>Top 100</b> shows the leaders. Sales made while the week turns over count for the new week, and last week's reward is not lost.</p>
<h2>Weekly league</h2>
<p>Comes with the next version. From level 3, your first sale of the week puts you in a group automatically (usually 20 traders). Your score is that week's trading profit; loans and rewards do not count, sales made while the game is closed do.</p>
<p>The week turns on Monday at 00:00 UTC. The top 5 move up a league, in higher leagues the bottom 5 move down, the rest stay. In smaller groups these numbers shrink in proportion, and nobody moves down if the group is less than half full. Weeks you do not play change nothing.</p>
<p>There are 10 leagues: Street, Town, City, Region, National, Continental, World, Master, Legend, Summit. In the lowest league first place earns 12 diamonds, 2nd-3rd earn 8, 4th-5th earn 5; every higher league adds 2. Your result appears on your first visit of the new week and older weeks stay in your <b>League history</b>. </p>
<p><b>Your rivals:</b> Your group is made of the traders closest to your level: first those at most 1 level apart, then those who play as often as you. If there are not enough traders near you the range opens a little, but the level gap in a group at entry never passes 2-3 up to level 25, 4 at level 40, and normally 10 at any level. So a group can have fewer than 20 traders. But a group has at least 5: smaller ones are joined to the group closest in level on Thursday and Saturday, and only then may the gap pass this limit. If your league has fewer than 5 traders in total, you are all in one group. If you are the only one, your league stays the same and you get 5 diamonds if you made a profit. Money spent does not count.</p>
<p><b>Joining late:</b> New entries close when Friday ends (UTC); if your first sale is on the weekend you wait for Monday. If you join from Thursday on you cannot drop that week, but you can still move up.</p>
<p><b>The weekly profit ranking</b> is separate from the league and covers all traders. It pays diamonds: 1st 70, 2nd-3rd 45, 4th-10th 25, 11th-100th 8.</p>
<h2>Monthly profit and exports</h2>
<p>Every country has two monthly rankings. <b>Monthly profit</b> is your trading profit that month. <b>Exports</b> are your sales to customers outside your home country; sales to players and sales below cost do not count.</p>
<p>Both pay the same: 1st 160, 2nd 100, 3rd 55, 4th-10th 25, 11th-50th 10, 51st-100th 5 diamonds. If at least 10 traders in your country ranked that month, the top three always win; in crowded countries the top 10% win. With fewer than 10, only the first wins. Of several accounts on one phone only the highest wins. The month ends on the 1st at 00:00 UTC and the diamonds arrive by themselves.</p>
<p>Category, wealth and level rankings have no reward.</p>`],
["Invites and sharing",`<h1>Invites and sharing</h1>
<h2>Invite a friend</h2>
<p>Your invite code is your player ID. When signing up, your friend enters your ID in the optional Invite code field. The invite link you share from the game opens a page: on Android the code is filled in automatically when the game is installed from that page; on iPhone just copy and paste the code.</p>
<ul><li>When your friend reaches level 6 and links their account to Google or Apple, you both get a reward.</li>
<li>Guest accounts and accounts on the same phone do not count.</li>
<li>Rewards arrive in your mailbox; collect them with "Claim". Every friend that counts gives 10 gems, and certain totals give an extra tier reward.</li>
<li>When your friend reaches Level 6, you both get a message by name: theirs mentions you, yours mentions them. Each message has its own "Claim" button and waits in your inbox until you collect it.</li>
<li>The "My invites" tab on the invite screen shows friends who joined with your code, their level and what is left until the reward. Someone who installed the game without entering your code is not listed.</li></ul>
<div class="scroll"><table><tr><th>Invites counted</th><th>Tier reward</th><th>Total earned</th></tr><tr><td>1</td><td>20 gems</td><td>30 gems</td></tr><tr><td>10</td><td>150 gems</td><td>270 gems</td></tr><tr><td>20</td><td>230 gems</td><td>600 gems</td></tr><tr><td>30</td><td>250 gems</td><td>950 gems</td></tr><tr><td>40</td><td>300 gems</td><td>1350 gems</td></tr><tr><td>50</td><td>350 gems</td><td>1800 gems</td></tr></table></div>
<p>10 invites add up to 30 days of VIP Lite, 20 invites to 30 days of VIP. Each tier is paid once.</p>
<h2>Share screen</h2>
<p>The "Share" button in the gem store or on the invite screen creates an image just for you: your company, your weekly profit or the real price chart of goods you hold, plus your invite code. Pick Instagram, TikTok, WhatsApp, Threads or X and the app opens ready to share. You can also send a friend just the short invite text.</p>
<p>Sharing itself is not rewarded. The reward comes to both of you when a friend who used your code reaches Level 6 and links their account. After a great moment the game suggests sharing at most once a day; simply close it if you do not want to.</p>
<h2>Live events</h2>
<p>From time to time an event starts for all traders at once: faster cargo, cheaper cargo, faster sales, more experience, cheaper supply, faster production or lower marketplace commission. While it runs you see a strip on the Home screen; tap it to read what changes and when it ends. It works by itself, you do not need to switch anything on. Cargo that left before the event keeps its arrival time, and your open listings sell faster during the event.</p>
<h2>Tradehold sales <span class="tag">Coming soon</span></h2>
<p>Now and then Tradehold sells goods directly to players. There are two kinds:</p>
<ul><li><b>Flash sale:</b> the price is fixed and below the market. Everyone shares the same stock, and the sale ends when it runs out. Your goods go straight to your warehouse.</li>
<li><b>Auction:</b> the goods are split into lots, and the highest bid takes each lot. Every new bid must be at least 5% higher. Your bid is set aside from your cash; if someone outbids you, all of it comes back at once. A bid in the last minute adds 1 minute to that lot.</li></ul>
<p>The goods are revealed in the game 1 hour before the start, quantities and prices 30 minutes before. Tap "Remind me" and your phone will tell you. If your warehouse is full, goods you won are not lost: they wait for you. Some sales have a limit per player, a level requirement or need a linked account; the screen says so.</p>
<p>Goods bought here do not affect market prices. In an auction, the company name of the leading player is visible to everyone.</p>`],
["VIP, videos and gems",`<h1>VIP, videos and gems</h1>
<p>Tradehold never sells in-game money. Earning always depends on your decisions; spending money only shortens waiting times.</p>
<h2>Videos (optional)</h2>
<ul><li>Halve the travel time of a shipment on the road.</li><li>Instantly sell half of a listing.</li><li>Cut a running research by 30 minutes; if less than 30 minutes are left it finishes. 15 minutes between videos.</li><li>After claiming the daily gift, one video gets you the same gift once more (once a day).</li><li>Double the duration of the welcome-back pack once.</li><li>On the order board, get the next order right after a delivery (in the same slot, every other wait).</li><li>After the video a small summary appears in the middle of the screen: minutes saved, money received now and how much above the market price you sold.</li></ul>
<h2>Diamond store</h2>
<p>Tap the diamond on the top bar. On the left there are four sections: <b>VIP</b>, <b>Diamonds</b>, <b>Use diamonds</b> and <b>Free diamonds</b>. Tap a card and the panel on the right shows what it gives, its price per day and the buy button. Prices come from Google Play or the App Store, in your local currency with tax included.</p>
<h2>VIP Lite</h2>
<ul><li>Automatic market tracking: your listing price follows the market by itself.</li><li>The full market screen.</li><li>10 price alerts (everyone has 3).</li><li>Video rewards still need a video.</li></ul>
<p><b>7, 15 and 30 day passes</b> are one-time purchases and never renew. They simply end; if one is running, new days are added on top. The <b>monthly subscription</b> is the cheapest per day, and the first month is half price.</p>
<h2>VIP <span class="tag">Subscription</span></h2>
<ul><li>Everything in VIP Lite.</li><li>Manager included.</li><li>20 price alerts.</li><li>No ads; video rewards arrive with one tap and no video.</li><li>Waits and limits are the same as for everyone.</li>
<li><b>Market screen:</b> best sellers, saturated goods, risers and fallers, and the country economy for the last 24 hours and week in every country you opened. It only gathers what everyone can see and does no profit maths. Players without VIP see the first 3 rows of their own country.</li></ul>
<p>The monthly subscription has a half-price first month; one-time 7, 15 and 30 day passes exist too. When you get VIP, your remaining VIP Lite and manager days pause and continue when VIP ends. If you track your listings yourself, you earn the same without VIP.</p>
<h2>Diamonds</h2>
<p>Diamond packs range from 50 to 1,700 diamonds; bigger packs give up to 41% more diamonds for the same money. <b>Your first diamond purchase gives double diamonds.</b></p>
<p>Diamonds buy VIP Lite days (7 days 90, 15 days 160, 30 days 270) and VIP days (7 days 225, 15 days 400, 30 days 650), and hire the manager. Diamonds never buy game money.</p>
<p><b>Free diamonds:</b> the daily gift, inviting friends, achievements and the weekly league give diamonds. If you miss a day of the daily gift you go back to day 1; it grows each day you come back.</p>
<h2>Offers</h2>
<ul><li><b>Starter pack:</b> each company can buy it once. 250 diamonds, 7 days of VIP Lite and the Founder colour, which only comes in this pack.</li>
<li><b>Monthly diamond card:</b> 30 diamonds right away, then 5 diamonds every day you come in for 30 days (180 in all). Days you skip do not pile up. It never renews.</li>
<li><b>Season card:</b> a season is a calendar month. Claiming quest rewards earns points (daily and guide quests 1, weekly quests 3). The rewards on the top row are open to everyone and evenly spaced, with at most 2 empty steps between two rewards; with the card you also get the bottom row's diamonds, 3 days of VIP Lite and, at the last step, the Season colour. Points reset when the month ends; rewards you earned but did not claim are given on your next visit.</li></ul>
<h2>Looks</h2>
<p>Changes the colour of your company name: everyone sees it on the top bar and in the weekly league. Gold, Emerald, Ruby, Sapphire and Amethyst cost 200 diamonds each; the Founder and Season colours are not sold. Looks only, they change nothing in play. The <b>?</b> on each card turns it over and tells you what it is.</p>
<p>Subscription and purchase rules are on the <a href="terms.html#abonelik">Terms of Use</a> page.</p>`],
["Coming soon",`<h1>Coming soon</h1>
<p>The big systems on our roadmap. In the game, go to Profile > Coming soon and tap "I want this" to tell us which you want; players set the priority.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Soon</span></b><span>Open your brand to others. They run it, you take a share.</span></a>
<a href="#yakinda"><b>New countries <span class="tag">Soon</span></b><span>Every country has different prices and demand.</span></a>
<a href="#yakinda"><b>New production lines <span class="tag">Soon</span></b><span>Your own chain from raw material to shelf.</span></a>
<a href="#yakinda"><b>Haulage business <span class="tag">Soon</span></b><span>Carry other traders' loads with your vehicles.</span></a>
<a href="#yakinda"><b>Dealerships <span class="tag">Soon</span></b><span>Become a brand's regional dealer.</span></a>
<a href="#yakinda"><b>Partnerships <span class="tag">Soon</span></b><span>Do big deals together with other traders.</span></a>
</div>`],
["FAQ",`<h1>Frequently asked questions</h1>
<h2>Can I play offline?</h2><p>No, the game needs internet. But your listings keep selling while you are away.</p>
<h2>Can I progress without paying?</h2><p>Yes. In-game money is never sold; paying only shortens waiting.</p>
<h2>Will I lose my progress?</h2><p>A guest account is tied to the device (phone or tablet). Link your account to Google and your progress is kept with your account.</p>
<h2>My VIP or gems are missing.</h2><p>Try "Restore purchases" in Settings. If that does not help, write to us from the <a href="support.html">Support</a> page.</p>
<h2>How do I delete my account?</h2><p>Settings > Delete my account. Details: <a href="delete-account.html">Account deletion</a>.</p>
<h2>I found a bug or have an idea.</h2><p>Use the in-game support chat or the email on the <a href="support.html">Support</a> page.</p>
<h2>Am I at a disadvantage if I start in another country?</h2><p>No. The countries are equal and rankings use a common game value.</p>
<h2>What happens if I can't repay a loan?</h2><p>A 10% late fee is added and you get 24 extra hours. Details: the Bank section.</p>
<h2>Can I turn off the pop-up notices at the top?</h2><p>Yes. A short notice drops from the top when cargo arrives, a listing ends, research finishes or something happens at the bank; notices of the same kind are merged. You can turn each kind off in Settings > Notifications.</p>
<h2>How often will I get phone notifications?</h2><p>We tell you when your work is done. Things that finish close together share one notification. The longer you stay away, the further apart they get; opening the game resets this. Nights from 23:00 to 08:00 are quiet, and whatever piled up arrives in one notification in the morning. The moon switch in Settings > Notifications lets a type through at night.</p>`]
]};

W.az={side:"Bölmələr",prev:"Əvvəlki",next:"Növbəti",s:[
["Tradehold nədir?",`<div class="hero"><div><h1>Ucuz al, qazancla sat, holdinq qur.</h1><p>Tradehold Türkiyə, Almaniya, Birləşmiş Krallıq və Azərbaycan xəritələrində keçən çoxoyunçulu ticarət oyunudur. Ölkənin hər yerindən mal alırsan, anbarını və mağazalarını qurursan, real oyunçularla eyni canlı bazarda satırsan.</p><p>Qiymətlər telefonunda deyil, serverdə hamı üçün birlikdə müəyyən olunur. Sənin qərarların bazara, bazar da qazancına təsir edir.</p></div><img src="logo.png" alt="Tradehold loqosu"></div>
<h2>Oyunun mahiyyəti</h2>
<div class="cards">
<a href="#tedarik"><b>Al</b><span>Hər məhsul hər bölgədə istehsal olunur. Yaxın baha, amma sürətli; uzaq ucuz, amma yavaşdır.</span></a>
<a href="#depo-dukkan"><b>Daşı</b><span>Mal yüklə anbarına gəlir, oradan mağazalarına gedir.</span></a>
<a href="#satis"><b>Sat</b><span>Onlayn və ya öz mağazalarında qiyməti sən qoyursan.</span></a>
<a href="#piyasa"><b>Bazarı oxu</b><span>Oyunçular və gündəlik xəbərlər qiymətləri hər gün dəyişir.</span></a>
<a href="#pazar"><b>Oyunçularla ticarət</b><span>Oyunçu bazarında başqa tacirlərdən al, onlara sat.</span></a>
<a href="#seviye"><b>Böyü</b><span>Səviyyə qaldır, araşdır, istehsal et, xaricə çıx.</span></a>
</div>
<div class="tip">Oyun internet tələb edir. Sən oflayn olanda da elanların serverdə satılmağa davam edir, pul avtomatik kassana keçir.</div>`],
["Başlanğıc",`<h1>Başlanğıc</h1>
<p>Oyunu ilk açanda qısa xoş gəldin bələdçisi oyunun məntiqini bir səhifədə izah edir. Sonra iki seçim edirsən:</p>
<ol><li><b>Kateqoriyanı seç.</b> Öz kateqoriyanda daha ucuz alırsan və gələcəkdə orada istehsal edirsən. Seçim ekranında hər kateqoriyada neçə tacir olduğu görünür.</li>
<li><b>Mərkəzini qur.</b> Şirkət mərkəzini və ilk anbarı bir bölgə və rayonda açırsan. Yerin mal alarkən yük məsafəsini və mağazalarının harada satacağını müəyyən edir.</li></ol>
<p>Sonra oyun səni addım-addım ilk alışına və ilk satışına aparır: Təchizat bölməsində məhsul seçirsən, təchizatçını və sayı müəyyən edirsən, mal anbarına gəlir, Satış bölməsində qiyməti seçib satışa qoyursan.</p>
<h2>Hesab</h2>
<p>Qonaq kimi dərhal başlaya bilərsən. İrəliləyişin itməsin deyə hesabını Google ilə bağlamağın tövsiyə olunur. Oyunçu bazarında ticarət üçün bağlı hesab lazımdır.</p>
<div class="tip">Nəyisə unutsan, ekrandakı sual işarəsinə toxun, o izah yenidən açılır. Bütün bələdçini Ayarlar > Kömək bölməsindən yenidən izləyə bilərsən.</div>
<h2>Sürətli giriş (yeni versiya ilə gəlir)</h2>
<p>Sol menyuda altı yer sənindir; yeddinci yer həmişə Daha çox düyməsidir. Daha çox'a toxunanda sağda panel açılır, oradan istədiyin ekrana birbaşa girirsən.</p>
<p>Paneldə Düzəlt'ə toxunub menyunu özünə görə düzürsən: iki işarəyə ardıcıl toxun ya da birini sürüklə, yerlərini dəyişirlər. Mənfi işarəsi onu menyudan çıxarır, Standart ilk sıranı qaytarır. Sıran hesabında saxlanır; başqa telefonda da eyni olur.</p>
<h2>Başlanğıc ölkəsi</h2>
<p>Türkiyə, Almaniya, Birləşmiş Krallıq və ya Azərbaycandan istədiyinlə başlaya bilərsən. Ölkələr bərabərdir: heç biri daha asan və ya daha çətin deyil. Hər ölkənin öz pulu, xəritəsi və bazarı var.</p>
<h2>Yenidən başla</h2>
<p>Seçimin qəti deyil. İlk 72 saatda Parametrlər > Yenidən başla ilə bir dəfə pulsuz yenidən başlaya bilərsən; sonra iki sıfırlama arasında 7 gün gözləmək lazımdır. Banka borcun olanda sıfırlama mümkün deyil. Aldığın VIP və almazlar qalır; yeni oyunçu yardımı hər hesab və cihaz üçün yalnız bir dəfə verilir.</p>`],
["Kateqoriyalar",`<h1>Kateqoriyalar</h1>
<p>Oyunda 12 kateqoriya var. Əvvəlcə birini seçirsən: orada alış qiymətin aşağıdır və inkişaf ağacında sənə xüsusi araşdırmalar açılır.</p>
<div class="scroll"><table><tr><th>Kateqoriya</th><th>Kateqoriya</th></tr>
<tr><td>Tekstil</td><td>Elektronika</td></tr><tr><td>Kosmetika</td><td>Mebel</td></tr><tr><td>Oyuncaq</td><td>Ayaqqabı və çanta</td></tr><tr><td>İdman və açıq hava</td><td>Ev və mətbəx</td></tr><tr><td>Dəftərxana və kitab</td><td>Ev heyvanları</td></tr><tr><td>Ana və körpə</td><td>Zinət və aksesuar</td></tr></table></div>
<h2>Rəqabət</h2>
<p>Sıx kateqoriyada eyni məhsulu satan çox olur, qiymətlər sıxılır. Az tacirli kateqoriyada bazar daha rahatdır. Öz kateqoriyandan kənar məhsulları da ala-sata bilərsən, sadəcə bir az baha alırsan.</p>
<div class="tip">Bir məhsulu çox tacir satırsa yanında qırmızı <b>Bazar doydu</b> etiketi çıxır. Qapıdakı maliyyətin bazar qiymətindən yüksəkdirsə alış ekranında qırmızı xəbərdarlıq sətri görünür. O məhsulu zərərinə satarsan, gəliri yüksək başqa məhsula bax.</div>
<h2>Öncül hədiyyəsi</h2>
<p>Bir ölkədə bəzi kateqoriyalarda digərlərinə nisbətən çox az tacir varsa, kateqoriya seçərkən onların yanında hədiyyə nişanı görünür. Eyni anda ən çox 3 kateqoriya öncül olur və bu yalnız ölkə kifayət qədər canlı olanda (ən azı 60 tacir) işə düşür.</p>
<p>Öncül kateqoriya ilə başlasan, 48 saat (real vaxt) yalnız həmin kateqoriyanın məhsullarında: satışlar 15% sürətli, alış 5% ucuz, satışdan təcrübə 15% çox olur. Həmçinin gizli <b>Öncül</b> nailiyyət nişanını həmişəlik alırsan. Hədiyyə hər cihazda bir dəfə verilir, yenidən başlayanda təkrar verilmir.</p>
<div class="tip">Hədiyyə pul və ya qalıcı güc vermir. İlk günlərdə təxminən bir səviyyə önə keçirir; bir ay sonra öncül olan və olmayan oyunçu eyni yerdədir.</div>`],
["Təchizat və yükdaşıma",`<h1>Təchizat və yükdaşıma</h1>
<p>Hər məhsul ölkənin hər yerində istehsal olunur. Hansı təchizatçıdan alacağını sən seçirsən, əvvəlcədən seçilmiş variant yoxdur.</p>
<div class="scroll"><table><tr><th></th><th>Yaxından almaq</th><th>Uzaqdan almaq</th></tr>
<tr><td>Vahid qiyməti</td><td>Baha</td><td>Ucuz</td></tr><tr><td>Yük haqqı</td><td>Aşağı</td><td>Yüksək</td></tr><tr><td>Çatma müddəti</td><td>Qısa</td><td>Uzun</td></tr></table></div>
<p><b>Hər məhsulun bir ölçüsü var:</b> gödəkçə, çəkmə və ya masa köynəkdən çox yer tutur. Alış ekranında "1 ədəd = 7 vahid yer" kimi yazılır; anbar, nəqliyyat və rəf bu vahidlə dolur.</p>
<p>Məsafə real kilometrlə və sənin anbarının yerinə görə hesablanır. Heç kim həm yaxından, həm də ucuz ala bilməz; qərar sənindir.</p>
<h2>Nəqliyyat</h2>
<p>Sifarişdə malı hansı maşınla daşıyacağını seçirsən. Böyük maşın bir dəfəyə çox mal daşıyır, amma dolu getməlidir. Əvvəlcə malını kargo şirkəti daşıyır; Səviyyə 8-də maşın icarəyə götürə, Səviyyə 11-də öz maşınını ala bilərsən (bax: Nəqliyyat və qarajlar).</p>
<div class="scroll"><table><tr><th>Maşın</th><th>Tutum</th><th>Açılma</th></tr>
<tr><td>Pikap</td><td>400 vahid</td><td>Əvvəldən açıq</td></tr><tr><td>Pikap (kuza II)</td><td>800 vahid</td><td>Səviyyə 3 + tədqiqat</td></tr><tr><td>Pikap (kuza III)</td><td>1.500 vahid</td><td>Səviyyə 5 + tədqiqat</td></tr><tr><td>Yük maşını</td><td>4.000 vahid</td><td>Səviyyə 10 + tədqiqat</td></tr><tr><td>Tır</td><td>9.000 vahid</td><td>Səviyyə 16 + tədqiqat</td></tr></table></div>
<div class="tip">Yolda olan yükdə qısa video izləyərək qalan müddəti yarıya endirə bilərsən. VIP-də bu bir toxunuşdur.</div>`],
["Anbar və mağazalar",`<h1>Anbar və mağazalar</h1>
<h2>Anbar</h2>
<p>Anbarın il səviyyəsindədir. Aldığın hər mal əvvəlcə anbara gəlir. Tutumu məhduddur: dolarsa yeni alış edə bilməzsən, əvvəlcə satmalısan. Anbar dolmaq üzrə olanda oyun xəbər verir.</p>
<h2>Mağazalar</h2>
<p>Səviyyə 4-də rayonlarda mağaza aça bilərsən. Mağaza bir dəfə alınır, icarə yoxdur. Mağaza satışından komissiya tutulmur, amma açıq mağazanın hər gün xərci var: hesab və işçilər. Mağaza böyüdükcə işçi artır. Satış olmasa da xərc işləyir.</p>
<ul><li>Mağaza anbarı, açıb-bağlama və işçi xərci oyunun yeni versiyası ilə gəlir. Köhnə versiyada mal rəfə özü çıxır və işçi xərci yoxdur.</li>
<li>Göndərdiyin mal əvvəlcə mağazanın anbarına gəlir. Satılması üçün onu rəfə sən qoyursan və qiymətini sən seçirsən.</li>
<li>Mağazanı istədiyin an bağlayıb aça bilərsən. Bağlı mağaza satış etmir, xərc də ödəmir; içindəki mal qalır. Bağlı mağazanın müştəriləri eyni rayondakı açıq mağazalara paylanır.</li>
<li>Mal bitəndə mağaza dərhal bağlanmır, xərci işləməyə davam edir. Bitməyə yaxın telefonuna bildiriş gəlir; mal qoyursan və ya mağazanı bağlayırsan. 7 gün boş qalan mağaza bağlanır və xərci dayanır; bağlanmasına 2 gün qalmış xəbər verilir. Yenidən açmaq üçün yığılmış xərci və bir günlük xərc qədər açma haqqını ödəyirsən.</li>
<li>Avtomatik ödəniş açıq olanda xərclər kassadan ödənir. Bağlasan borc yığılır; iki günlük xərci keçəndə mağazanın satışı dayanır.</li>
<li>Mağaza satışı rayonun əhalisindən asılıdır: böyük rayonda daha çox satır. Eyni rayondakı mağazalar o rayonun tələbini bölüşür.</li>
<li>Mal anbardan mağazaya daşınır. Uzaq rayonda mağaza daha çox yük haqqı və vaxt deməkdir.</li></ul>
<h2>Müdir</h2>
<p>5 mağazan olanda müdir tuta bilərsən. Müdir iki işi bir toxunuşla görür: bütün açıq mağazaların rəflərini eyni bölgədəki anbarınla və mağaza anbarında gözləyən malla doldurur; anbarlarında gözləyən malı boş elektron ticarət yerlərinə bazar qiymətinə qoyur. Satılmasını istəmədiyin məhsulun işarəsini götürürsən.</p>
<p>Müdir almazla tutulur: 7 gün 60, 15 gün 100, 30 gün 180 almaz. VIP-ə daxildir. Yalnız sən toxunanda işləyir; sən yoxkən alış-satış etmir.</p>`],
["Satış",`<h1>Satış</h1>
<p>Satış ekranında hər kart bir satış yeridir: elektron ticarət və ya mağazaların. Əlinə keçəcək pul və təxmini müddət əvvəlcədən göstərilir.</p>
<h2>Elektron ticarət</h2>
<p>Onlayn alıcıları oyun idarə edir və olduğun bölgə fərq etmir. Hər satışdan komissiya tutulur.</p>
<h2>Mağaza, yoxsa e-ticarət?</h2>
<p>E-ticarət tez satır, amma komissiya və müştəri çatdırılması tutur. Mağaza eyni sayı təxminən iki dəfə uzun müddətdə satır, komissiya yoxdur: hər ədəddən daha çox qazandırır. Sıx rayon mağazanı bir az sürətləndirir, kiçik rayon bir az yavaşladır. Rəfdə çox mal varsa daha çox müştəri gəlir; mal azaldıqca satış yavaşlayır. Rəqib mağazalar və eyni rayondakı öz digər mağazaların satışı ən çox 1,5 dəfə uzadır; sıxlığın əsas təsiri o rayonun qiymətində görünür.</p>
<h2>Qiymət və sürət</h2>
<ul><li>Bazar qiymətinə yaxın: tarazlı satış.</li><li>Baha qiymət: qazanc çox, satış yavaş.</li><li>Ucuz qiymət: sürətli satış, amma zərər edə bilərsən.</li></ul>
<p>Alıcılar malı hissə-hissə alır, pul avtomatik kassana keçir. Elanın qiyməti sabit qalır, bazar isə dəyişir: bazar qalxsa elanın ucuz qalır və sürətlənir, düşsə yavaşlayır. "Bazara uyğunlaşdır" ilə qiyməti bugünkü bazara görə yenidən qura bilərsən.</p>
<h2>Yarısını indi sat</h2>
<p>Elanda qısa video izləsən malın yarısı dərhal satılır, qalan yarısı da yarı müddətdə bitir. Dərhal satılan hissə sənin qiymətinlə satılır, amma bazardan ən çox 10% yuxarı.</p>
<div class="tip">Bu funksiyanı istifadə etdiyin elan kilidlənir və silinə bilməz. Qiymətini də yalnız bazarın o vaxtdan bəri dəyişdiyi qədər, eyni istiqamətdə dəyişə bilərsən.</div>
<h2>Elan başına say</h2>
<p>Əvvəlcə bir elana ən çox 50 ədəd qoya bilərsən. İnkişaf ağacının e-ticarət qolundakı addımlarla bu hədd 500-ə qədər artır.</p>
<h2>Hamısını satışa qoy</h2>
<p>Anbarlarında bir neçə məhsul varsa, bir toxunuşla hamısını bazar qiymətinə satışa qoya bilərsən. Əvvəl xülasəni görürsən, sonra təsdiqləyirsən. Satış yeri çatmasa, dəyərli mallar əvvəl qoyulur.</p>
<h2>Pul hərəkətləri</h2>
<p>Yuxarıdakı puluna toxun: kassana girən və çıxan son məbləğləri səbəbi ilə görürsən. Hesablar özü ödənəndə yuxarıda qısa qırmızı qeyd çıxır.</p>`],
["Canlı bazar və xəbərlər",`<h1>Canlı bazar və xəbərlər</h1>
<p>Tradehold-da qiymətlər serverdə, bütün oyunçular üçün ortaq müəyyən olunur.</p>
<ul><li>Oyunçular bir məhsulu çox satsa qiyməti düşür, çox alsa qalxır.</li><li>Hər məhsul öz yolu ilə gedir: köynək düşərkən çətir qalxa bilər.</li><li>Oyunçu az olanda da bazar boş qalmasın deyə qiymətlər yüngülcə dalğalanır.</li></ul>
<h2>Gündəlik xəbərlər</h2>
<p>Hər gün yeni hadisələr olur: bir bölgədə qıtlıq, bir məhsulda tələb partlayışı kimi. Xəbərlər ekranında bugünkü hadisələri və bazar hesabatını görürsən. Xəbəri ilk oxuyan fürsəti ilk tutur.</p>
<h2>Tələb sürüşməsi</h2>
<p>Bir məhsulun qiyməti çox düşərsə, müştərilərinin bir hissəsi eyni kateqoriyada daha az satılan məhsullara keçir. Ona görə hamının qaçdığı məhsul bəzən fürsət olur. Bu təsir kiçikdir və tavanlıdır.</p>
<p>Gəlir-xərc hesabatında şirkətinin haradan qazanıb haraya xərclədiyini görə bilərsən.</p>`],
["Oyunçu bazarı",`<h1>Oyunçu bazarı</h1>
<p>Oyunçu bazarı bütün ölkələr üçün vahid dünya bazarıdır. Digər tacirlərin elanlarından mal alır, öz malını onlara satırsan. Bazarı inkişaf ağacının e-ticarət qolundan açırsan (10-cu səviyyədən sonra).</p>
<ul><li>Hər elanda satıcının bayrağı və anbarının yerləşdiyi şəhər görünür.</li>
<li>Satıcı qiyməti öz pulu ilə qoyur; sən qiyməti öz pulunla, mübadilə daxil görürsən. Pulu oyun özü çevirir, pulsuzdur.</li>
<li>Başqa ölkədəki oyunçudan almaq üçün o ölkənin e-ticarət lisenziyan olmalıdır.</li>
<li>Bazardan aldığın mal anbarına gəlir. Onu e-ticarətdə sata və ya mağazanın rəfinə göndərə bilərsən.</li>
<li>Öz elanını ala bilməzsən. Elan qiymətləri bazar qiymətinin müəyyən aşağı və yuxarı aralığında olmalıdır.</li>
<li>Oyunçular arası ticarət üçün hesabın Google və ya Apple ilə bağlı olmalıdır.</li></ul>
<div class="tip">Həmişə eyni şəxslə alış-veriş edən hesablar kimi şübhəli əməliyyatları insan yoxlayır; avtomatik cəza verilmir. Ətraflı: İstifadə Şərtləri.</div>`],
["Səviyyə və təcrübə",`<h1>Səviyyə və təcrübə</h1>
<p>Ticarət etdikcə təcrübə xalı (XP) qazanır və səviyyə atlayırsan. Oyunda 60 səviyyə var və irəliləyiş bilərəkdən yavaş saxlanılır: imperiya bir neçə günə deyil, həftələr və aylar ərzində qurulur.</p>
<h2>Təcrübə haradan gəlir?</h2>
<!--v:xp-->
<p>Satışdan gələn XP satdığın ədədə deyil, dövriyyənə bağlıdır. Belə ki, ucuz məhsul satan da, baha məhsul satan da eyni ədalətli sürətlə irəliləyir.</p>
<h2>Səviyyə ilə nələr açılır?</h2>
<!--v:levels-->
<h2>Tapşırıqlar</h2>
<p><b>Əsas tapşırıq</b> heç bitmir: biri bitəndə yenisi gəlir və səni həmişə növbəti məntiqli addıma yönləndirir. "Get" düyməsi səni lazımi ekrana aparır. Mükafatı pul və XP-dir, səviyyən artdıqca böyüyür.</p>
<p>Yanında hər gün yenilənən kiçik gündəlik tapşırıqlar və Səviyyə 4-dən etibarən hər bazar ertəsi gələn həftəlik tapşırıqlar var. Tapşırıq mükafatları bilərəkdən ölçülü saxlanılır: səni əsl böyüdən ticarətdir.</p>
<h2>Sifariş lövhəsi</h2>
<p>Səviyyə 5-də sifariş lövhəsi açılır. Otel, məktəb, butik kimi müştərilər müəyyən məhsuldan müəyyən say istəyir; mal anbarında varsa təhvil verirsən, pul və XP qazanırsan. Yeni sifariş bir neçə saatdan bir gəlir. Lövhə bir sifarişlə başlayır; Səviyyə 8, 10, 12 və 15-də bir sifariş yeri də açılır. Sifarişi çatdırandan sonra istəsən video izləyib yenisini gözləmədən gətirə bilərsən; eyni yerdə növbəti gözləmə adi qaydada keçir. Rədd etdiyin sifarişdə video yoxdur. VIP üzvlər eyni haqdan video izləmədən istifadə edir.</p>
<p><b>Təcili sifarişlər (yeni versiya ilə gəlir):</b> Səviyyə 6-da lövhədə ikinci bölmə açılır. Tələsən alıcı 30 dəqiqə ərzində az miqdarda mal istəyir. Əlindəkini hissə-hissə verə bilərsən; pul dərhal gəlir, karqo ödəmirsən. Tamamlayandan təxminən 15 dəqiqə sonra yenisi gəlir. Çatdıra bilməsən cərimə yoxdur, verdiklərinin pulu səndə qalır və dərhal yeni sifariş gəlir. Gün ərzində tamamladıqca istənən miqdar artır. Hər gün ilk 6 sifariş bazardan yuxarı ödəyir; sonrakıların ödənişi azalır və ertəsi gün yenilənir.</p>
<p><b>Hissə-hissə təhvil:</b> Təcili sifarişdə verdiyin hər hissənin pulu bazar qiymətindən dərhal gəlir. Sifarişi vaxtında tamamlasan bonus və əlavə XP də gəlir; çatdıra bilməsən cərimə yoxdur, sadəcə bonus gəlmir. Yeni versiya ilə adi sifarişlərdə də "əlindəkini göndər" düyməsi gəlir: hər hissə ayrıca karqo ilə gedir, pulu çatanda gəlir. Qalanını sifariş vaxtı bitmədən yola salsan son hissə çatanda bonus da gəlir. Vacib olan son hissənin vaxtında yola çıxmasıdır, çatması yox; uzaq anbardan göndərən oyunçu zərər görmür.</p>
<p>Oyuna girməsən də mağazaların rəfdəki mal bitənə qədər satmağa davam edir; gün məhdudiyyəti yoxdur.</p>
<div class="tip">Kilidli sistemlərin yalnız adı və kilidi görünür. İçini o səviyyəyə çatanda kəşf edirsən.</div>`],
["İnkişaf ağacı",`<h1>İnkişaf ağacı</h1>
<p>Səviyyə 7-də inkişaf ağacı açılır. Tədqiqatlar şirkətini daimi olaraq gücləndirir: daha ucuz alış, daha sürətli daşıma, daha çox mağaza, daha aşağı komissiya və s.</p>
<!--v:rules-->
<h2>Budaqlar</h2>
<!--v:branches-->
<h2>Nümunə yol: Nəqliyyat parkı qolu</h2>
<!--v:vtree-->
<p>Bəzi düyünlər mərhələlidir: eyni tədqiqatı bir neçə dəfə edib təsirini artırırsan. "Tezliklə" yazılan düyünlər ağacda görünür, amma hələ açılmır.</p>`],
["Nailiyyətlər",`<h1>Nailiyyətlər</h1>
<p>Hər oyun tərzi üçün nailiyyətlər var: satış, təchizat, logistika, mağaza, istehsal, bazar və daha çoxu. Çoxu beş mərhələlidir. Hər mərhələ bir az pul və XP, yuxarı mərhələlər isə almaz da verir.</p>
<!--v:tiers-->
<h2>Nailiyyət qrupları</h2>
<!--v:agroups-->
<p>Mükafatlar bilərəkdən kiçik saxlanılır: səni əsl böyüdən ticarətdir, nailiyyət isə sadəcə bunu qeyd edir.</p>
<h2>Gizli nailiyyətlər</h2>
<p>Bəzi nailiyyətlərin necə qazanıldığı yazılmır. Oynayarkən təsadüfən və ya maraqla tapırsan; burada da demirik.</p>`],
["İstehsal",`<h1>İstehsal</h1>
<p>Səviyyə 15-də istehsal açılır. Xammalı öz müəssisəndə çıxarır, fabrikində məhsula çevirir və satırsan. Təchizatçıdan asılı qalmadan öz zəncirini qurur, qazancını artırırsan.</p>
<!--v:pflow-->
<h2>Hazırkı zəncirlər</h2>
<!--v:chains-->
<p>Hazırda 5 kateqoriyada istehsal var. Müəssisə və fabriklər səviyyəsi artdıqca daha sürətli istehsal edir. Hər istehsal müəyyən vaxt aparır və XP qazandırır.</p>
<h2>Çoxaddımlı istehsal <span class="tag">Tezliklə</span></h2>
<p>İstehsal oyunun ən böyük hissəsi olacaq. Bir məhsul bir neçə xammal və aralıq məhsul tələb edəcək; məsələn, futbolka üçün pambıqdan parça, çiçəkdən boya. Zamanla bütün kateqoriyalara istehsal gələcək.</p>
<!--v:future-->`],
["Ölkələr",`<h1>Ölkələr</h1>
<p>Oyunda dörd ölkə var: Türkiyə (lirə), Almaniya (avro), Birləşmiş Krallıq (funt) və Azərbaycan (manat). Hər birinin öz xəritəsi, xəbərləri və bazarı var. Yeni ölkələr yeniləmələrlə əlavə olunur.</p>
<h2>Xəritə</h2>
<p>Dörd ölkənin xəritəsi bölgə-bölgə və rayon-rayon açılır: Türkiyədə 81 il və 973 rayon, Almaniyada 16 federal torpaq və 417 rayon (Berlin və Hamburqun dairələri ilə), Birləşmiş Krallıqda 12 region və 361 yerli idarə (Londonun 33 dairəsi daxil), Azərbaycanda 13 iqtisadi rayon və 88 rayon və şəhər. Xəritədə ölkəyə toxun, sonra bölgəyə toxunub rayonlarını aç.</p>
<p>Anbar bölgə səviyyəsindədir, mağaza bir rayonda açılır. Sıx rayonda mağazan daha çox müştəri tapır, kiçik rayonda daha az. Bölgənin tələbi də ümumi əhalisindən gəlir: Şimali Reyn-Vestfaliya, Bavariya və ya London kimi sıx bölgələrdə mal daha asan satılır. Əhali rəsmi statistikadan gəlir.</p>
<h2>Niyə xaricə?</h2>
<p>Hər ölkə bəzi malları ucuz istehsal edir, bəzilərini baha alır. Malı baha olduğu ölkədə satmaq adətən evdə satmaqdan bir az daha gəlirlidir; amma bazar dəyişdikcə bu fərq bağlana, hətta tərsinə dönə bilər. Xarici bazar ana ölkənin yerinə deyil, yanına əlavə bazar və elan yeri açır.</p>
<h2>Yeni ölkə açmaq</h2>
<div class="scroll"><table><tr><th>Neçənci ölkən</th><th>Səviyyə</th><th>Qiymət (təxminən, lirə ilə)</th></tr><tr><td>2-ci</td><td>14</td><td>200 min</td></tr><tr><td>3-cü</td><td>19</td><td>2,5 milyon</td></tr><tr><td>4-cü</td><td>25</td><td>10 milyon</td></tr></table></div>
<p>Qiyməti öz pulunla ödəyirsən və o, hər pulda eyni dəyərdədir. Ölkə açılan kimi orada e-ticarət dərhal açılır; anbar və mağaza icazələri sonra gəlir.</p>
<h2>Mal necə gedir?</h2>
<ul><li><b>Birbaşa satış:</b> Orada anbar açmadan, öz ölkəndəki anbardan o ölkənin e-ticarətində sata bilərsən. Gömrük və yol haqqı satışdan tutulur, çatdırılma daha uzun çəkir.</li>
<li><b>Anbardan anbara göndəriş:</b> Orada anbar açanda malı topdan göndərib yerli satırsan. Ədəd başına daha gəlirlidir; ilk partiya yavaş gəlir.</li></ul>
<p>Beynəlxalq daşıma haqqı malın dəyərinin kiçik bir faizidir və məsafə ilə artır. Təyyarə çox daha sürətli, amma daha bahadır.</p>
<div class="tip">Xarici satıcılar bir ölkənin yerli bazarına yalnız məhdud təsir edə bilər. Heç bir ölkənin balansı kənardan pozula bilməz.</div>
<h2>Etibarlı İxracatçı</h2>
<p>Bir ölkədən xaricə satdıqca həmin ölkədə o kateqoriyanın gömrüyü pillə-pillə azalır. Beş pillə var: birincisi ilk günlərdə gəlir, sonuncusu bir neçə ay istəyir.</p>
<div class="scroll"><table><tr><th>Pillə</th><th>Gömrük</th></tr><tr><td>Başlanğıc</td><td>5%</td></tr><tr><td>Bürünc</td><td>4,5%</td></tr><tr><td>Gümüş</td><td>4%</td></tr><tr><td>Qızıl</td><td>3,5%</td></tr><tr><td>Platin</td><td>3%</td></tr><tr><td>Almaz</td><td>2,5%</td></tr></table></div>
<ul><li>Yalnız xaricdə tamamlanan satış sayılır. Malı başqa ölkədəki anbarına göndərmək tək başına bəs etmir; orada satılanda malın çıxdığı ölkəyə yazılır.</li>
<li>Malı ölkələr arasında dolaşdırmaq irəlilətmir. Eyni mal bir dəfə sayılır, öz ölkəsinə qayıdan mal sayılmır. Başqa oyunçulara satış da sayılmır.</li>
<li>Kateqoriyadakı bütün məhsullar hədəfə çatanda pillə açılır. Öndə gedən məhsullar arxada irəliləməyə davam edir.</li>
<li>Bahalı məhsulda hədəf az, ucuz məhsulda çoxdur. Qazanılan pillə geri alınmır.</li></ul>
<p>İkinci ölkəni açanda irəliləyişini Ölkə detallarında görürsən: bir kateqoriyaya toxun, məhsul-məhsul vəziyyət açılır.</p>
<h2>Ölkə detalları</h2>
<p>Ölkələr ekranındakı <b>Ölkə detalları</b> düyməsi həmin ölkənin qısa xülasəsini açır: yerli tacir, mağaza və anbar sayı, hər kateqoriyada neçə tacir olduğu və rayonlar üzrə mağaza və anbar bölgüsü. Öncül hədiyyəsi olan kateqoriyalar hədiyyə, ixrac pillən olan kateqoriyalar təyyarə nişanı ilə işarələnir. Həmçinin bu ay həmin ölkədən ən çox hansı kateqoriyanın ixrac edildiyi yazılır: bütün oyunçuların xaricdə satdığı mal sayılır, oyunçular arası satış sayılmır. Bu sətir təxminən saatda bir, digər rəqəmlər bir neçə dəqiqədən bir yenilənir.</p>`],
["Valyuta",`<h1>Valyuta</h1>
<p>Oyunda lirə, avro, funt və manat bir-birinə yaxın dəyərlərdədir (real məzənnələr deyil). Məzənnələr canlıdır: zamanla və oyunçuların alış-satışı ilə dəyişir, bəzən biri digərini keçir, amma həmişə orta dəyər ətrafında qalır.</p>
<ul><li>Bank ekranının Valyuta bölməsində hər pulun sənin pulunla qrafikini görürsən.</li>
<li>Pul dəyişəndə kiçik alış-satış fərqi var. Çox böyük məbləğləri qısa müddətdə dəyişmək əlavə fərq yaradır.</li>
<li>Çox alınan pul dəyər qazanır, çox satılan dəyər itirir. Təsiri bir nəfərin məbləği deyil, o pulun ümumi həcmindəki payı müəyyən edir.</li>
<li>Məzənnələrin hara gedəcəyini heç kim əvvəlcədən bilə bilməz; hesablama serverdə aparılır.</li></ul>
<div class="tip">Valyuta saxlamaq bəzən qazandıra bilər, amma ticarət həmişə daha gəlirlidir.</div>`],
["Bank",`<h1>Bank</h1>
<p>Bank Səviyyə 9-da açılır. Kredit götürə və ya pulunu faizə qoya bilərsən. Faiz dərəcələri hər ölkədə eynidir.</p>
<h2>Kredit</h2>
<ul><li>Kredit limitin kiçik başlayır; səviyyənə və xalis aktivlərinə görə böyüyür. Kredit balın 0-dan başlayır və 0-da limitin yarısı açıqdır. Vaxtında bağladığın hər kredit balı yavaş-yavaş doldurur (limitinə görə kiçik kreditlər daha az bal verir). Bal 100-ə yaxınlaşdıqca limit 150%-ə çıxır, faiz 25%-ə qədər düşür. Gecikdirsən və ya ödəməsən bal düşür; ödəməsən limit həm də yarıya düşür.</li>
<li>Müddətlər real gündür (məs. 1, 3, 7 gün) və faiz əvvəlcədən bəllidir; qısa müddət daha ucuzdur.</li>
<li><b>Avtomatik ödəniş:</b> Müddət bitəndə borc kassandan özü ödənir, sənə bildiriş gəlir.</li>
<li><b>Ödənilməsə:</b> Qalan borca 10% gecikmə cəriməsi əlavə olunur və 24 saat əlavə vaxt verilir; bildiriş gəlir.</li>
<li>Əlavə vaxt da bitərsə anbardakı malın ucuz satılaraq borca sayılır; qalan borc gəlirindən tutulur.</li></ul>
<h2>Əmanət</h2>
<p>Pulunu 24 saat kilidli şəkildə faizə qoya bilərsən. Faiz aşağıdır; ticarət həmişə daha gəlirlidir.</p>
<h2>Tarixçə və qrafik</h2>
<p>Bank ekranının Tarixçə bölməsində borcunu və yığımını qrafikdə, kreditlərini, ödənişlərini və əmanətlərini bir siyahıda görürsən.</p>
<h2>Bank müsadirəsi və iflas</h2>
<p>Borcunu ödəyə bilməyəndə (kreditin gecikib və ya borcun varlığını aşıb) Bank ekranında bankın təklifi çıxır. Bu həmişə sənin qərarındır, öz-özünə olmur. Malların başqa oyunçulara satılmır, bank alır.</p>
<ul>
<li>Bank hər şeyə bir-bir dəyər verir: mallar, satışdakı və yoldakı məhsullar, nəqliyyat, qarajlar, mağazalar, müəssisələr və anbarlar. Hər birini dəyərinin 55%-nə alır.</li>
<li><b>Borcun bağlanırsa:</b> Bank yalnız borcuna yetəcək qədərini alır. Eyni səviyyədə, qalanlarla davam edirsən. 1. səviyyə bir anbar həmişə səndə qalır. Bu sıfırlama sayılmır, amma kredit xalın azala bilər.</li>
<li><b>Hər şey alınsa da çatmırsa:</b> İflas edə bilərsən. Səviyyə, mallar, nişanlar, kolleksiya, liqa və gəlir-xərc qeydin silinir, qalan borcun da silinir. Yeni kateqoriya, mərkəz və istəsən yeni ad seçib təmiz başlayırsan. Bu sıfırlama sayılır və geri qaytarılmır.</li>
<li>Almazların, VIP, oyunçu kodun və Google və ya Apple bağlantın həmişə qalır. Almazı əvvəl alınmış nailiyyət yenidən qazanılanda ikinci dəfə almaz vermir.</li>
</ul>
<div class="tip">Banka borcun olanda Yenidən başla istifadə edilə bilməz.</div>`],
["Nəqliyyat və qarajlar",`<h1>Nəqliyyat və qarajlar</h1>
<p>Əvvəlcə mallarını kargo şirkəti daşıyır. Səviyyə 8-də günlük icarə maşını götürə, Səviyyə 11-də öz nəqliyyatını ala bilərsən.</p>
<ul><li><b>Kargo şirkəti:</b> həmişə hazırdır; reys haqqı və km başına haqq ödəyirsən.</li>
<li><b>İcarə nəqliyyatı:</b> günlük icarə ödəyirsən, reyslərdə yalnız yanacaq ödəyirsən.</li>
<li><b>Öz nəqliyyatın:</b> bir dəfə alırsan, reyslərdə yanacaq və texniki xidmət ödəyirsən. Satsan, qiymətinin bir hissəsini geri alırsan.</li></ul>
<p>Nəqliyyat qarajda saxlanılır: yük maşınları qarajda, qatarlar depoda, gəmilər tərsanədə, təyyarələr anqarda. Qarajı günlük icarə ilə götürə və ya ala bilərsən. Hər qarajın yeri məhduddur.</p>
<h2>Daşıma seçimi</h2>
<p>Mal alanda və anbarlar arası göndəriş edəndə kargo şirkəti, icarə nəqliyyatın və ya öz nəqliyyatın arasından seçirsən. Nəqliyyat ekranında hər nəqliyyatın km başına haqqı, günlük icarəsi və yanacağı açıq yazılıb; hansının sənə uyğun olduğunu özün hesablayırsan.</p>
<p>Nəqliyyat sol menyudakı ayrıca Nəqliyyat bölməsindədir və inkişaf ağacının Donanma qolundan açılır.</p>
<h2>Nəqliyyat növləri</h2>
<ul><li><b>Quru:</b> pikap, yük maşını (Səviyyə 10) və tır (Səviyyə 16). Pikapın kuzası inkişaf ağacı ilə böyüyür (400 → 800 → 1.500).</li>
<li><b>Qatar, gəmi və təyyarə:</b> hər birinin kiçik, orta və böyük ölçüsü var. Yalnız dəmir yolu, liman və ya hava limanı olan bölgələrdə istifadə olunur; bu bölgələr xəritədə kiçik işarələrlə göstərilir.</li>
<li><b>Aktarma mərkəzi:</b> Nəqliyyat parkı qolunda gəmidən sonra açılır. Çatdırılma bölgəsində liman və ya hava limanı yoxdursa, malın ən yaxın limana/hava limanına gedir, oradan quru yolla davam edir.</li></ul>
<p>Qarajlar 3 yerlə başlayır, inkişaf etdirəndə 5 (Səviyyə 10) və 8 yerə (Səviyyə 16) çıxır.</p>
<div class="scroll"><table><tr><th>Nəqliyyat</th><th>Kiçik</th><th>Orta</th><th>Böyük</th></tr>
<tr><td>Qatar</td><td>Səviyyə 14</td><td>Səviyyə 16</td><td>Səviyyə 18</td></tr><tr><td>Gəmi</td><td>Səviyyə 19</td><td>Səviyyə 21</td><td>Səviyyə 23</td></tr><tr><td>Yük təyyarəsi</td><td>Səviyyə 25</td><td>Səviyyə 27</td><td>Səviyyə 29</td></tr></table></div>
<p>Hər biri inkişaf ağacının Nəqliyyat parkı qolunda bir tədqiqat da istəyir. Aktarma mərkəzi Səviyyə 20-də açılır.</p>
<h2>Seçim ekranı</h2>
<p>Əvvəlcə kiçik düymələrlə kargo şirkəti, icarə maşını və ya öz nəqliyyatın arasında seçirsən; seçəndə altında km, günlük icarə və yanacaq kimi xam məlumatlar çıxır. Hələ açmadığın seçimlər solğun və kilidli görünür.</p>`],
["Reytinq",`<h1>Reytinq</h1>
<p>Ekranın üstündə dörd bölmə var: <b>Liqa</b>, <b>Bu həftə</b> (həftəlik gəlir, kateqoriyan), <b>Dünya</b> (sərvət, səviyyə) və <b>ölkən</b> (aylıq gəlir, ixracat, sərvət, səviyyə). Ortada ilk 10, sağda 11-ci yerdən sonrası durur; almaz mükafatı hər tacirin öz sətrində yazılır.</p>
<p>Sərvət xalis aktivlərindir: nağd pulun, anbardakı, yoldakı və satışdakı malın, nəqliyyatın, anbarların və mağazaların. Fərqli pullar ortaq oyun dəyəri ilə müqayisə olunur, beləliklə hansı ölkədən oynadığın yerini dəyişmir.</p>
<div class="tip">Hər reytinqdə ilk 100 tacir görünür.</div>
<p>Ekran əvvəl <b>Sənə yaxın</b> siyahısını açır: sənin yerin, dərhal üstündəki və altındakı tacirlər və bir üst yerə nə qədər qaldığı. <b>İlk 100</b> düyməsi zirvəni göstərir. Həftə dəyişərkən etdiyin satış yeni həftəyə yazılır, keçən həftənin mükafatı itmir.</p>
<h2>Həftəlik liqa</h2>
<p>Yeni versiya ilə gəlir. 3. səviyyədən sonra həftənin ilk satışını edəndə özü bir qrupa girirsən (çox vaxt 20 tacir). Xalın həmin həftəki ticarət mənfəətindir; kredit və mükafatlar sayılmır, oyun bağlı olanda edilən satışlar sayılır.</p>
<p>Həftə bazar ertəsi 00:00-da (UTC) dəyişir. İlk 5 üst liqaya qalxır, üst liqalarda son 5 bir alta düşür, ortadakılar liqada qalır. Natamam qrupda bu saylar mütənasib azalır, qrup yarıdan azdırsa heç kim düşmür. Oynamadığın həftə liqan dəyişmir.</p>
<p>10 liqa var: Məhəllə, Rayon, Şəhər, Bölgə, Ölkə, Qitə, Dünya, Usta, Əfsanə, Zirvə. Ən aşağı liqada birinci 12, 2-3-cü yer 8, 4-5-ci yer 5 almaz qazanır; hər üst liqada 2 almaz artır. Yeni həftənin ilk girişində nəticəni görürsən, köhnə həftələr <b>Liqa tarixçəsi</b>ndə qalır. </p>
<p><b>Rəqiblərin:</b> Qrupundakı tacirlər səviyyəsi sənə ən yaxın olanlardır: əvvəl aranızda ən çox 1 səviyyə fərq olanlara, sonra sənin qədər tez-tez oynayanlara baxılır. Yaxınında kifayət qədər tacir yoxdursa aralıq bir az açılır, amma qrupda səviyyə fərqi girişdə 25-ci səviyyəyə qədər 2-3-ü, 40-cı səviyyədə 4-ü, adətən 10-u keçmir. Buna görə qrup 20-dən az ola bilər. Amma qrup ən azı 5 nəfərdir: az qalan qrup cümə axşamı və şənbə səviyyəsi ən yaxın qrupa əlavə olunur, yalnız bunun üçün səviyyə fərqi bu həddi keçə bilər. Liqanda cəmi 5 tacir yoxdursa, hamınız eyni qrupdasınız. Tək qalsan liqan dəyişmir, mənfəət etmisənsə 5 almaz alırsan. Xərclənən pula baxılmır.</p>
<p><b>Gec giriş:</b> Yeni giriş cümə bitəndə (UTC) bağlanır, ilk satışını həftə sonu edən bazar ertəsini gözləyir. Cümə axşamından başlayaraq girən həmin həftə aşağı düşmür, amma yaxşı oynasa qalxa bilər.</p>
<p><b>Həftəlik mənfəət sıralaması</b> liqadan ayrıdır, bütün tacirlər arasındadır və almaz verir: birinci 70, 2-3-cü yer 45, 4-10-cu yer 25, 11-100-cü yer 8.</p>
<h2>Aylıq gəlir və ixracat</h2>
<p>Hər ölkənin iki aylıq reytinqi var. <b>Aylıq gəlir</b> həmin ayın ticarət mənfəətidir. <b>İxracat</b> öz ölkəndən kənardakı müştərilərə satışındır; oyunçulara satış və maya dəyərindən aşağı satış sayılmır.</p>
<p>İkisi də eyni mükafatı verir: birinci 160, ikinci 100, üçüncü 55, 4-10-cu yer 25, 11-50-ci yer 10, 51-100-cü yer 5 almaz. Həmin ay ölkəndə ən azı 10 tacir reytinqə giribsə, ilk üç həmişə mükafat alır; çox olan ölkədə ən yuxarıdakı 10% alır. 10-dan azdırsa, yalnız birinci alır. Eyni telefondakı hesablardan yalnız ən yuxarıdakı qazanır. Ay, ayın 1-də 00:00-da (UTC) bitir, almaz özü gəlir.</p>
<p>Kateqoriya, sərvət və səviyyə reytinqlərinin mükafatı yoxdur.</p>`],
["Dəvət və paylaşım",`<h1>Dəvət və paylaşım</h1>
<h2>Dost dəvəti</h2>
<p>Dəvət kodun oyunçu ID-ndir. Dostun qeydiyyat zamanı istəyə bağlı Dəvət kodu sahəsinə sənin ID-ni yazır. Oyundan paylaşdığın dəvət linki bir səhifə açır: Android-də oyunu bu səhifədən quranın kodu özü gəlir, iPhone-da kodu kopyalayıb yapışdırmaq kifayətdir.</p>
<ul><li>Dostun 6-cı səviyyəyə çatıb hesabını Google və ya Apple ilə bağlayanda ikinizə də mükafat verilir.</li>
<li>Qonaq hesablar və eyni telefondakı hesablar sayılmır.</li>
<li>Mükafatlar poçt qutuna düşür; "Al" ilə götürürsən. Sayılan hər dost üçün 10 almaz, müəyyən saylarda isə əlavə pillə mükafatı gəlir.</li>
<li>Dostun Səviyyə 6 olanda ikinizə də adla məktub gəlir: ona səni, sənə onu yazır. Hər məktubun öz "Al" düyməsi var; götürənə qədər gələnlər qutusunda gözləyir.</li>
<li>Dəvət ekranındakı "Dəvətlərim" bölməsində kodunla qoşulan dostlarını, səviyyələrini və mükafata nə qaldığını görürsən. Oyunu yükləyib kodunu yazmayan siyahıda çıxmır.</li></ul>
<div class="scroll"><table><tr><th>Sayılan dəvət</th><th>Pillə mükafatı</th><th>Cəmi qazandığın</th></tr><tr><td>1</td><td>20 almaz</td><td>30 almaz</td></tr><tr><td>10</td><td>150 almaz</td><td>270 almaz</td></tr><tr><td>20</td><td>230 almaz</td><td>600 almaz</td></tr><tr><td>30</td><td>250 almaz</td><td>950 almaz</td></tr><tr><td>40</td><td>300 almaz</td><td>1350 almaz</td></tr><tr><td>50</td><td>350 almaz</td><td>1800 almaz</td></tr></table></div>
<p>10 dəvətin cəmi 30 günlük VIP Lite, 20 dəvətin cəmi 30 günlük VIP edir. Hər pillə bir dəfə alınır.</p>
<h2>Paylaş ekranı</h2>
<p>Almaz mağazasındakı və ya dəvət ekranındakı "Paylaş" düyməsi sənə özəl şəkil hazırlayır: şirkətin, həftəlik mənfəətin və ya əlindəki malın real qiymət qrafiki və dəvət kodun. Instagram, TikTok, WhatsApp, Threads və ya X seçirsən; tətbiq paylaşmağa hazır açılır. Dostuna yalnız qısa dəvət mətnini də göndərə bilərsən.</p>
<p>Paylaşmağın özünə mükafat verilmir. Mükafat kodunla gələn dostun 6-cı səviyyəyə çatıb hesabını bağlayanda ikinizə birlikdə gəlir. Gözəl bir an yaşayanda oyun gündə ən çox bir dəfə paylaşmağı təklif edir; bağlamaq kifayətdir.</p>
<h2>Canlı tədbirlər</h2>
<p>Vaxtaşırı bütün tacirlər üçün eyni anda tədbir başlayır: daşıma sürətlənir və ya ucuzlaşır, satış sürətlənir, səviyyə xalı artır, təchizat ucuzlaşır, istehsal sürətlənir və ya bazar komissiyası düşür. Tədbir davam edərkən Mərkəzdə zolaq görünür; toxunanda nəyin dəyişdiyini və nə vaxt bitdiyini oxuyursan. Təsir özü işləyir. Tədbirdən əvvəl yola çıxan yükün vaxtı dəyişmir, satışdakı elanların tədbir boyu sürətlənir.</p>
<h2>Tradehold satışları <span class="tag">Tezliklə</span></h2>
<p>Arada Tradehold oyunçulara birbaşa mal satır. İki növü var:</p>
<ul><li><b>Fürsət satışı:</b> qiymət sabitdir və bazardan ucuzdur. Stok hamı üçün ortaqdır, bitəndə satış bağlanır. Aldığın mal dərhal anbarına daxil olur.</li>
<li><b>Hərrac:</b> mal partiyalara bölünür və hər partiyanı ən yüksək təklif verən alır. Hər yeni təklif ən azı 5% yüksək olmalıdır. Təklif verəndə məbləğ kassandan ayrılır; kimsə səni keçsə, dərhal tam geri qayıdır. Son dəqiqədə gələn təklif həmin partiyanı 1 dəqiqə uzadır.</li></ul>
<p>Nə satılacağı başlamazdan 1 saat əvvəl, saylar və qiymətlər 30 dəqiqə əvvəl oyunda açıqlanır. "Xatırlat" desən, telefonun xəbər verir. Anbarda yer yoxdursa, qazandığın mal itmir, səni gözləyir. Bəzi satışlarda adam başı limit, səviyyə və ya bağlı hesab şərti ola bilər; ekranda yazılır.</p>
<p>Buradan alınan mal bazar qiymətlərinə təsir etmir. Hərracda öndə olan oyunçunun şirkət adı hamıya görünür.</p>`],
["VIP, video və almaz",`<h1>VIP, video və almaz</h1>
<p>Tradehold-da oyun pulu satılmır. Qazanc həmişə sənin qərarlarından asılıdır; pul xərcləmək yalnız gözləmə müddətini qısaldır.</p>
<h2>Videolar (istəyə bağlı)</h2>
<ul><li>Yoldakı yükün müddətini yarıya endirir.</li><li>Satışdakı elanın yarısını dərhal satır.</li><li>Gedən araşdırmanı 30 dəqiqə qısaldır; 30 dəqiqədən az qalıbsa bitirir. İki video arası 15 dəqiqə.</li><li>Gündəlik hədiyyəni aldıqdan sonra bir video ilə eyni hədiyyəni bir dəfə də alırsan (gündə bir).</li><li>Uzun fasilədən sonra gələn qayıdış paketinin müddətini bir dəfə iki qat edir.</li><li>Sifariş lövhəsində çatdırmadan sonra yeni sifarişi dərhal gətirir (eyni yerdə bir videolu, bir adi gözləmə).</li><li>Video bitəndə ekranın ortasında kiçik xülasə çıxır: neçə dəqiqə qazandın, dərhal nə qədər pul gəldi və bazar qiymətindən nə qədər baha satdın.</li></ul>
<h2>Almaz mağazası</h2>
<p>Üst zolaqdakı almaza toxun. Solda dörd bölmə var: <b>VIP</b>, <b>Almaz</b>, <b>Almazla al</b> və <b>Pulsuz almaz</b>. Karta toxunanda sağdakı paneldə nə verdiyi, günə qiyməti və alış düyməsi görünür. Qiymətlər Google Play və ya App Store-dan gəlir; yerli pul və vergi daxildir.</p>
<h2>VIP Lite</h2>
<ul><li>Avtomatik bazar izləmə: elan qiymətin bazarla birlikdə özü yenilənir.</li><li>Bazar ekranının hamısı.</li><li>10 qiymət siqnalı (hamıda 3).</li><li>Video mükafatları yenə videoyla alınır.</li></ul>
<p><b>7, 15 və 30 günlük paketlər</b> birdəfəlikdir, özü yenilənmir. Vaxtı bitəndə bitir; davam edirsə, yeni günlər üstünə əlavə olunur. <b>Aylıq abunəlik</b> günə ən ucuz seçimdir və ilk ay yarı qiymətədir.</p>
<h2>VIP <span class="tag">Abunəlik</span></h2>
<ul><li>VIP Lite-ın hər şeyi.</li><li>Müdir daxildir.</li><li>20 qiymət siqnalı.</li><li>Reklam yoxdur; video mükafatları video izləmədən, bir toxunuşla gəlir.</li><li>Gözləmə və limitlər hamı ilə eynidir.</li>
<li><b>Bazar ekranı:</b> açdığın ölkələrdə ən çox satılanlar, doymuş mallar, qalxan və enənlər, son 24 saat və 1 həftəlik ölkə iqtisadiyyatı. Bu ekran yalnız hamının görə bildiyi məlumatı toplayır, mənfəət hesablamır. VIP olmayan oyunçu öz ölkəsinin ilk 3 sətrini görür.</li></ul>
<p>Aylıq abunəlikdə ilk ay yarı qiymətədir; birdəfəlik 7, 15 və 30 günlük paketlər də var. VIP alanda qalan VIP Lite və müdir günlərin dayanır, VIP bitəndə davam edir. Elanlarını özün izləsən, eyni qazancı VIP-siz də alırsan.</p>
<h2>Almaz</h2>
<p>Almaz paketləri 50 ilə 1.700 almaz arasındadır; böyük paketlərdə eyni pula 41%-ə qədər çox almaz gəlir. <b>İlk almaz alışında 2 qat almaz</b> gəlir.</p>
<p>Almazla VIP Lite (7 gün 90, 15 gün 160, 30 gün 270 almaz) və VIP günləri (7 gün 225, 15 gün 400, 30 gün 650 almaz) alınır, müdir tutulur. Almazla oyun pulu alınmır.</p>
<p><b>Pulsuz almaz:</b> gündəlik hədiyyə, dost dəvəti, nailiyyətlər və həftəlik liqa almaz verir. Gündəlik hədiyyədə bir gün buraxsan 1-ci günə qayıdırsan; hər gün gəldikcə hədiyyə böyüyür.</p>
<h2>Təkliflər</h2>
<ul><li><b>Başlanğıc paketi:</b> hər şirkət bir dəfə ala bilər. 250 almaz, 7 gün VIP Lite və yalnız bu paketlə gələn Qurucu rəngi.</li>
<li><b>Aylıq almaz kartı:</b> alanda 30 almaz, sonra 30 gün hər gün girib 5 almaz alırsan (cəmi 180). Girmədiyin günün almazı yığılmır. Özü yenilənmir.</li>
<li><b>Mövsüm kartı:</b> mövsüm təqvim ayıdır. Tapşırıq mükafatı aldıqca xal gəlir (gündəlik və bələdçi tapşırığı 1, həftəlik tapşırıq 3). Üst sıradakı mükafatlar hamıya açıqdır və bərabər aralıqlıdır: iki mükafat arasında ən çox 2 boş pillə olur; kartı alan alt sıradakı almazları, 3 gün VIP Lite-ı və son addımda Mövsüm rəngini də alır. Ay bitəndə xal sıfırlanır; qazanıb almadığın mükafatlar ilk girişində özü verilir.</li></ul>
<h2>Görünüş</h2>
<p>Şirkət adının rəngini dəyişir: üst zolaqda və həftəlik liqada hamı görür. Qızıl, Zümrüd, Yaqut, Sapfir və Ametist 200 almazdır; Qurucu və Mövsüm rəngləri satılmır. Yalnız görünüşdür, oyuna heç bir təsiri yoxdur. Hər kartın küncündəki <b>?</b> kartı çevirir və nə olduğunu yazır.</p>
<p>Abunəlik və alış qaydaları <a href="terms.html#abonelik">İstifadə Şərtləri</a> səhifəsindədir.</p>`],
["Tezliklə",`<h1>Tezliklə</h1>
<p>Yol xəritəsindəki böyük sistemlər. Oyunda Profil > Tezliklə ekranında "Gözləyirəm" deyərək hansını istədiyini bildirə bilərsən; prioriteti oyunçular müəyyən edir.</p>
<div class="cards">
<a href="#yakinda"><b>Françayzinq <span class="tag">Tezliklə</span></b><span>Brendini başqalarına aç. Onlar idarə edir, sən pay alırsan.</span></a>
<a href="#yakinda"><b>Yeni ölkələr <span class="tag">Tezliklə</span></b><span>Hər ölkənin qiyməti və tələbi fərqlidir.</span></a>
<a href="#yakinda"><b>Yeni istehsal xətləri <span class="tag">Tezliklə</span></b><span>Xammaldan rəfə öz zəncirin.</span></a>
<a href="#yakinda"><b>Daşımaçılıq işi <span class="tag">Tezliklə</span></b><span>Nəqliyyatınla başqalarının yükünü daşı.</span></a>
<a href="#yakinda"><b>Dilerlik <span class="tag">Tezliklə</span></b><span>Bir brendin regional dileri ol.</span></a>
<a href="#yakinda"><b>Ortaqlıq <span class="tag">Tezliklə</span></b><span>Başqa tacirlərlə birlikdə böyük işlər gör.</span></a>
</div>`],
["Tez-tez verilən suallar",`<h1>Tez-tez verilən suallar</h1>
<h2>Oflayn oynamaq olar?</h2><p>Xeyr, internet lazımdır. Amma sən oyunda olmayanda elanların satılmağa davam edir.</p>
<h2>Pul xərcləmədən irəliləyə bilərəm?</h2><p>Bəli. Oyun pulu satılmır; ödəniş yalnız gözləməni qısaldır.</p>
<h2>İrəliləyişim itərmi?</h2><p>Qonaq hesab cihaza bağlıdır (telefon və ya planşet). Hesabını Google ilə bağlasan irəliləyişin hesabında saxlanılır.</p>
<h2>Aldığım VIP və ya almaz görünmür.</h2><p>Ayarlardakı "Alışları bərpa et" düyməsini yoxla. Kömək etməsə <a href="support.html">Dəstək</a> səhifəsindən bizə yaz.</p>
<h2>Hesabımı necə silim?</h2><p>Ayarlar > Hesabımı sil. Ətraflı: <a href="delete-account.html">Hesabı silmək</a>.</p>
<h2>Xəta tapdım və ya təklifim var.</h2><p>Oyundakı dəstək söhbətindən və ya <a href="support.html">Dəstək</a> səhifəsindəki e-poçtdan bizə yaz.</p>
<h2>Başqa ölkədən başlasam, dezavantajlı olaram?</h2><p>Xeyr. Ölkələr bərabərdir və reytinq ortaq oyun dəyəri ilə aparılır.</p>
<h2>Krediti ödəyə bilməsəm nə olar?</h2><p>10% gecikmə cəriməsi əlavə olunur və 24 saat əlavə vaxt verilir. Ətraflı: Bank bölməsi.</p>
<h2>Yuxarıdan çıxan bildirişləri bağlaya bilərəm?</h2><p>Bəli. Kargo gələndə, elan bitəndə, araşdırma bitəndə və bank əməliyyatlarında yuxarıdan qısa bildiriş enir; eyni növdən olanlar birləşir. Parametrlər > Bildirişlər bölməsindən növbənöv bağlaya bilərsən.</p>
<h2>Telefonuma nə qədər tez-tez bildiriş gəlir?</h2><p>İşin bitəndə xəbər veririk. Yaxın vaxtda bitən işlər tək bildirişdə birləşir. Oyuna girmədikcə bildirişlərin arası açılır, girəndə yenidən başlayır. Gecə 23.00-08.00 arası sakitdir; yığılanlar səhər tək bildirişdə gəlir. İstədiyin növün gecə də gəlməsini Parametrlər > Bildirişlər bölməsindəki ay düyməsi ilə aça bilərsən.</p>`]
]};

W.de={side:"Abschnitte",prev:"Zurück",next:"Weiter",s:[
["Was ist Tradehold?",`<div class="hero"><div><h1>Günstig kaufen, teuer verkaufen, eine Holding aufbauen.</h1><p>Tradehold ist ein Mehrspieler-Handelsspiel auf den Karten der Türkei, Deutschlands, Großbritanniens und Aserbaidschans. Du kaufst Waren aus dem ganzen Land, baust dein Lager und deine Läden auf und verkaufst auf demselben Live-Markt wie echte Spieler.</p><p>Die Preise werden auf dem Server für alle gemeinsam bestimmt, nicht auf deinem Handy. Deine Entscheidungen bewegen den Markt, und der Markt bewegt deinen Gewinn.</p></div><img src="logo.png" alt="Tradehold-Logo"></div>
<h2>Das Spielprinzip</h2>
<div class="cards">
<a href="#tedarik"><b>Kaufen</b><span>Jedes Produkt wird in jeder Provinz hergestellt. Nah ist teuer, aber schnell; fern ist günstig, aber langsam.</span></a>
<a href="#depo-dukkan"><b>Transportieren</b><span>Die Ware kommt in dein Lager und von dort in deine Läden.</span></a>
<a href="#satis"><b>Verkaufen</b><span>Online oder in eigenen Läden, den Preis bestimmst du.</span></a>
<a href="#piyasa"><b>Den Markt lesen</b><span>Spieler und tägliche Nachrichten bewegen die Preise jeden Tag.</span></a>
<a href="#pazar"><b>Mit Spielern handeln</b><span>Auf dem Spielermarkt von anderen Händlern kaufen und an sie verkaufen.</span></a>
<a href="#seviye"><b>Wachsen</b><span>Aufsteigen, forschen, produzieren und ins Ausland expandieren.</span></a>
</div>
<div class="tip">Das Spiel braucht eine Internetverbindung. Deine Angebote verkaufen sich auf dem Server weiter, während du offline bist, und das Geld landet automatisch in deinem Tresor.</div>`],
["Erste Schritte",`<h1>Erste Schritte</h1>
<p>Beim ersten Start erklärt eine kurze Willkommensanleitung das Spiel auf einer Seite. Dann triffst du zwei Entscheidungen:</p>
<ol><li><b>Wähle deine Kategorie.</b> In deiner Kategorie kaufst du günstiger und produzierst später dort. Die Auswahl zeigt, wie viele Händler in jeder Kategorie sind.</li>
<li><b>Gründe deine Zentrale.</b> Du eröffnest Zentrale und erstes Lager in einer Provinz und einem Bezirk. Dein Standort bestimmt die Transportwege und wo deine Läden verkaufen.</li></ol>
<p>Danach führt dich das Spiel Schritt für Schritt durch den ersten Einkauf und Verkauf: Produkt unter Einkauf wählen, Lieferant und Menge festlegen, die Ware kommt in dein Lager, und unter Verkauf stellst du sie zu deinem Preis ein.</p>
<h2>Konto</h2>
<p>Du kannst sofort als Gast starten. Damit dein Fortschritt nie verloren geht, verknüpfe dein Konto am besten mit Google. Für den Handel mit anderen Spielern auf dem Spielermarkt ist ein verknüpftes Konto nötig.</p>
<div class="tip">Etwas vergessen? Tippe auf das Fragezeichen auf einem Bildschirm, dann wird die Erklärung erneut gezeigt. Die ganze Anleitung findest du unter Einstellungen > Hilfe.</div>
<h2>Schnellzugriff (kommt mit der neuen Version)</h2>
<p>Sechs Plätze im linken Menü gehören dir; der siebte ist immer die Schaltfläche Mehr. Tippe auf Mehr, dann öffnet sich rechts ein Feld, von dem aus du jede Seite direkt öffnest.</p>
<p>Mit Anpassen ordnest du dein Menü: Tippe zwei Symbole nacheinander an oder ziehe eines, dann tauschen sie die Plätze. Das Minuszeichen entfernt ein Symbol, Standard stellt die ursprüngliche Ordnung wieder her. Deine Ordnung wird im Konto gespeichert und gilt auch auf einem anderen Handy.</p>
<h2>Startland</h2>
<p>Du kannst in der Türkei, in Deutschland, in Großbritannien oder in Aserbaidschan starten. Die Länder sind gleichwertig: Keines ist leichter oder schwerer. Jedes hat eigene Währung, Karte und Markt.</p>
<h2>Neu anfangen</h2>
<p>Deine Wahl ist nicht endgültig. In den ersten 72 Stunden kannst du über Einstellungen > Neu anfangen einmal kostenlos neu starten; danach müssen zwischen zwei Neustarts 7 Tage liegen. Solange du Bankschulden hast, ist kein Neustart möglich. Gekauftes VIP und Edelsteine bleiben; Hilfen für neue Spieler gibt es pro Konto und Gerät nur einmal.</p>`],
["Kategorien",`<h1>Kategorien</h1>
<p>Es gibt 12 Kategorien. Du wählst zu Beginn eine: Dort kaufst du günstiger ein und schaltest Forschungen für deine Branche frei.</p>
<div class="scroll"><table><tr><th>Kategorie</th><th>Kategorie</th></tr>
<tr><td>Textilien</td><td>Elektronik</td></tr><tr><td>Kosmetik</td><td>Möbel</td></tr><tr><td>Spielzeug</td><td>Schuhe und Taschen</td></tr><tr><td>Sport und Outdoor</td><td>Haushalt und Küche</td></tr><tr><td>Schreibwaren und Bücher</td><td>Haustiere</td></tr><tr><td>Mutter und Baby</td><td>Schmuck und Accessoires</td></tr></table></div>
<h2>Wettbewerb</h2>
<p>In einer vollen Kategorie verkaufen viele dieselben Produkte, und die Preise geraten unter Druck. In einer ruhigeren Kategorie ist es leichter. Du kannst auch Produkte außerhalb deiner Kategorie handeln, kaufst sie aber etwas teurer ein.</p>
<div class="tip">Verkaufen viele Händler dasselbe Produkt, erscheint daneben ein rotes <b>Markt gesättigt</b>-Schild. Liegt dein Einstandspreis über dem Marktpreis, zeigt der Kaufbildschirm eine rote Warnzeile. Du würdest mit Verlust verkaufen, such dir ein Produkt mit besserer Marge.</div>
<h2>Pionier-Geschenk</h2>
<p>Hat ein Land in manchen Kategorien viel weniger Händler als in den anderen, zeigen diese Kategorien bei der Auswahl ein Geschenksymbol. Höchstens 3 Kategorien sind gleichzeitig Pionier-Kategorien, und nur wenn das Land belebt genug ist (mindestens 60 Händler).</p>
<p>Startest du in einer Pionier-Kategorie, gilt 48 Stunden (Echtzeit) nur für deren Produkte: Verkäufe 15 % schneller, Einkauf 5 % günstiger, 15 % mehr Erfahrung aus Verkäufen. Dazu bekommst du dauerhaft das versteckte Erfolgsabzeichen <b>Pionier</b>. Das Geschenk gibt es einmal pro Gerät, nach einem Neustart nicht erneut.</p>
<div class="tip">Das Geschenk gibt kein Geld und keine dauerhafte Stärke. In den ersten Tagen bringt es etwa ein Level Vorsprung; nach einem Monat stehen Pioniere und alle anderen gleich da.</div>`],
["Einkauf und Transport",`<h1>Einkauf und Transport</h1>
<p>Jedes Produkt wird im ganzen Land hergestellt. Bei welchem Lieferanten du kaufst, entscheidest du; nichts ist vorausgewählt.</p>
<div class="scroll"><table><tr><th></th><th>Nah kaufen</th><th>Fern kaufen</th></tr>
<tr><td>Stückpreis</td><td>Höher</td><td>Niedriger</td></tr><tr><td>Transportkosten</td><td>Niedriger</td><td>Höher</td></tr><tr><td>Lieferzeit</td><td>Kurz</td><td>Lang</td></tr></table></div>
<p><b>Jedes Produkt hat eine Größe:</b> Mantel, Stiefel oder Tisch brauchen viel mehr Platz als ein T-Shirt. Der Einkaufsbildschirm zeigt sie, zum Beispiel "1 Stück = 7 Platzeinheiten"; Lager, Fahrzeug und Regal füllen sich in diesen Einheiten.</p>
<p>Die Entfernung wird in echten Kilometern ab deinem eigenen Lager berechnet. Niemand kann zugleich nah und günstig kaufen; die Abwägung liegt bei dir.</p>
<h2>Fahrzeuge</h2>
<p>Für jede Bestellung wählst du das Fahrzeug. Größere Fahrzeuge transportieren mehr auf einmal, müssen aber gut beladen fahren. Anfangs transportiert eine Spedition deine Ware; ab Level 8 kannst du Fahrzeuge mieten, ab Level 11 eigene kaufen (siehe Fahrzeuge und Garagen).</p>
<div class="scroll"><table><tr><th>Fahrzeug</th><th>Kapazität</th><th>Freischaltung</th></tr>
<tr><td>Pick-up</td><td>400 Einheiten</td><td>Von Anfang an</td></tr><tr><td>Pick-up (Ladefläche II)</td><td>800 Einheiten</td><td>Level 3 + Forschung</td></tr><tr><td>Pick-up (Ladefläche III)</td><td>1.500 Einheiten</td><td>Level 5 + Forschung</td></tr><tr><td>Lkw</td><td>4.000 Einheiten</td><td>Level 10 + Forschung</td></tr><tr><td>Sattelzug</td><td>9.000 Einheiten</td><td>Level 16 + Forschung</td></tr></table></div>
<div class="tip">Mit einem kurzen Video halbierst du die Restzeit einer Lieferung unterwegs. Mit VIP genügt ein Tippen.</div>`],
["Lager und Läden",`<h1>Lager und Läden</h1>
<h2>Lager</h2>
<p>Dein Lager liegt auf Provinzebene. Alles, was du kaufst, kommt zuerst dort an. Der Platz ist begrenzt: Ist es voll, kannst du erst wieder kaufen, wenn du verkaufst. Das Spiel warnt dich vorher.</p>
<h2>Läden</h2>
<p>Ab Level 4 kannst du Läden in Bezirken eröffnen. Ein Laden wird einmal gekauft, Miete gibt es nicht. Ladenverkäufe kosten keine Provision, aber ein offener Laden hat tägliche Kosten: Rechnungen und Personal. Größere Läden brauchen mehr Personal. Die Kosten laufen auch ohne Verkäufe.</p>
<ul><li>Ladenlager, Öffnen und Schließen sowie Personalkosten kommen mit der neuen Spielversion. In der alten Version kommt Ware von selbst ins Regal und es gibt keine Personalkosten.</li>
<li>Gesendete Ware kommt zuerst ins Ladenlager. Ins Regal stellst du sie selbst und bestimmst den Preis.</li>
<li>Du kannst einen Laden jederzeit schließen und wieder öffnen. Geschlossen verkauft er nichts und kostet nichts; die Ware bleibt. Seine Kunden verteilen sich auf die offenen Läden im selben Bezirk.</li>
<li>Ist die Ware alle, schließt der Laden nicht sofort, die Kosten laufen weiter. Kurz vorher bekommst du eine Benachrichtigung; fülle nach oder schließ den Laden. Steht ein Laden 7 Tage leer, wird er geschlossen und die Kosten stoppen; 2 Tage vorher wirst du gewarnt. Zum Öffnen zahlst du die offenen Kosten und eine Gebühr in Höhe eines Tages.</li>
<li>Mit Autozahlung werden die Kosten aus dem Tresor bezahlt. Schaltest du sie aus, wachsen Schulden; übersteigen sie die Kosten von zwei Tagen, stoppt der Verkauf des Ladens.</li>
<li>Der Ladenverkauf hängt von der Einwohnerzahl des Bezirks ab: Größere Bezirke verkaufen mehr. Läden im selben Bezirk teilen sich die Nachfrage.</li>
<li>Waren gehen vom Lager in die Läden. Ein Laden in einem fernen Bezirk bedeutet höhere Transportkosten und längere Wege.</li></ul>
<h2>Manager</h2>
<p>Mit 5 Läden kannst du einen Manager einstellen. Er erledigt zwei Aufgaben mit einem Tipp: Er füllt die Regale aller offenen Läden aus deinem Lager in derselben Region und mit Ware aus dem Ladenlager; und er stellt wartende Lagerware zum Marktpreis in freie E-Commerce-Plätze. Bei Ware, die bleiben soll, nimmst du den Haken weg.</p>
<p>Der Manager kostet Edelsteine: 60 für 7 Tage, 100 für 15 Tage, 180 für 30 Tage. In VIP ist er enthalten. Er arbeitet nur, wenn du tippst, und kauft oder verkauft nie ohne dich.</p>`],
["Verkaufen",`<h1>Verkaufen</h1>
<p>Im Verkaufsbildschirm ist jede Karte ein Verkaufsort: E-Commerce oder einer deiner Läden. Erlös und voraussichtliche Dauer werden vorher angezeigt.</p>
<h2>E-Commerce</h2>
<p>Online-Kunden werden vom Spiel gesteuert, deine Provinz spielt keine Rolle. Von jedem Verkauf wird eine Provision abgezogen.</p>
<h2>Laden oder E-Commerce?</h2>
<p>E-Commerce verkauft schnell, kostet aber Provision und Kundenversand. Ein Laden verkauft dieselbe Menge in etwa der doppelten Zeit ohne Provision und bringt pro Stück mehr ein. Ein belebter Bezirk macht den Laden etwas schneller, ein kleiner etwas langsamer. Ein volles Regal lockt mehr Kunden; wird der Bestand knapp, verkauft er langsamer. Konkurrenzläden und deine eigenen weiteren Läden im selben Bezirk verlängern die Zeit höchstens um das 1,5-Fache; Gedränge zeigt sich vor allem im Preis des Bezirks.</p>
<h2>Preis und Tempo</h2>
<ul><li>Nahe am Marktpreis: gleichmäßiger Verkauf.</li><li>Höherer Preis: mehr Gewinn, langsamerer Verkauf.</li><li>Niedrigerer Preis: schneller Verkauf, aber möglicher Verlust.</li></ul>
<p>Kunden kaufen nach und nach, das Geld landet automatisch in deinem Tresor. Dein Angebotspreis bleibt fest, der Markt bewegt sich: Steigt der Markt, wirkt dein Angebot günstig und verkauft schneller; fällt er, wird es langsamer. Mit „An Markt anpassen“ setzt du den Preis auf den heutigen Markt.</p>
<h2>Die Hälfte sofort verkaufen</h2>
<p>Schau bei einem Angebot ein kurzes Video, dann wird die Hälfte sofort verkauft und der Rest in der halben Zeit. Die sofortige Hälfte geht zu deinem Preis weg, höchstens jedoch 10 % über dem Markt.</p>
<div class="tip">Ein Angebot, bei dem du diese Funktion genutzt hast, ist gesperrt und kann nicht entfernt werden. Seinen Preis kannst du nur so weit ändern, wie sich der Markt seitdem bewegt hat, und nur in dieselbe Richtung.</div>
<h2>Menge pro Angebot</h2>
<p>Anfangs passen bis zu 50 Stück in ein Angebot. Mit Schritten im E-Commerce-Zweig des Technologiebaums steigt die Grenze auf bis zu 500.</p>
<h2>Alles anbieten</h2>
<p>Liegen mehrere Produkte in deinen Lagern, stellst du sie mit einem Tipp alle zum Marktpreis ein. Du siehst erst eine Übersicht und bestätigst dann. Reichen die Verkaufsplätze nicht, kommt die wertvollste Ware zuerst.</p>
<h2>Geldbewegungen</h2>
<p>Tippe oben auf dein Geld: Du siehst die letzten Ein- und Ausgänge mit Grund. Werden Rechnungen automatisch bezahlt, erscheint oben ein kurzer roter Hinweis.</p>`],
["Live-Markt und Nachrichten",`<h1>Live-Markt und Nachrichten</h1>
<p>Bei Tradehold werden die Preise auf dem Server bestimmt und gelten für alle Spieler.</p>
<ul><li>Verkaufen Spieler viel von einem Produkt, fällt der Preis; kaufen sie viel, steigt er.</li><li>Jedes Produkt geht seinen eigenen Weg: T-Shirts können fallen, während Regenschirme steigen.</li><li>Die Preise schwanken auch leicht, damit der Markt lebendig bleibt, wenn wenige online sind.</li></ul>
<h2>Tägliche Nachrichten</h2>
<p>Jeden Tag passiert etwas Neues, etwa eine Knappheit in einer Provinz oder ein Nachfrageboom bei einem Produkt. Unter Nachrichten siehst du die heutigen Ereignisse und den Marktbericht. Wer zuerst liest, nutzt die Chance zuerst.</p>
<h2>Nachfrageverschiebung</h2>
<p>Fällt der Preis eines Produkts stark, wechselt ein Teil seiner Kunden zu weniger verkauften Produkten derselben Kategorie. Das Produkt, das alle meiden, kann daher manchmal eine Chance sein. Der Effekt ist klein und gedeckelt.</p>
<p>Der Einnahmen-Ausgaben-Bericht zeigt, wo dein Unternehmen verdient und ausgibt.</p>`],
["Spielermarkt",`<h1>Spielermarkt</h1>
<p>Der Spielermarkt ist ein gemeinsamer Weltmarkt für alle Länder. Du kaufst aus den Angeboten anderer Händler und verkaufst ihnen deine Waren. Freigeschaltet wird er im E-Commerce-Zweig des Technologiebaums (ab Level 10).</p>
<ul><li>Jedes Angebot zeigt die Flagge des Verkäufers und die Stadt seines Lagers.</li>
<li>Verkäufer setzen den Preis in ihrer Währung; du siehst ihn in deiner, inklusive Umtausch. Das Umrechnen übernimmt das Spiel kostenlos.</li>
<li>Um von einem Spieler in einem anderen Land zu kaufen, brauchst du die E-Commerce-Lizenz dieses Landes.</li>
<li>Gekaufte Waren kommen in dein Lager. Du kannst sie online verkaufen oder ins Regal deines Ladens schicken.</li>
<li>Eigene Angebote kannst du nicht kaufen. Angebotspreise müssen in einem Bereich um den Marktpreis liegen.</li>
<li>Für den Handel mit anderen Spielern muss dein Konto mit Google oder Apple verknüpft sein.</li></ul>
<div class="tip">Verdächtige Vorgänge, etwa Konten, die immer mit derselben Person handeln, prüft ein Mensch; automatische Strafen gibt es nicht. Details in den Nutzungsbedingungen.</div>`],
["Level und Erfahrung",`<h1>Level und Erfahrung</h1>
<p>Durch Handel sammelst du Erfahrungspunkte (XP) und steigst im Level auf. Es gibt 60 Level, und der Fortschritt ist bewusst langsam: Ein Imperium entsteht in Wochen und Monaten, nicht in wenigen Tagen.</p>
<h2>Woher kommen die XP?</h2>
<!--v:xp-->
<p>XP aus Verkäufen hängen vom Umsatz ab, nicht von der Stückzahl. So kommst du mit günstiger wie mit teurer Ware gleich fair voran.</p>
<h2>Was schaltet welches Level frei?</h2>
<!--v:levels-->
<h2>Aufgaben</h2>
<p>Die <b>Hauptaufgabe</b> endet nie: Ist ein Schritt erledigt, kommt der nächste und zeigt dir immer einen sinnvollen nächsten Zug. Der Button „Los“ bringt dich zum passenden Bildschirm. Belohnung sind Geld und XP, beides wächst mit deinem Level.</p>
<p>Dazu gibt es kleine Tagesaufgaben, die sich täglich erneuern, und ab Level 4 Wochenaufgaben, die jeden Montag kommen. Die Belohnungen sind bewusst maßvoll: Wachsen lässt dich vor allem der Handel.</p>
<h2>Auftragsbrett</h2>
<p>Ab Level 5 öffnet sich das Auftragsbrett. Kunden wie Hotels, Schulen und Boutiquen wollen eine bestimmte Menge eines Produkts; hast du es im Lager, lieferst du und bekommst Geld und XP. Alle paar Stunden kommt ein neuer Auftrag. Das Brett startet mit einem Auftragsplatz; auf Level 8, 10, 12 und 15 kommt je einer dazu. Nach einer Lieferung kannst du ein Video ansehen und den nächsten Auftrag sofort holen; die folgende Wartezeit im selben Feld läuft normal. Bei abgelehnten Aufträgen gibt es kein Video. VIP-Mitglieder bekommen dasselbe ohne Video.</p>
<p><b>Eilaufträge (kommen mit der nächsten Version):</b> Auf Level 6 öffnet sich ein zweiter Bereich am Brett. Ein Käufer in Eile will innerhalb von 30 Minuten eine kleine Menge. Du kannst in Teilen liefern; das Geld kommt sofort, Versand zahlst du nicht. Nach dem Abschluss kommt der nächste in etwa 15 Minuten. Schaffst du es nicht, gibt es keine Strafe, das Geld für Geliefertes bleibt dir und sofort kommt ein neuer Auftrag. Die Menge wächst mit jedem Abschluss am Tag. Die ersten 6 Aufträge am Tag zahlen über Marktpreis; spätere zahlen weniger, am nächsten Tag beginnt es neu.</p>
<p><b>Teillieferung:</b> Bei Eilaufträgen wird jeder gelieferte Teil sofort zum Marktpreis bezahlt. Schließt du den Auftrag rechtzeitig ab, kommen Bonus und Extra-XP dazu; schaffst du es nicht, gibt es keine Strafe, nur keinen Bonus. Mit der nächsten Version bekommen auch normale Aufträge einen Knopf „Vorhandenes senden“: Jeder Teil wird einzeln verschickt und bei Ankunft bezahlt. Schickst du den Rest vor Ablauf los, kommt der Bonus mit dem letzten Teil. Entscheidend ist, dass der letzte Teil rechtzeitig losfährt, nicht wann er ankommt; ein weit entferntes Lager ist also kein Nachteil.</p>
<p>Auch wenn du nicht spielst, verkaufen deine Läden weiter, bis die Regale leer sind; eine Tagesgrenze gibt es nicht.</p>
<div class="tip">Gesperrte Systeme zeigen nur ihren Namen und ein Schloss. Was drin ist, entdeckst du, wenn du das Level erreichst.</div>`],
["Technologiebaum",`<h1>Technologiebaum</h1>
<p>Ab Level 7 öffnet sich der Technologiebaum. Forschung macht deine Firma dauerhaft stärker: günstigerer Einkauf, schnellere Lieferungen, mehr Läden, niedrigere Provision und mehr.</p>
<!--v:rules-->
<h2>Zweige</h2>
<!--v:branches-->
<h2>Beispielpfad: Zweig Flotte</h2>
<!--v:vtree-->
<p>Manche Knoten haben Stufen: Du erforschst denselben Knoten mehrmals und verstärkst seine Wirkung. Mit „Bald“ markierte Knoten sind im Baum sichtbar, aber noch nicht erforschbar.</p>`],
["Erfolge",`<h1>Erfolge</h1>
<p>Es gibt Erfolge für jeden Spielstil: Verkauf, Beschaffung, Logistik, Läden, Produktion, Markt und mehr. Die meisten haben fünf Stufen. Jede Stufe bringt etwas Geld und XP, die oberen Stufen auch Diamanten.</p>
<!--v:tiers-->
<h2>Erfolgsgruppen</h2>
<!--v:agroups-->
<p>Die Belohnungen sind bewusst klein: Was dich wirklich wachsen lässt, ist der Handel; Erfolge feiern ihn nur.</p>
<h2>Geheime Erfolge</h2>
<p>Bei manchen Erfolgen steht nicht, wie man sie bekommt. Du findest sie beim Spielen durch Zufall oder Neugier, und hier verraten wir sie auch nicht.</p>`],
["Produktion",`<h1>Produktion</h1>
<p>Ab Level 15 öffnet sich die Produktion. Du gewinnst Rohstoffe in deiner eigenen Anlage, verarbeitest sie in deiner Fabrik zu Produkten und verkaufst sie. So baust du deine eigene Kette auf, statt von Lieferanten abzuhängen, und vergrößerst deine Marge.</p>
<!--v:pflow-->
<h2>Aktuelle Ketten</h2>
<!--v:chains-->
<p>Derzeit gibt es Produktion in 5 Kategorien. Anlagen und Fabriken produzieren schneller, wenn du sie ausbaust. Jeder Produktionslauf dauert eine Weile und bringt XP.</p>
<h2>Mehrstufige Produktion <span class="tag">Bald</span></h2>
<p>Die Produktion wird der größte Teil des Spiels. Ein Produkt wird mehrere Rohstoffe und Zwischenprodukte brauchen, zum Beispiel Stoff aus Baumwolle und Farbe aus Blumen für ein T-Shirt. Mit der Zeit bekommt jede Kategorie Produktion.</p>
<!--v:future-->`],
["Länder",`<h1>Länder</h1>
<p>Es gibt vier Länder: Türkei (Lira), Deutschland (Euro), Großbritannien (Pfund) und Aserbaidschan (Manat). Jedes hat eigene Karte, Nachrichten und Markt. Neue Länder kommen mit Updates.</p>
<h2>Karte</h2>
<p>Alle vier Länder öffnen sich Region für Region und Bezirk für Bezirk: die Türkei mit 81 Provinzen und 973 Bezirken, Deutschland mit 16 Bundesländern und 417 Kreisen (mit den Bezirken von Berlin und Hamburg), Großbritannien mit 12 Regionen und 361 Verwaltungsbezirken (inklusive der 33 Londoner Bezirke) und Aserbaidschan mit 13 Wirtschaftsregionen und 88 Rayons und Städten. Tippe auf der Karte auf ein Land, dann auf eine Region, um ihre Bezirke zu öffnen.</p>
<p>Lager gelten für die ganze Region, ein Laden öffnet in einem Bezirk. Ein großer Bezirk bringt deinem Laden mehr Kunden, ein kleiner weniger. Auch die Nachfrage einer Region richtet sich nach ihrer Einwohnerzahl: In großen Regionen wie Nordrhein-Westfalen, Bayern oder London verkauft sich Ware leichter. Die Einwohnerzahlen stammen aus amtlichen Statistiken.</p>
<h2>Warum ins Ausland?</h2>
<p>Jedes Land stellt manche Waren günstig her und kauft andere teuer ein. Eine Ware dort zu verkaufen, wo sie teuer ist, bringt meist etwas mehr als zu Hause; doch wenn sich der Markt bewegt, kann sich der Unterschied schließen oder sogar umkehren. Das Ausland ergänzt dein Heimatland um Markt und Angebotsplätze, es ersetzt es nicht.</p>
<h2>Ein neues Land eröffnen</h2>
<div class="scroll"><table><tr><th>Dein wievieltes Land</th><th>Level</th><th>Kosten (ca., in Lira)</th></tr><tr><td>2.</td><td>14</td><td>200 Tausend</td></tr><tr><td>3.</td><td>19</td><td>2,5 Millionen</td></tr><tr><td>4.</td><td>25</td><td>10 Millionen</td></tr></table></div>
<p>Du zahlst in deiner Währung, und die Kosten haben in jeder Währung denselben Wert. Sobald ein Land offen ist, kannst du dort sofort online verkaufen; Lager- und Ladengenehmigungen folgen später.</p>
<h2>Wie reisen Waren?</h2>
<ul><li><b>Direktverkauf:</b> Ohne Lager vor Ort verkaufst du dort online direkt aus deinem Heimatlager. Zoll und Transport werden vom Verkauf abgezogen, die Lieferung dauert länger.</li>
<li><b>Lager zu Lager:</b> Mit einem Lager vor Ort schickst du Waren gesammelt hin und verkaufst lokal. Das bringt pro Stück mehr; die erste Lieferung kommt langsam.</li></ul>
<p>Internationaler Transport kostet einen kleinen Prozentsatz des Warenwerts und steigt mit der Entfernung. Flugzeuge sind viel schneller, aber teurer.</p>
<div class="tip">Ausländische Verkäufer können den heimischen Markt eines Landes nur begrenzt beeinflussen. Das Gleichgewicht eines Landes kann von außen nicht zerstört werden.</div>
<h2>Zuverlässiger Exporteur</h2>
<p>Je mehr du aus einem Land ins Ausland verkaufst, desto niedriger wird dort dein Zoll für diese Kategorie. Es gibt fünf Stufen: Bronze kommt in den ersten Tagen, Diamant braucht ein paar Monate.</p>
<div class="scroll"><table><tr><th>Stufe</th><th>Zoll</th></tr><tr><td>Start</td><td>5 %</td></tr><tr><td>Bronze</td><td>4,5 %</td></tr><tr><td>Silber</td><td>4 %</td></tr><tr><td>Gold</td><td>3,5 %</td></tr><tr><td>Platin</td><td>3 %</td></tr><tr><td>Diamant</td><td>2,5 %</td></tr></table></div>
<ul><li>Nur abgeschlossene Verkäufe im Ausland zählen. Ware in dein Lager in einem anderen Land zu schicken reicht nicht; erst wenn sie dort verkauft ist, zählt sie für das Land, aus dem sie kam.</li>
<li>Ware zwischen Ländern hin und her zu schicken bringt nichts. Dieselbe Ware zählt einmal, und Ware, die in ihr eigenes Land zurückkehrt, zählt nicht. Verkäufe an andere Spieler zählen auch nicht.</li>
<li>Eine Stufe öffnet sich, wenn alle Produkte der Kategorie ihr Ziel erreicht haben. Produkte, die voraus sind, machen im Hintergrund weiter Fortschritt.</li>
<li>Teure Produkte haben niedrigere Ziele, günstige höhere. Eine erreichte Stufe bleibt dir.</li></ul>
<p>Sobald du dein zweites Land öffnest, siehst du deinen Fortschritt in den Länderdetails: Tippe auf eine Kategorie, um ihn Produkt für Produkt zu sehen.</p>
<h2>Länderdetails</h2>
<p>Die Schaltfläche <b>Länderdetails</b> im Länder-Bildschirm öffnet eine kurze Übersicht des Landes: lokale Händler, Läden und Lager, wie viele Händler jede Kategorie hat, und Läden und Lager nach Provinz. Kategorien mit Pioniergeschenk sind mit einem Geschenk markiert, Kategorien mit einer Exportstufe von dir mit einem Flugzeug. Außerdem steht dort, welche Kategorie diesen Monat am meisten aus dem Land exportiert wurde: Es zählt, was alle Spieler im Ausland verkauft haben, Verkäufe zwischen Spielern zählen nicht. Diese Zeile wird etwa stündlich aktualisiert, die übrigen Zahlen alle paar Minuten.</p>`],
["Devisen",`<h1>Devisen</h1>
<p>Im Spiel liegen Lira, Euro, Pfund und Manat nah beieinander (keine echten Kurse). Die Kurse sind live: Sie bewegen sich mit der Zeit und durch Käufe und Verkäufe der Spieler, manchmal überholt eine Währung die andere, aber sie bleiben stets um einen Mittelwert.</p>
<ul><li>Im Bereich Devisen des Bank-Bildschirms siehst du für jede Währung ein Diagramm gegenüber deiner.</li>
<li>Beim Umtausch gibt es eine kleine Spanne zwischen An- und Verkauf. Sehr große Beträge in kurzer Zeit kosten zusätzlich.</li>
<li>Viel gekaufte Währungen gewinnen an Wert, viel verkaufte verlieren. Entscheidend ist der Anteil am Gesamtvolumen dieser Währung, nicht der Betrag einer Person.</li>
<li>Niemand kann vorher wissen, wohin die Kurse gehen; berechnet wird auf dem Server.</li></ul>
<div class="tip">Devisen zu halten kann sich manchmal lohnen, aber Handel ist immer profitabler.</div>`],
["Bank",`<h1>Bank</h1>
<p>Die Bank öffnet ab Level 9. Du kannst einen Kredit aufnehmen oder Geld verzinst anlegen. Die Zinssätze sind in jedem Land gleich.</p>
<h2>Kredit</h2>
<ul><li>Dein Kreditrahmen beginnt klein und wächst mit Level und Nettovermögen. Deine Kreditwürdigkeit startet bei 0, dann ist die Hälfte des Rahmens frei. Jeder pünktlich getilgte Kredit füllt sie langsam (für deinen Rahmen kleine Kredite bringen weniger Punkte). Nahe 100 steigt der Rahmen auf 150 % und der Zins sinkt um bis zu 25 %. Verspätung oder Ausfall senken die Punkte; bei Ausfall halbiert sich zudem der Rahmen.</li>
<li>Laufzeiten sind echte Tage (z. B. 1, 3, 7 Tage), die Zinsen stehen vorher fest; kürzere Laufzeiten sind günstiger.</li>
<li><b>Automatische Zahlung:</b> Bei Fälligkeit wird die Schuld automatisch aus deiner Kasse bezahlt, und du bekommst eine Benachrichtigung.</li>
<li><b>Wenn das nicht reicht:</b> Auf die Restschuld kommen 10 % Verzugsgebühr, und du bekommst 24 Stunden Aufschub, mit Benachrichtigung.</li>
<li>Läuft auch der Aufschub ab, werden Waren aus deinem Lager günstig zur Tilgung verkauft; eine Restschuld wird von deinen Einnahmen abgezogen.</li></ul>
<h2>Einlagen</h2>
<p>Du kannst Geld 24 Stunden gesperrt verzinst anlegen. Der Zins ist niedrig; Handel ist immer profitabler.</p>
<h2>Verlauf und Diagramm</h2>
<p>Im Tab Verlauf des Bank-Bildschirms siehst du Schulden und Ersparnisse als Diagramm sowie Kredite, Zahlungen und Einlagen in einer Liste.</p>
<h2>Pfändung und Insolvenz</h2>
<p>Wenn du deine Schulden nicht zahlen kannst (ein Kredit ist überfällig oder die Schulden sind größer als dein Besitz), erscheint im Bank-Bildschirm das Angebot der Bank. Du entscheidest immer selbst, von allein passiert nichts. Deine Waren gehen nicht an andere Spieler, die Bank nimmt sie.</p>
<ul>
<li>Die Bank bewertet alles einzeln: Waren, Produkte im Verkauf und unterwegs, Fahrzeuge, Garagen, Läden, Anlagen und Lager. Sie kauft jedes Teil zu 55 % des Werts.</li>
<li><b>Wenn das die Schulden deckt:</b> Die Bank nimmt nur so viel wie nötig. Du machst auf gleichem Level mit dem Rest weiter. Ein Lager auf Level 1 bleibt immer bei dir. Das ist kein Neustart, aber deine Kreditpunkte können sinken.</li>
<li><b>Wenn alles zusammen nicht reicht:</b> Du kannst Insolvenz anmelden. Level, Waren, Abzeichen, Sammlung, Liga und Finanzverlauf werden gelöscht, die restlichen Schulden auch. Du wählst Kategorie, Sitz und auf Wunsch einen neuen Namen. Das zählt als Neustart und ist endgültig.</li>
<li>Diamanten, VIP, dein Spielercode und die Verknüpfung mit Google oder Apple bleiben immer. Ein Erfolg, dessen Diamanten du schon bekommen hast, zahlt sie kein zweites Mal.</li>
</ul>
<div class="tip">Solange du Bankschulden hast, kannst du Neu anfangen nicht nutzen.</div>`],
["Fahrzeuge und Garagen",`<h1>Fahrzeuge und Garagen</h1>
<p>Anfangs transportiert eine Spedition deine Waren. Ab Level 8 kannst du Fahrzeuge tageweise mieten, ab Level 11 eigene kaufen.</p>
<ul><li><b>Spedition:</b> immer verfügbar; du zahlst eine Fahrtgebühr und eine Gebühr pro km.</li>
<li><b>Mietfahrzeug:</b> Du zahlst Tagesmiete und auf Fahrten nur Treibstoff.</li>
<li><b>Eigenes Fahrzeug:</b> einmal gekauft, auf Fahrten zahlst du Treibstoff und Wartung. Beim Verkauf bekommst du einen Teil des Preises zurück.</li></ul>
<p>Fahrzeuge stehen in Garagen: Lkw in der Garage, Züge im Bahndepot, Schiffe in der Werft, Flugzeuge im Hangar. Garagen kannst du tageweise mieten oder kaufen. Jede Garage hat begrenzten Platz.</p>
<h2>Transport wählen</h2>
<p>Beim Einkauf und beim Versand zwischen Lagern wählst du Spedition, Mietfahrzeug oder eigenes Fahrzeug. Der Fahrzeug-Bildschirm zeigt für jedes Fahrzeug Gebühr pro km, Tagesmiete und Treibstoff; was sich für dich lohnt, rechnest du selbst.</p>
<p>Fahrzeuge haben einen eigenen Tab „Fahrzeuge“ im linken Menü und werden im Zweig Flotte des Entwicklungsbaums freigeschaltet.</p>
<h2>Fahrzeugarten</h2>
<ul><li><b>Straße:</b> Pick-up, Lkw (Level 10) und Sattelzug (Level 16). Die Ladefläche des Pick-ups wächst mit dem Entwicklungsbaum (400 → 800 → 1.500).</li>
<li><b>Zug, Schiff und Flugzeug:</b> jeweils klein, mittel und groß. Nur in Provinzen mit Bahnstrecke, Hafen oder Flughafen nutzbar; diese Provinzen sind auf der Karte mit kleinen Symbolen markiert.</li>
<li><b>Umschlagzentrum:</b> im Zweig Flotte nach den Schiffen. Hat das Ziel keinen Hafen oder Flughafen, geht die Ware zum nächsten und fährt per Straße weiter.</li></ul>
<p>Garagen starten mit 3 Plätzen und lassen sich auf 5 (Level 10) und 8 (Level 16) ausbauen.</p>
<div class="scroll"><table><tr><th>Fahrzeug</th><th>Klein</th><th>Mittel</th><th>Groß</th></tr>
<tr><td>Zug</td><td>Level 14</td><td>Level 16</td><td>Level 18</td></tr><tr><td>Schiff</td><td>Level 19</td><td>Level 21</td><td>Level 23</td></tr><tr><td>Frachtflugzeug</td><td>Level 25</td><td>Level 27</td><td>Level 29</td></tr></table></div>
<p>Jedes braucht außerdem eine Forschung im Zweig Flotte des Entwicklungsbaums. Das Umschlagzentrum öffnet ab Level 20.</p>
<h2>Transport wählen</h2>
<p>Zuerst wählst du mit kleinen Buttons Spedition, Mietfahrzeug oder eigenes Fahrzeug; danach erscheinen darunter die reinen Angaben wie km, Tagesmiete und Kraftstoff. Noch nicht freigeschaltete Optionen sind blass und gesperrt.</p>`],
["Ranglisten",`<h1>Ranglisten</h1>
<p>Oben gibt es vier Reiter: <b>Liga</b>, <b>Diese Woche</b> (Wochengewinn, deine Kategorie), <b>Welt</b> (Vermögen, Level) und <b>dein Land</b> (Monatsgewinn, Export, Vermögen, Level). In der Mitte stehen die besten 10, rechts alle ab Platz 11; die Diamanten stehen in der Zeile jedes Händlers.</p>
<p>Vermögen ist dein Nettovermögen: Bargeld, Waren im Lager, unterwegs und im Verkauf, Fahrzeuge, Lager und Läden. Verschiedene Währungen werden über einen gemeinsamen Spielwert verglichen, dein Land ändert also nichts an deinem Rang.</p>
<div class="tip">Jede Rangliste zeigt die besten 100 Händler.</div>
<p>Zuerst siehst du <b>In deiner Nähe</b>: deinen Rang, die Händler direkt über und unter dir und was dir zum nächsten Rang fehlt. <b>Top 100</b> zeigt die Spitze. Verkäufe beim Wochenwechsel zählen zur neuen Woche, die Belohnung der letzten Woche geht nicht verloren.</p>
<h2>Wochenliga</h2>
<p>Kommt mit der nächsten Version. Ab Level 3 bringt dich dein erster Verkauf der Woche automatisch in eine Gruppe (meist 20 Händler). Es zählt der Handelsgewinn dieser Woche; Kredite und Prämien zählen nicht, Verkäufe bei geschlossenem Spiel schon.</p>
<p>Die Woche wechselt montags um 00:00 UTC. Die ersten 5 steigen auf, in höheren Ligen steigen die letzten 5 ab, der Rest bleibt. In kleineren Gruppen sinken diese Zahlen anteilig, und ist die Gruppe weniger als halb voll, steigt niemand ab. Wochen ohne Spiel ändern nichts.</p>
<p>Es gibt 10 Ligen: Viertel, Kreis, Stadt, Region, Land, Kontinent, Welt, Meister, Legende, Gipfel. In der untersten Liga gibt es 12 Diamanten für Platz 1, 8 für Platz 2-3 und 5 für Platz 4-5; jede höhere Liga bringt 2 mehr. Dein Ergebnis siehst du beim ersten Besuch der neuen Woche, ältere Wochen stehen im <b>Liga-Verlauf</b>. </p>
<p><b>Deine Gegner:</b> In deiner Gruppe sind die Händler, deren Level deinem am nächsten ist: zuerst die mit höchstens 1 Level Unterschied, dann die, die so oft spielen wie du. Gibt es zu wenige in deiner Nähe, wird der Bereich etwas größer, aber der Levelabstand in einer Gruppe liegt beim Einstieg bis Level 25 nie über 2-3, bei Level 40 nie über 4 und normalerweise nirgends über 10. Eine Gruppe kann deshalb weniger als 20 Händler haben. Eine Gruppe hat aber mindestens 5: Kleinere kommen am Donnerstag und Samstag zur Gruppe mit dem nächsten Level, nur dafür darf der Abstand größer werden. Hat deine Liga insgesamt weniger als 5 Händler, seid ihr alle in einer Gruppe. Bist du allein, bleibt deine Liga gleich und du bekommst bei Gewinn 5 Diamanten. Ausgegebenes Geld zählt nicht.</p>
<p><b>Später Einstieg:</b> Der Beitritt schließt, wenn der Freitag endet (UTC); wer erst am Wochenende verkauft, wartet bis Montag. Wer ab Donnerstag einsteigt, steigt in dieser Woche nicht ab, kann aber aufsteigen.</p>
<p><b>Die Wochengewinn-Rangliste</b> ist von der Liga getrennt und umfasst alle Händler. Sie bringt Diamanten: Platz 1 70, Platz 2-3 45, Platz 4-10 25, Platz 11-100 8.</p>
<h2>Monatsgewinn und Export</h2>
<p>Jedes Land hat zwei Monatsranglisten. <b>Monatsgewinn</b> ist dein Handelsgewinn in diesem Monat. <b>Export</b> sind deine Verkäufe an Kunden außerhalb deines Heimatlandes; Verkäufe an Spieler und unter Einkaufspreis zählen nicht.</p>
<p>Beide bringen gleich viel: Platz 1 160, Platz 2 100, Platz 3 55, Platz 4-10 25, Platz 11-50 10, Platz 51-100 5 Diamanten. Wurden in dem Monat in deinem Land mindestens 10 Händler gewertet, gewinnen immer die ersten drei; bei vielen Händlern die besten 10 %. Bei weniger als 10 gewinnt nur der Erste. Von mehreren Konten auf einem Handy gewinnt nur das beste. Der Monat endet am 1. um 00:00 UTC, die Diamanten kommen von selbst.</p>
<p>Kategorie-, Vermögens- und Levelranglisten haben keine Belohnung.</p>`],
["Einladen und teilen",`<h1>Einladen und teilen</h1>
<h2>Freunde einladen</h2>
<p>Dein Einladungscode ist deine Spieler-ID. Bei der Anmeldung trägt dein Freund deine ID in das optionale Feld Einladungscode ein. Der Einladungslink, den du aus dem Spiel teilst, öffnet eine Seite: Unter Android wird der Code automatisch übernommen, wenn das Spiel über diese Seite installiert wird; auf dem iPhone kopierst du den Code einfach und fügst ihn ein.</p>
<ul><li>Wenn dein Freund Level 6 erreicht und sein Konto mit Google oder Apple verknüpft, bekommt ihr beide eine Belohnung.</li>
<li>Gastkonten und Konten auf demselben Telefon zählen nicht.</li>
<li>Belohnungen landen in deinem Postfach; mit „Abholen“ nimmst du sie. Jeder gezählte Freund bringt 10 Edelsteine, bei bestimmten Anzahlen kommt eine Stufenbelohnung dazu.</li>
<li>Erreicht dein Freund Level 6, bekommt ihr beide eine Nachricht mit Namen: seine nennt dich, deine nennt ihn. Jede Nachricht hat ihren eigenen Knopf „Abholen“ und wartet im Posteingang, bis du sie abholst.</li>
<li>Im Reiter „Meine Freunde“ im Einladungsfenster siehst du Freunde, die mit deinem Code beigetreten sind, ihr Level und was bis zur Belohnung fehlt. Wer das Spiel ohne deinen Code installiert hat, erscheint nicht.</li></ul>
<div class="scroll"><table><tr><th>Gezählte Einladungen</th><th>Stufenbelohnung</th><th>Insgesamt</th></tr><tr><td>1</td><td>20 Edelsteine</td><td>30 Edelsteine</td></tr><tr><td>10</td><td>150 Edelsteine</td><td>270 Edelsteine</td></tr><tr><td>20</td><td>230 Edelsteine</td><td>600 Edelsteine</td></tr><tr><td>30</td><td>250 Edelsteine</td><td>950 Edelsteine</td></tr><tr><td>40</td><td>300 Edelsteine</td><td>1350 Edelsteine</td></tr><tr><td>50</td><td>350 Edelsteine</td><td>1800 Edelsteine</td></tr></table></div>
<p>10 Einladungen ergeben zusammen 30 Tage VIP Lite, 20 Einladungen 30 Tage VIP. Jede Stufe gibt es einmal.</p>
<h2>Teilen-Bildschirm</h2>
<p>Der Knopf „Teilen“ im Edelstein-Shop oder im Einladungsfenster erstellt ein Bild nur für dich: deine Firma, dein Wochengewinn oder die echte Preiskurve deiner Ware, dazu dein Einladungscode. Wähle Instagram, TikTok, WhatsApp, Threads oder X; die App öffnet sich fertig zum Teilen. Du kannst einem Freund auch nur den kurzen Einladungstext schicken.</p>
<p>Das Teilen selbst wird nicht belohnt. Die Belohnung bekommt ihr beide, wenn dein Freund mit deinem Code Level 6 erreicht und sein Konto verknüpft. Nach einem besonderen Moment schlägt das Spiel höchstens einmal am Tag das Teilen vor; du kannst es einfach schließen.</p>
<h2>Live-Events</h2>
<p>Von Zeit zu Zeit startet ein Event für alle Händler gleichzeitig: schnellere oder günstigere Fracht, schnellere Verkäufe, mehr Erfahrung, günstigerer Einkauf, schnellere Produktion oder weniger Marktplatzprovision. Während es läuft, siehst du auf dem Startbildschirm einen Streifen; tippe darauf, um zu lesen, was sich ändert und wann es endet. Es wirkt von selbst. Fracht, die vorher losfuhr, behält ihre Ankunftszeit; deine laufenden Angebote verkaufen sich während des Events schneller.</p>
<h2>Tradehold-Verkäufe <span class="tag">Bald</span></h2>
<p>Ab und zu verkauft Tradehold Waren direkt an die Spieler. Es gibt zwei Arten:</p>
<ul><li><b>Blitzverkauf:</b> Der Preis ist fest und liegt unter dem Markt. Alle teilen sich den Vorrat; ist er leer, endet der Verkauf. Die Ware kommt sofort in dein Lager.</li>
<li><b>Auktion:</b> Die Ware wird in Posten geteilt, jeden Posten bekommt das höchste Gebot. Jedes neue Gebot muss mindestens 5 % höher sein. Dein Gebot wird aus der Kasse reserviert; wirst du überboten, kommt alles sofort zurück. Ein Gebot in der letzten Minute verlängert den Posten um 1 Minute.</li></ul>
<p>Was verkauft wird, zeigen wir im Spiel 1 Stunde vorher, Mengen und Preise 30 Minuten vorher. Tippst du auf „Erinnern“, meldet sich dein Handy. Ist dein Lager voll, geht gewonnene Ware nicht verloren: Sie wartet auf dich. Manche Verkäufe haben ein Limit pro Spieler, ein Mindestlevel oder brauchen ein verknüpftes Konto; das steht auf dem Bildschirm.</p>
<p>Waren von hier beeinflussen die Marktpreise nicht. In einer Auktion ist der Firmenname des führenden Spielers für alle sichtbar.</p>`],
["VIP, Videos und Edelsteine",`<h1>VIP, Videos und Edelsteine</h1>
<p>In Tradehold wird kein Spielgeld verkauft. Gewinn hängt immer von deinen Entscheidungen ab; Geld auszugeben verkürzt nur Wartezeiten.</p>
<h2>Videos (freiwillig)</h2>
<ul><li>Halbieren die Fahrzeit einer Lieferung unterwegs.</li><li>Verkaufen sofort die Hälfte eines Angebots.</li><li>Verkürzen eine laufende Forschung um 30 Minuten; bei weniger als 30 Minuten ist sie sofort fertig. 15 Minuten zwischen Videos.</li><li>Nach dem Tagesgeschenk bringt ein Video dasselbe Geschenk noch einmal (einmal am Tag).</li><li>Verdoppeln einmal die Dauer des Willkommen-zurück-Pakets.</li><li>Holen auf dem Auftragsbrett nach einer Lieferung sofort den nächsten Auftrag (im selben Feld jede zweite Wartezeit).</li><li>Nach dem Video erscheint in der Bildschirmmitte eine kleine Übersicht: gesparte Minuten, sofort erhaltenes Geld und wie viel über dem Marktpreis du verkauft hast.</li></ul>
<h2>Diamanten-Shop</h2>
<p>Tippe auf den Diamanten oben in der Leiste. Links gibt es vier Bereiche: <b>VIP</b>, <b>Diamanten</b>, <b>Mit Diamanten</b> und <b>Gratis Diamanten</b>. Tippst du auf eine Karte, zeigt das Feld rechts den Inhalt, den Preis pro Tag und den Kaufknopf. Die Preise kommen von Google Play oder dem App Store, in deiner Währung inklusive Steuern.</p>
<h2>VIP Lite</h2>
<ul><li>Automatische Marktverfolgung: dein Angebotspreis folgt dem Markt von selbst.</li><li>Der ganze Marktbildschirm.</li><li>10 Preisalarme (alle anderen haben 3).</li><li>Video-Belohnungen weiterhin per Video.</li></ul>
<p><b>Tagespässe für 7, 15 und 30 Tage</b> sind Einmalkäufe und verlängern sich nie. Sie enden einfach; läuft schon einer, kommen die neuen Tage dazu. Das <b>Monatsabo</b> ist pro Tag am günstigsten, der erste Monat kostet die Hälfte.</p>
<h2>VIP <span class="tag">Abo</span></h2>
<ul><li>Alles aus VIP Lite.</li><li>Manager inklusive.</li><li>20 Preisalarme.</li><li>Keine Werbung; Video-Belohnungen kommen mit einem Tippen, ohne Video.</li><li>Wartezeiten und Limits sind für alle gleich.</li>
<li><b>Marktbildschirm:</b> Bestseller, gesättigte Waren, Gewinner und Verlierer sowie die Landeswirtschaft der letzten 24 Stunden und Woche in jedem Land, das du eröffnet hast. Er sammelt nur, was alle sehen können, und rechnet keinen Gewinn. Ohne VIP siehst du die ersten 3 Zeilen deines eigenen Landes.</li></ul>
<p>Im Monatsabo kostet der erste Monat die Hälfte; es gibt auch einmalige Pässe für 7, 15 und 30 Tage. Mit VIP pausieren deine restlichen VIP-Lite- und Manager-Tage und laufen danach weiter. Wenn du deine Angebote selbst verfolgst, verdienst du ohne VIP genauso viel.</p>
<h2>Diamanten</h2>
<p>Diamantenpakete gibt es von 50 bis 1.700 Diamanten; größere Pakete bringen bis zu 41 % mehr Diamanten fürs gleiche Geld. <b>Dein erster Diamantenkauf bringt doppelte Diamanten.</b></p>
<p>Mit Diamanten kaufst du VIP-Lite-Tage (7 Tage 90, 15 Tage 160, 30 Tage 270) und VIP-Tage (7 Tage 225, 15 Tage 400, 30 Tage 650) und stellst den Manager ein. Spielgeld gibt es für Diamanten nie.</p>
<p><b>Gratis Diamanten:</b> das Tagesgeschenk, Einladungen, Erfolge und die Wochenliga bringen Diamanten. Verpasst du beim Tagesgeschenk einen Tag, geht es bei Tag 1 los; jeden Tag wächst das Geschenk.</p>
<h2>Angebote</h2>
<ul><li><b>Startpaket:</b> jede Firma kann es einmal kaufen. 250 Diamanten, 7 Tage VIP Lite und die Gründer-Farbe, die es nur in diesem Paket gibt.</li>
<li><b>Monatliche Diamantenkarte:</b> sofort 30 Diamanten, dann 30 Tage lang 5 Diamanten an jedem Tag, an dem du reinschaust (180 insgesamt). Verpasste Tage verfallen. Sie verlängert sich nie.</li>
<li><b>Saisonkarte:</b> eine Saison ist ein Kalendermonat. Für abgeholte Aufgabenbelohnungen gibt es Punkte (Tages- und Leitaufgaben 1, Wochenaufgaben 3). Die Belohnungen der oberen Reihe sind für alle und gleichmäßig verteilt, mit höchstens 2 leeren Stufen dazwischen; mit der Karte gibt es auch die Diamanten der unteren Reihe, 3 Tage VIP Lite und auf der letzten Stufe die Saison-Farbe. Am Monatsende fangen die Punkte neu an; verdiente, nicht abgeholte Belohnungen bekommst du beim nächsten Besuch.</li></ul>
<h2>Looks</h2>
<p>Ändert die Farbe deines Firmennamens: alle sehen sie oben in der Leiste und in der Wochenliga. Gold, Smaragd, Rubin, Saphir und Amethyst kosten je 200 Diamanten; Gründer- und Saison-Farbe sind nicht käuflich. Nur Optik, am Spiel ändert sich nichts. Das <b>?</b> auf jeder Karte dreht sie um und erklärt sie.</p>
<p>Abo- und Kaufregeln findest du in den <a href="terms.html#abonelik">Nutzungsbedingungen</a>.</p>`],
["Demnächst",`<h1>Demnächst</h1>
<p>Große Systeme auf der Roadmap. Tippe im Spiel unter Profil > Demnächst auf „Will ich“; die Spieler bestimmen die Reihenfolge.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Demnächst</span></b><span>Öffne deine Marke für andere. Sie betreiben, du bekommst einen Anteil.</span></a>
<a href="#yakinda"><b>Neue Länder <span class="tag">Demnächst</span></b><span>Jedes mit eigenen Preisen und eigener Nachfrage.</span></a>
<a href="#yakinda"><b>Neue Produktionslinien <span class="tag">Demnächst</span></b><span>Deine eigene Kette vom Rohstoff bis ins Regal.</span></a>
<a href="#yakinda"><b>Transportgeschäft <span class="tag">Demnächst</span></b><span>Fahre mit deinen Fahrzeugen Ladungen anderer Händler.</span></a>
<a href="#yakinda"><b>Händlerschaft <span class="tag">Demnächst</span></b><span>Werde regionaler Händler einer Marke.</span></a>
<a href="#yakinda"><b>Partnerschaften <span class="tag">Demnächst</span></b><span>Mach große Geschäfte zusammen mit anderen Händlern.</span></a>
</div>`],
["Häufige Fragen",`<h1>Häufige Fragen</h1>
<h2>Kann ich offline spielen?</h2><p>Nein, das Spiel braucht Internet. Deine Angebote verkaufen sich aber weiter, während du weg bist.</p>
<h2>Komme ich ohne Bezahlen voran?</h2><p>Ja. Spielgeld wird nie verkauft; Bezahlen verkürzt nur Wartezeiten.</p>
<h2>Geht mein Fortschritt verloren?</h2><p>Ein Gastkonto ist an das Gerät gebunden (Handy oder Tablet). Verknüpfe es mit Google, dann bleibt dein Fortschritt in deinem Konto.</p>
<h2>Mein VIP oder meine Edelsteine fehlen.</h2><p>Nutze „Käufe wiederherstellen“ in den Einstellungen. Hilft das nicht, schreib uns über die <a href="support.html">Support</a>-Seite.</p>
<h2>Wie lösche ich mein Konto?</h2><p>Einstellungen > Konto löschen. Details: <a href="delete-account.html">Konto löschen</a>.</p>
<h2>Ich habe einen Fehler gefunden oder eine Idee.</h2><p>Nutze den Support-Chat im Spiel oder die E-Mail auf der <a href="support.html">Support</a>-Seite.</p>
<h2>Habe ich Nachteile, wenn ich in einem anderen Land starte?</h2><p>Nein. Die Länder sind gleichwertig, und Ranglisten nutzen einen gemeinsamen Spielwert.</p>
<h2>Was passiert, wenn ich einen Kredit nicht zurückzahlen kann?</h2><p>Es kommen 10 % Verzugsgebühr dazu, und du bekommst 24 Stunden Aufschub. Details: Abschnitt Bank.</p>
<h2>Kann ich die Hinweise oben ausschalten?</h2><p>Ja. Wenn Ware ankommt, ein Angebot endet, eine Forschung fertig ist oder bei der Bank etwas passiert, erscheint oben kurz ein Hinweis; gleiche Hinweise werden zusammengefasst. Unter Einstellungen > Benachrichtigungen kannst du jede Art einzeln ausschalten.</p>
<h2>Wie oft bekomme ich Benachrichtigungen aufs Handy?</h2><p>Wir melden uns, wenn etwas fertig ist. Was kurz nacheinander fertig wird, kommt in einer Benachrichtigung. Je länger du weg bist, desto größer werden die Abstände; sobald du spielst, beginnt es von vorn. Von 23:00 bis 08:00 Uhr ist Ruhe, Gesammeltes kommt morgens in einer Benachrichtigung. Mit dem Mondschalter unter Einstellungen > Benachrichtigungen kommt eine Art auch nachts.</p>`]
]};

const side=document.getElementById("side"),main=document.getElementById("main"),sel=document.getElementById("secsel");
let lang="tr";
function cur(){const h=location.hash.slice(1);return IDS.includes(h)?h:IDS[0]}
function draw(){const L=W[lang]||W.en,id=cur(),i=IDS.indexOf(id);
side.innerHTML='<h3>'+L.side+'</h3>'+L.s.map((s,k)=>'<a href="#'+IDS[k]+'"'+(k===i?' aria-current="true"':'')+'><span class="n">'+(k+1)+'</span>'+s[0]+'</a>').join("");
sel.innerHTML='<select id="secpick" aria-label="'+L.side+'">'+L.s.map((s,k)=>'<option value="'+IDS[k]+'"'+(k===i?' selected':'')+'>'+(k+1)+'. '+s[0]+'</option>').join("")+'</select>';
const p=i>0?'<a href="#'+IDS[i-1]+'"><small>'+L.prev+'</small>'+L.s[i-1][0]+'</a>':'<span></span>';
const n=i<IDS.length-1?'<a class="next" href="#'+IDS[i+1]+'"><small>'+L.next+'</small>'+L.s[i+1][0]+'</a>':'';
main.innerHTML=(window.THVIZ?window.THVIZ(lang,id,L.s[i][1]):L.s[i][1])+'<nav class="pager">'+p+n+'</nav>';
document.title=(i?L.s[i][0]+" · ":"")+"Tradehold";
for(const a of main.querySelectorAll('a[href$=".html"],a[href*=".html#"]')){const u=new URL(a.getAttribute("href"),location.href);u.searchParams.set("lang",lang);a.href=u.pathname.split("/").pop()+u.search+u.hash}}
sel.addEventListener("change",e=>{if(e.target.id==="secpick")location.hash=e.target.value});
addEventListener("hashchange",()=>{draw();scrollTo(0,0)});
window.renderPage=l=>{lang=l;draw()};
}
