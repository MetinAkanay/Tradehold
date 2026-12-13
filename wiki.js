{
/* Oyun rehberi içeriği. Her dil aynı bölüm sırasını kullanır. Yeni dil eklerken bu nesneye bir anahtar ekle. */
const W={};
const IDS=["genel","baslangic","kategoriler","tedarik","depo-dukkan","satis","piyasa","pazar","seviye","gelisim","basarimlar","uretim","ulkeler","vip","yakinda","sss"];

W.tr={side:"Bölümler",prev:"Önceki",next:"Sonraki",s:[
["Tradehold nedir?",`<div class="hero"><div><h1>Ucuza al, kârla sat, holding ol.</h1><p>Tradehold, Türkiye haritasında geçen çok oyunculu bir ticaret oyunu. Ülkenin dört bir yanından mal alırsın, deponu ve dükkanlarını kurarsın, gerçek oyuncularla aynı canlı piyasada satarsın.</p><p>Fiyatlar telefonunda değil, sunucuda herkes için birlikte belirlenir. Senin kararların piyasayı, piyasa da senin kazancını etkiler.</p></div><img src="logo.png" alt="Tradehold logosu"></div>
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
<p>Oyunu ilk açtığında kısa bir hoş geldin rehberi oyunun mantığını beş adımda anlatır. Sonra iki seçim yaparsın:</p>
<ol><li><b>Kategorini seç.</b> Kendi kategorinde daha ucuza alırsın ve ileride orada üretim yaparsın. Seçim ekranında her kategoride kaç tüccar olduğu görünür.</li>
<li><b>Merkezini kur.</b> Şirket merkezini ve ilk depoyu bir il ve ilçede açarsın. Konumun, mal alırken kargo mesafesini ve dükkanlarının satacağı yeri belirler.</li></ol>
<p>Ardından oyun seni adım adım ilk alışına ve ilk satışına götürür: Tedarik sekmesinden bir ürün seçersin, tedarikçiyi ve adedi belirlersin, mal kargoyla deponuna gelir, Satış sekmesinden fiyatını seçip satışa koyarsın.</p>
<h2>Hesap</h2>
<p>Misafir olarak hemen başlayabilirsin. İlerlemen kaybolmasın diye hesabını Google ile bağlaman önerilir. Oyuncu pazarında diğer oyuncularla ticaret için bağlı bir hesap gerekir.</p>
<div class="tip">Unuttuğun bir şey olursa ekranlardaki soru işaretine dokun, o anlatım tekrar açılır. Rehberin tamamını Ayarlar > Yardım'dan yeniden izleyebilirsin.</div>`],
["Kategoriler",`<h1>Kategoriler</h1>
<p>Oyunda 12 kategori var. Başta birini seçersin; o kategoride alış fiyatın daha düşüktür ve gelişim ağacında sana özel araştırmalar açılır.</p>
<div class="scroll"><table><tr><th>Kategori</th><th>Kategori</th></tr>
<tr><td>Tekstil</td><td>Elektronik</td></tr><tr><td>Kozmetik</td><td>Mobilya</td></tr><tr><td>Oyuncak</td><td>Ayakkabı ve Çanta</td></tr><tr><td>Spor ve Outdoor</td><td>Ev ve Mutfak</td></tr><tr><td>Kırtasiye ve Kitap</td><td>Evcil Hayvan</td></tr><tr><td>Anne ve Bebek</td><td>Takı ve Aksesuar</td></tr></table></div>
<h2>Rekabet</h2>
<p>Kalabalık kategoride aynı ürünü satan çok kişi olur, fiyatlar baskılanır. Az tüccarlı kategoride pazar daha rahattır. Kendi kategorinin dışındaki ürünleri de alıp satabilirsin, sadece biraz daha pahalıya alırsın.</p>`],
["Tedarik ve kargo",`<h1>Tedarik ve kargo</h1>
<p>Her ürün ülkenin dört bir yanında üretilir. Hangi tedarikçiden alacağını sen seçersin, varsayılan bir seçim yoktur.</p>
<div class="scroll"><table><tr><th></th><th>Yakından almak</th><th>Uzaktan almak</th></tr>
<tr><td>Adet fiyatı</td><td>Pahalı</td><td>Ucuz</td></tr><tr><td>Kargo ücreti</td><td>Düşük</td><td>Yüksek</td></tr><tr><td>Varış süresi</td><td>Kısa</td><td>Uzun</td></tr></table></div>
<p>Mesafe gerçek kilometreye göre ve senin deponun yerine göre hesaplanır. Kimse hem yakından hem ucuza alamaz; kararı sen verirsin.</p>
<h2>Araçlar</h2>
<p>Siparişte malı hangi araçla taşıyacağını seçersin. Büyük araç tek seferde çok mal taşır ama dolu gitmesi gerekir.</p>
<div class="scroll"><table><tr><th>Araç</th><th>Kapasite</th><th>Açılış</th></tr>
<tr><td>Hafif ticari</td><td>400 adet</td><td>Baştan açık</td></tr><tr><td>Kamyonet</td><td>1.500 adet</td><td>Seviye 5 + araştırma</td></tr><tr><td>Kamyon</td><td>4.000 adet</td><td>Seviye 10 + araştırma</td></tr><tr><td>Tır</td><td>9.000 adet</td><td>Seviye 16 + araştırma</td></tr></table></div>
<div class="tip">Yoldaki bir kargoda kısa bir video izleyerek kalan süreyi yarıya indirebilirsin. VIP'te bu tek dokunuştur.</div>`],
["Depo ve dükkanlar",`<h1>Depo ve dükkanlar</h1>
<h2>Depo</h2>
<p>Depon il düzeyindedir. Aldığın her mal önce depona gelir. Deponun kapasitesi sınırlıdır: dolarsa yeni alım yapamazsın, önce satman gerekir. Depo dolmak üzereyken oyun sana haber verir.</p>
<h2>Dükkanlar</h2>
<p>Seviye 4'te ilçelerde dükkan açabilirsin. Dükkan tek seferde satın alınır, kira yoktur. Dükkan satışından komisyon kesilmez ama dükkan saat saat fatura öder; boş duran dükkan zarar ettirir, rafı dolu tutmak gerekir.</p>
<ul><li>Fatura açıkken kasadan kendiliğinden ödenir. Kapatırsan borç birikir; iki günlük gideri geçince dükkanın satışı durur.</li>
<li>Dükkanın satışı ilçenin nüfusuna bağlıdır: büyük ilçede daha çok satar. Aynı ilçedeki dükkanlar o ilçenin talebini paylaşır.</li>
<li>Mal depodan dükkana taşınır. Uzak ilçede dükkan açmak daha fazla kargo ücreti ve süre demektir.</li></ul>`],
["Satış",`<h1>Satış</h1>
<p>Satış ekranında her kart bir satış yeridir: e-ticaret ya da dükkanların. Eline geçecek para ve tahmini süre önceden hesaplı gösterilir.</p>
<h2>E-ticaret</h2>
<p>İnternetten satışta müşteriler oyunun kendisidir ve bulunduğun il fark etmez. Satıştan komisyon kesilir.</p>
<h2>Fiyat ve hız</h2>
<ul><li>Piyasa fiyatına yakın koyarsan dengeli satar.</li><li>Pahalı koyarsan kâr artar ama yavaş satar.</li><li>Ucuza koyarsan hızlı satar ama zarar edebilirsin.</li></ul>
<p>Müşteriler malını parça parça alır, para kendiliğinden kasana geçer. İlanın fiyatı sabit kalır ama piyasa oynar: piyasa yükselirse ilanın ucuz kalır ve hızlanır, düşerse yavaşlar. "Piyasaya uyarla" ile fiyatını bugünkü piyasaya göre yeniden ayarlayabilirsin.</p>
<h2>Yarısını hemen sat</h2>
<p>Satıştaki bir ilanda kısa bir video izlersen malın yarısı hemen satılır, kalan yarı da yarı sürede biter. Hemen satılan kısım senin fiyatından satılır, ama en fazla piyasanın %10 üstünden.</p>
<div class="tip">Bu özelliği kullandığın ilan kilitlenir ve kaldırılamaz. Fiyatını da sadece piyasanın o zamandan beri oynadığı kadar, aynı yönde değiştirebilirsin.</div>`],
["Canlı piyasa ve haberler",`<h1>Canlı piyasa ve haberler</h1>
<p>Tradehold'da fiyatlar sunucuda, tüm oyuncular için ortak belirlenir.</p>
<ul><li>Oyuncular bir ürünü çok satarsa fiyatı düşer, çok alırsa yükselir.</li><li>Her ürün kendi yolunda gider: tişört düşerken şemsiye yükselebilir.</li><li>Oyuncu azken de piyasa boş kalmasın diye fiyatlar hafifçe dalgalanır.</li></ul>
<h2>Günlük haberler</h2>
<p>Her gün yeni olaylar olur: bir ilde kıtlık, bir üründe talep patlaması gibi. Haberler ekranında bugünün olaylarını ve piyasa raporunu görürsün. Haberi önce okuyan fırsatı önce yakalar.</p>
<p>Gelir-gider raporunda kendi şirketinin nereden kazanıp nereye harcadığını görebilirsin.</p>`],
["Oyuncu pazarı",`<h1>Oyuncu pazarı</h1>
<p>Seviye 5'te oyuncu pazarı açılır. Burada diğer tüccarların koyduğu ilanlardan mal alır, kendi malını onlara satarsın. Pazarda alıp satmak için o ülkenin oyuncu pazarı lisansı gerekir.</p>
<ul><li>Pazardan aldığın mal depona gelir. Onu e-ticarette satabilir ya da dükkanının rafına gönderebilirsin.</li><li>Kendi ilanını alamazsın.</li><li>İlan fiyatları belirli bir alt ve üst sınır içinde olmalıdır.</li><li>Oyuncular arası ticaret için hesabın Google (ileride Apple) ile bağlı olmalıdır.</li></ul>
<div class="tip">Pazarda adil oyun için şüpheli işlemler bir insan tarafından incelenir. Ayrıntı için Kullanım Koşulları'na bak.</div>`],
["Seviye ve deneyim",`<h1>Seviye ve deneyim</h1>
<p>Ticaret yaptıkça deneyim puanı (XP) kazanır ve seviye atlarsın. Oyunda 60 seviye var ve ilerleme bilerek yavaş tutulur: imparatorluk birkaç günde değil, haftalar ve aylar içinde kurulur.</p>
<h2>Deneyim nereden gelir?</h2>
<!--v:xp-->
<p>Satıştan gelen XP sattığın adete değil cirona bağlıdır. Böylece ucuz ürün satan da pahalı ürün satan da aynı adil hızla ilerler.</p>
<h2>Seviyeyle neler açılır?</h2>
<!--v:levels-->
<div class="tip">Kilitli sistemlerin sadece adı ve kilidi görünür. İçini o seviyeye gelince keşfedersin.</div>`],
["Gelişim ağacı",`<h1>Gelişim ağacı</h1>
<p>Seviye 5'te gelişim ağacı açılır. Araştırmalar şirketini kalıcı olarak güçlendirir: daha ucuz alım, daha hızlı kargo, daha çok dükkan, daha düşük komisyon gibi.</p>
<!--v:rules-->
<h2>Dallar</h2>
<!--v:branches-->
<h2>Örnek yol: araç ehliyetleri</h2>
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
<p>Her şirket Türkiye'de başlar: 81 il ve ilçeleriyle tam harita. Kendi ülkende e-ticaret ve depo hazırdır.</p>
<p>Seviye atladıkça yurt dışı pazarlarına açılırsın. Yabancı pazarda fiyatlar daha yüksektir ama gümrük ve komisyon da vardır.</p>
<div class="scroll"><table><tr><th>Ülke</th><th>Açılış seviyesi</th></tr><tr><td>Azerbaycan</td><td>8</td></tr><tr><td>Almanya</td><td>10</td></tr><tr><td>İngiltere</td><td>15</td></tr></table></div>
<h2>Dört adım</h2>
<p>Her ülke sırayla açılır: ülkeye giriş, e-ticaret lisansı, depo izni, dükkan izni. Her adımın bir bedeli ve bekleme süresi vardır; süre dolunca izin kendiliğinden gelir.</p>
<div class="tip">Yeni ülkeler güncellemelerle eklenir.</div>`],
["VIP, video ve elmas",`<h1>VIP, video ve elmas</h1>
<p>Tradehold'da oyun parası satılmaz. Kazanmak her zaman senin kararlarına bağlıdır; para harcamak sadece bekleme süresini kısaltır.</p>
<h2>Videolar (isteğe bağlı)</h2>
<ul><li>Yoldaki kargonun süresini yarıya indirir.</li><li>Satıştaki ilanın yarısını hemen satar.</li></ul>
<h2>VIP <span class="tag">Abonelik</span></h2>
<ul><li>Reklam yok; hızlandırmalar video izlemeden, tek dokunuşla olur.</li><li>Otomatik piyasa takibi: ilan fiyatın piyasayla birlikte kendiliğinden güncellenir.</li></ul>
<p>İlanlarını kendin takip edersen aynı kazancı VIP olmadan da alırsın.</p>
<h2>Elmas</h2>
<p>Elmasla yoldaki kargoyu hemen getirebilir, ilandaki malı hemen satabilir ya da VIP açabilirsin. Elmasla oyun parası alınmaz. Elmas paketleri mağazaya eklendiğinde fiyatlar uygulama içinde gösterilir.</p>
<p>Abonelik ve satın alma kuralları <a href="terms.html#abonelik">Kullanım Koşulları</a> sayfasında.</p>`],
["Yakında",`<h1>Yakında</h1>
<p>Yol haritasındaki büyük sistemler. Oyunda Profil > Yakında ekranında "Bekliyorum" diyerek hangisini istediğini söyleyebilirsin; önceliği oyuncular belirler.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Yakında</span></b><span>Markanı başkalarına aç. Onlar işletir, sen pay alırsın.</span></a>
<a href="#yakinda"><b>Yeni ülkeler <span class="tag">Yakında</span></b><span>Her ülkenin fiyatı ve talebi farklı.</span></a>
<a href="#yakinda"><b>Yeni üretim hatları <span class="tag">Yakında</span></b><span>Hammaddeden rafa kendi zincirin.</span></a>
<a href="#yakinda"><b>Araç filosu ve kargo <span class="tag">Yakında</span></b><span>Kendi araçlarını al, başkalarının yükünü taşı.</span></a>
<a href="#yakinda"><b>Bayilik <span class="tag">Yakında</span></b><span>Bir markanın bölge bayisi ol.</span></a>
<a href="#yakinda"><b>Ortaklık <span class="tag">Yakında</span></b><span>Başka tüccarlarla birlikte büyük işler yap.</span></a>
</div>`],
["Sık sorulanlar",`<h1>Sık sorulanlar</h1>
<h2>Oyun çevrimdışı oynanır mı?</h2><p>Hayır, internet gerekir. Ama sen oyunda değilken ilanların satılmaya devam eder.</p>
<h2>Para harcamadan ilerleyebilir miyim?</h2><p>Evet. Oyun parası satılmaz; ödeme sadece beklemeyi kısaltır.</p>
<h2>İlerlemem kaybolur mu?</h2><p>Misafir hesap cihaza bağlıdır (telefon ya da tablet). Hesabını Google ile bağlarsan ilerlemen hesabında saklanır.</p>
<h2>Satın aldığım VIP veya elmas görünmüyor.</h2><p>Ayarlar'daki "Satın alımları geri yükle" düğmesini dene. Olmazsa <a href="support.html">Destek</a> sayfasından bize yaz.</p>
<h2>Hesabımı nasıl silerim?</h2><p>Ayarlar > Hesabımı sil. Ayrıntı: <a href="delete-account.html">Hesap silme</a>.</p>
<h2>Bir hata buldum ya da önerim var.</h2><p>Oyundaki destek sohbetinden ya da <a href="support.html">Destek</a> sayfasındaki e-postadan bize ulaş.</p>`]
]};

W.en={side:"Sections",prev:"Previous",next:"Next",s:[
["What is Tradehold?",`<div class="hero"><div><h1>Buy low, sell high, build a holding.</h1><p>Tradehold is a multiplayer trading game set on the map of Türkiye. Source goods from all over the country, build your warehouse and shops, and sell in the same live market as real players.</p><p>Prices are set on the server for everyone together, not on your phone. Your choices move the market, and the market moves your profit.</p></div><img src="logo.png" alt="Tradehold logo"></div>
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
<p>When you first open the game, a short welcome guide explains the idea in five steps. Then you make two choices:</p>
<ol><li><b>Pick your category.</b> You buy cheaper in your own category and later produce there. The picker shows how many traders are in each category.</li>
<li><b>Set up your headquarters.</b> You open your HQ and first warehouse in a province and district. Your location decides shipping distances and where your shops sell.</li></ol>
<p>The game then walks you through your first purchase and sale: pick a product in Supply, choose a supplier and quantity, the goods ship to your warehouse, and you list them in Sales at the price you choose.</p>
<h2>Account</h2>
<p>You can start right away as a guest. Linking your account to Google is recommended so you never lose progress. Trading with other players on the player market needs a linked account.</p>
<div class="tip">Forgot something? Tap the question mark on a screen to replay that guide. You can replay the whole guide from Settings > Help.</div>`],
["Categories",`<h1>Categories</h1>
<p>There are 12 categories. You pick one at the start: you buy cheaper there and unlock research made for your sector.</p>
<div class="scroll"><table><tr><th>Category</th><th>Category</th></tr>
<tr><td>Textiles</td><td>Electronics</td></tr><tr><td>Cosmetics</td><td>Furniture</td></tr><tr><td>Toys</td><td>Shoes and Bags</td></tr><tr><td>Sports and Outdoor</td><td>Home and Kitchen</td></tr><tr><td>Stationery and Books</td><td>Pets</td></tr><tr><td>Mother and Baby</td><td>Jewellery and Accessories</td></tr></table></div>
<h2>Competition</h2>
<p>A crowded category means many sellers of the same products and pressure on prices. A quieter category is easier. You can also trade products outside your category; you just buy them at a slightly higher price.</p>`],
["Supply and shipping",`<h1>Supply and shipping</h1>
<p>Every product is made all over the country. You choose which supplier to buy from; nothing is preselected.</p>
<div class="scroll"><table><tr><th></th><th>Buying near</th><th>Buying far</th></tr>
<tr><td>Unit price</td><td>Higher</td><td>Lower</td></tr><tr><td>Shipping cost</td><td>Lower</td><td>Higher</td></tr><tr><td>Delivery time</td><td>Short</td><td>Long</td></tr></table></div>
<p>Distance is calculated in real kilometres from your own warehouse. Nobody can buy both near and cheap; the trade-off is yours.</p>
<h2>Vehicles</h2>
<p>You choose the vehicle for each order. Bigger vehicles carry more in one trip but need to travel well loaded.</p>
<div class="scroll"><table><tr><th>Vehicle</th><th>Capacity</th><th>Unlock</th></tr>
<tr><td>Light van</td><td>400 units</td><td>From the start</td></tr><tr><td>Pickup truck</td><td>1,500 units</td><td>Level 5 + research</td></tr><tr><td>Truck</td><td>4,000 units</td><td>Level 10 + research</td></tr><tr><td>Lorry</td><td>9,000 units</td><td>Level 16 + research</td></tr></table></div>
<div class="tip">Watch a short video on a shipment on the road to halve the remaining time. With VIP it is a single tap.</div>`],
["Warehouse and shops",`<h1>Warehouse and shops</h1>
<h2>Warehouse</h2>
<p>Your warehouse is at province level. Everything you buy arrives there first. Space is limited: when it is full you cannot buy more until you sell. The game warns you before it fills up.</p>
<h2>Shops</h2>
<p>At level 4 you can open shops in districts. A shop is bought once; there is no rent. Shop sales pay no commission, but a shop pays bills every hour, so an empty shop loses money. Keep the shelves stocked.</p>
<ul><li>With auto-pay on, bills are paid from your safe. If you turn it off, debt builds up; past two days of costs the shop stops selling.</li>
<li>Shop sales depend on the district's population: bigger districts sell more. Shops in the same district share its demand.</li>
<li>Goods move from your warehouse to your shops. A shop in a far district means higher shipping cost and longer trips.</li></ul>`],
["Selling",`<h1>Selling</h1>
<p>On the Sales screen every card is a place to sell: e-commerce or one of your shops. The money you will receive and the expected time are shown before you list.</p>
<h2>E-commerce</h2>
<p>Online customers are run by the game, and your province does not matter. A commission is taken from each sale.</p>
<h2>Price and speed</h2>
<ul><li>Near the market price: steady sales.</li><li>Higher price: more profit, slower sales.</li><li>Lower price: fast sales, but you can make a loss.</li></ul>
<p>Customers buy your goods a few at a time and the money goes into your safe automatically. Your listing price stays fixed while the market moves: if the market rises your listing looks cheap and speeds up; if it falls it slows down. Use "Match market" to reset the price to today's market.</p>
<h2>Sell half now</h2>
<p>Watch a short video on a listing and half the goods sell immediately; the other half sells in half the time. The instant half sells at your price, capped at 10% above the market.</p>
<div class="tip">A listing that used this feature is locked and cannot be removed. You can only move its price as far as the market has moved since then, in the same direction.</div>`],
["Live market and news",`<h1>Live market and news</h1>
<p>In Tradehold prices are set on the server and shared by all players.</p>
<ul><li>When players sell a lot of a product its price falls; when they buy a lot it rises.</li><li>Each product moves its own way: T-shirts can fall while umbrellas rise.</li><li>Prices also drift gently so the market stays alive when few players are online.</li></ul>
<h2>Daily news</h2>
<p>New events happen every day, such as a shortage in a province or a demand boom for a product. The News screen shows today's events and the market report. Whoever reads the news first catches the opportunity first.</p>
<p>The income and expense report shows where your company earns and spends.</p>`],
["Player market",`<h1>Player market</h1>
<p>The player market opens at level 5. Buy goods from other traders' listings and sell your own to them. Trading there needs that country's player market licence.</p>
<ul><li>Goods you buy arrive at your warehouse. Sell them online or send them to your shop shelves.</li><li>You cannot buy your own listing.</li><li>Listing prices must stay within a lower and an upper limit.</li><li>Trading between players needs an account linked to Google (Apple later).</li></ul>
<div class="tip">For fair play, suspicious trades are reviewed by a person. See the Terms of Use for details.</div>`],
["Levels and XP",`<h1>Levels and XP</h1>
<p>Trading earns you experience points (XP), and XP raises your level. There are 60 levels and progress is deliberately slow: an empire is built over weeks and months, not a few days.</p>
<h2>Where does XP come from?</h2>
<!--v:xp-->
<p>XP from sales depends on your revenue, not the number of items sold. Selling cheap or expensive goods moves you forward at the same fair pace.</p>
<h2>What do levels unlock?</h2>
<!--v:levels-->
<div class="tip">Locked systems show only their name and a lock. You discover what's inside when you reach that level.</div>`],
["Tech tree",`<h1>Tech tree</h1>
<p>The tech tree opens at level 5. Research makes your company permanently stronger: cheaper buying, faster shipping, more shops, lower commission and more.</p>
<!--v:rules-->
<h2>Branches</h2>
<!--v:branches-->
<h2>Example path: vehicle licences</h2>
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
<p>Every company starts in Türkiye, with the full map of 81 provinces and their districts. At home, e-commerce and your warehouse are ready.</p>
<p>As you level up you can expand into foreign markets. Prices there are higher, but customs and commission apply.</p>
<div class="scroll"><table><tr><th>Country</th><th>Opens at level</th></tr><tr><td>Azerbaijan</td><td>8</td></tr><tr><td>Germany</td><td>10</td></tr><tr><td>United Kingdom</td><td>15</td></tr></table></div>
<h2>Four steps</h2>
<p>Each country opens in order: market entry, e-commerce licence, warehouse permit, shop permit. Each step has a cost and a waiting time; the permit arrives by itself when the time is up.</p>
<div class="tip">New countries are added with updates.</div>`],
["VIP, videos and gems",`<h1>VIP, videos and gems</h1>
<p>Tradehold never sells in-game money. Winning always depends on your decisions; spending only shortens waiting.</p>
<h2>Videos (optional)</h2>
<ul><li>Halve the remaining time of a shipment on the road.</li><li>Sell half of a listing immediately.</li></ul>
<h2>VIP <span class="tag">Subscription</span></h2>
<ul><li>No ads; speed-ups happen with one tap, no video.</li><li>Auto market tracking: your listing price follows the market by itself.</li></ul>
<p>If you track your listings yourself you earn the same without VIP.</p>
<h2>Gems</h2>
<p>Gems can deliver a shipment instantly, sell a listing instantly, or unlock VIP. Gems never buy in-game money. When gem packs are added, prices are shown in the app.</p>
<p>Subscription and purchase rules are in the <a href="terms.html#abonelik">Terms of Use</a>.</p>`],
["Coming soon",`<h1>Coming soon</h1>
<p>Big systems on the roadmap. In the game, tap "I want this" under Profile > Coming soon; players set the priority.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Soon</span></b><span>Open your brand to others. They run it, you take a share.</span></a>
<a href="#yakinda"><b>New countries <span class="tag">Soon</span></b><span>Each with its own prices and demand.</span></a>
<a href="#yakinda"><b>New production lines <span class="tag">Soon</span></b><span>Your chain from raw goods to shelf.</span></a>
<a href="#yakinda"><b>Fleet and cargo <span class="tag">Soon</span></b><span>Own vehicles and carry other traders' loads.</span></a>
<a href="#yakinda"><b>Dealership <span class="tag">Soon</span></b><span>Become a brand's regional dealer.</span></a>
<a href="#yakinda"><b>Partnership <span class="tag">Soon</span></b><span>Team up with other traders.</span></a>
</div>`],
["FAQ",`<h1>Frequently asked questions</h1>
<h2>Can I play offline?</h2><p>No, the game needs internet. But your listings keep selling while you are away.</p>
<h2>Can I progress without paying?</h2><p>Yes. In-game money is never sold; paying only shortens waiting.</p>
<h2>Will I lose my progress?</h2><p>A guest account is tied to the device (phone or tablet). Link your account to Google and your progress is kept with your account.</p>
<h2>My VIP or gems are missing.</h2><p>Try "Restore purchases" in Settings. If that does not help, write to us from the <a href="support.html">Support</a> page.</p>
<h2>How do I delete my account?</h2><p>Settings > Delete my account. Details: <a href="delete-account.html">Account deletion</a>.</p>
<h2>I found a bug or have an idea.</h2><p>Use the in-game support chat or the email on the <a href="support.html">Support</a> page.</p>`]
]};

W.az={side:"Bölmələr",prev:"Əvvəlki",next:"Növbəti",s:[
["Tradehold nədir?",`<div class="hero"><div><h1>Ucuz al, qazancla sat, holdinq qur.</h1><p>Tradehold Türkiyə xəritəsində keçən çoxoyunçulu ticarət oyunudur. Ölkənin hər yerindən mal alırsan, anbarını və mağazalarını qurursan, real oyunçularla eyni canlı bazarda satırsan.</p><p>Qiymətlər telefonunda deyil, serverdə hamı üçün birlikdə müəyyən olunur. Sənin qərarların bazara, bazar da qazancına təsir edir.</p></div><img src="logo.png" alt="Tradehold loqosu"></div>
<h2>Oyunun mahiyyəti</h2>
<div class="cards">
<a href="#tedarik"><b>Al</b><span>Hər məhsul hər ildə istehsal olunur. Yaxın baha, amma sürətli; uzaq ucuz, amma yavaşdır.</span></a>
<a href="#depo-dukkan"><b>Daşı</b><span>Mal yüklə anbarına gəlir, oradan mağazalarına gedir.</span></a>
<a href="#satis"><b>Sat</b><span>Onlayn və ya öz mağazalarında qiyməti sən qoyursan.</span></a>
<a href="#piyasa"><b>Bazarı oxu</b><span>Oyunçular və gündəlik xəbərlər qiymətləri hər gün dəyişir.</span></a>
<a href="#pazar"><b>Oyunçularla ticarət</b><span>Oyunçu bazarında başqa tacirlərdən al, onlara sat.</span></a>
<a href="#seviye"><b>Böyü</b><span>Səviyyə qaldır, araşdır, istehsal et, xaricə çıx.</span></a>
</div>
<div class="tip">Oyun internet tələb edir. Sən oflayn olanda da elanların serverdə satılmağa davam edir, pul avtomatik kassana keçir.</div>`],
["Başlanğıc",`<h1>Başlanğıc</h1>
<p>Oyunu ilk açanda qısa xoş gəldin bələdçisi oyunun məntiqini beş addımda izah edir. Sonra iki seçim edirsən:</p>
<ol><li><b>Kateqoriyanı seç.</b> Öz kateqoriyanda daha ucuz alırsan və gələcəkdə orada istehsal edirsən. Seçim ekranında hər kateqoriyada neçə tacir olduğu görünür.</li>
<li><b>Mərkəzini qur.</b> Şirkət mərkəzini və ilk anbarı bir il və rayonda açırsan. Yerin mal alarkən yük məsafəsini və mağazalarının harada satacağını müəyyən edir.</li></ol>
<p>Sonra oyun səni addım-addım ilk alışına və ilk satışına aparır: Təchizat bölməsində məhsul seçirsən, təchizatçını və sayı müəyyən edirsən, mal anbarına gəlir, Satış bölməsində qiyməti seçib satışa qoyursan.</p>
<h2>Hesab</h2>
<p>Qonaq kimi dərhal başlaya bilərsən. İrəliləyişin itməsin deyə hesabını Google ilə bağlamağın tövsiyə olunur. Oyunçu bazarında ticarət üçün bağlı hesab lazımdır.</p>
<div class="tip">Nəyisə unutsan, ekrandakı sual işarəsinə toxun, o izah yenidən açılır. Bütün bələdçini Ayarlar > Kömək bölməsindən yenidən izləyə bilərsən.</div>`],
["Kateqoriyalar",`<h1>Kateqoriyalar</h1>
<p>Oyunda 12 kateqoriya var. Əvvəlcə birini seçirsən: orada alış qiymətin aşağıdır və inkişaf ağacında sənə xüsusi araşdırmalar açılır.</p>
<div class="scroll"><table><tr><th>Kateqoriya</th><th>Kateqoriya</th></tr>
<tr><td>Tekstil</td><td>Elektronika</td></tr><tr><td>Kosmetika</td><td>Mebel</td></tr><tr><td>Oyuncaq</td><td>Ayaqqabı və çanta</td></tr><tr><td>İdman və açıq hava</td><td>Ev və mətbəx</td></tr><tr><td>Dəftərxana və kitab</td><td>Ev heyvanları</td></tr><tr><td>Ana və körpə</td><td>Zinət və aksesuar</td></tr></table></div>
<h2>Rəqabət</h2>
<p>Sıx kateqoriyada eyni məhsulu satan çox olur, qiymətlər sıxılır. Az tacirli kateqoriyada bazar daha rahatdır. Öz kateqoriyandan kənar məhsulları da ala-sata bilərsən, sadəcə bir az baha alırsan.</p>`],
["Təchizat və yükdaşıma",`<h1>Təchizat və yükdaşıma</h1>
<p>Hər məhsul ölkənin hər yerində istehsal olunur. Hansı təchizatçıdan alacağını sən seçirsən, əvvəlcədən seçilmiş variant yoxdur.</p>
<div class="scroll"><table><tr><th></th><th>Yaxından almaq</th><th>Uzaqdan almaq</th></tr>
<tr><td>Vahid qiyməti</td><td>Baha</td><td>Ucuz</td></tr><tr><td>Yük haqqı</td><td>Aşağı</td><td>Yüksək</td></tr><tr><td>Çatma müddəti</td><td>Qısa</td><td>Uzun</td></tr></table></div>
<p>Məsafə real kilometrlə və sənin anbarının yerinə görə hesablanır. Heç kim həm yaxından, həm də ucuz ala bilməz; qərar sənindir.</p>
<h2>Nəqliyyat</h2>
<p>Sifarişdə malı hansı maşınla daşıyacağını seçirsən. Böyük maşın bir dəfəyə çox mal daşıyır, amma dolu getməlidir.</p>
<div class="scroll"><table><tr><th>Maşın</th><th>Tutum</th><th>Açılma</th></tr>
<tr><td>Yüngül furqon</td><td>400 ədəd</td><td>Əvvəldən açıq</td></tr><tr><td>Pikap</td><td>1.500 ədəd</td><td>Səviyyə 5 + araşdırma</td></tr><tr><td>Yük maşını</td><td>4.000 ədəd</td><td>Səviyyə 10 + araşdırma</td></tr><tr><td>Tır</td><td>9.000 ədəd</td><td>Səviyyə 16 + araşdırma</td></tr></table></div>
<div class="tip">Yolda olan yükdə qısa video izləyərək qalan müddəti yarıya endirə bilərsən. VIP-də bu bir toxunuşdur.</div>`],
["Anbar və mağazalar",`<h1>Anbar və mağazalar</h1>
<h2>Anbar</h2>
<p>Anbarın il səviyyəsindədir. Aldığın hər mal əvvəlcə anbara gəlir. Tutumu məhduddur: dolarsa yeni alış edə bilməzsən, əvvəlcə satmalısan. Anbar dolmaq üzrə olanda oyun xəbər verir.</p>
<h2>Mağazalar</h2>
<p>Səviyyə 4-də rayonlarda mağaza aça bilərsən. Mağaza bir dəfə alınır, icarə yoxdur. Mağaza satışından komissiya tutulmur, amma mağaza saatbasaat hesab ödəyir; boş dayanan mağaza zərər verir, rəfi dolu saxla.</p>
<ul><li>Avtomatik ödəniş açıq olanda hesablar kassadan ödənir. Bağlasan borc yığılır; iki günlük xərci keçəndə mağazanın satışı dayanır.</li>
<li>Mağaza satışı rayonun əhalisindən asılıdır: böyük rayonda daha çox satır. Eyni rayondakı mağazalar o rayonun tələbini bölüşür.</li>
<li>Mal anbardan mağazaya daşınır. Uzaq rayonda mağaza daha çox yük haqqı və vaxt deməkdir.</li></ul>`],
["Satış",`<h1>Satış</h1>
<p>Satış ekranında hər kart bir satış yeridir: elektron ticarət və ya mağazaların. Əlinə keçəcək pul və təxmini müddət əvvəlcədən göstərilir.</p>
<h2>Elektron ticarət</h2>
<p>Onlayn alıcıları oyun idarə edir və olduğun il fərq etmir. Hər satışdan komissiya tutulur.</p>
<h2>Qiymət və sürət</h2>
<ul><li>Bazar qiymətinə yaxın: tarazlı satış.</li><li>Baha qiymət: qazanc çox, satış yavaş.</li><li>Ucuz qiymət: sürətli satış, amma zərər edə bilərsən.</li></ul>
<p>Alıcılar malı hissə-hissə alır, pul avtomatik kassana keçir. Elanın qiyməti sabit qalır, bazar isə dəyişir: bazar qalxsa elanın ucuz qalır və sürətlənir, düşsə yavaşlayır. "Bazara uyğunlaşdır" ilə qiyməti bugünkü bazara görə yenidən qura bilərsən.</p>
<h2>Yarısını indi sat</h2>
<p>Elanda qısa video izləsən malın yarısı dərhal satılır, qalan yarısı da yarı müddətdə bitir. Dərhal satılan hissə sənin qiymətinlə satılır, amma bazardan ən çox 10% yuxarı.</p>
<div class="tip">Bu funksiyanı istifadə etdiyin elan kilidlənir və silinə bilməz. Qiymətini də yalnız bazarın o vaxtdan bəri dəyişdiyi qədər, eyni istiqamətdə dəyişə bilərsən.</div>`],
["Canlı bazar və xəbərlər",`<h1>Canlı bazar və xəbərlər</h1>
<p>Tradehold-da qiymətlər serverdə, bütün oyunçular üçün ortaq müəyyən olunur.</p>
<ul><li>Oyunçular bir məhsulu çox satsa qiyməti düşür, çox alsa qalxır.</li><li>Hər məhsul öz yolu ilə gedir: köynək düşərkən çətir qalxa bilər.</li><li>Oyunçu az olanda da bazar boş qalmasın deyə qiymətlər yüngülcə dalğalanır.</li></ul>
<h2>Gündəlik xəbərlər</h2>
<p>Hər gün yeni hadisələr olur: bir ildə qıtlıq, bir məhsulda tələb partlayışı kimi. Xəbərlər ekranında bugünkü hadisələri və bazar hesabatını görürsən. Xəbəri ilk oxuyan fürsəti ilk tutur.</p>
<p>Gəlir-xərc hesabatında şirkətinin haradan qazanıb haraya xərclədiyini görə bilərsən.</p>`],
["Oyunçu bazarı",`<h1>Oyunçu bazarı</h1>
<p>Səviyyə 5-də oyunçu bazarı açılır. Burada başqa tacirlərin elanlarından mal alır, öz malını onlara satırsan. Bazarda ticarət üçün həmin ölkənin oyunçu bazarı lisenziyası lazımdır.</p>
<ul><li>Bazardan aldığın mal anbarına gəlir. Onu onlayn sata və ya mağazanın rəfinə göndərə bilərsən.</li><li>Öz elanını ala bilməzsən.</li><li>Elan qiymətləri müəyyən alt və üst hədd daxilində olmalıdır.</li><li>Oyunçular arası ticarət üçün hesab Google (sonra Apple) ilə bağlı olmalıdır.</li></ul>
<div class="tip">Ədalətli oyun üçün şübhəli əməliyyatlar insan tərəfindən yoxlanılır. Ətraflı məlumat İstifadə şərtlərindədir.</div>`],
["Səviyyə və təcrübə",`<h1>Səviyyə və təcrübə</h1>
<p>Ticarət etdikcə təcrübə xalı (XP) qazanır və səviyyə atlayırsan. Oyunda 60 səviyyə var və irəliləyiş bilərəkdən yavaş saxlanılır: imperiya bir neçə günə deyil, həftələr və aylar ərzində qurulur.</p>
<h2>Təcrübə haradan gəlir?</h2>
<!--v:xp-->
<p>Satışdan gələn XP satdığın ədədə deyil, dövriyyənə bağlıdır. Belə ki, ucuz məhsul satan da, baha məhsul satan da eyni ədalətli sürətlə irəliləyir.</p>
<h2>Səviyyə ilə nələr açılır?</h2>
<!--v:levels-->
<div class="tip">Kilidli sistemlərin yalnız adı və kilidi görünür. İçini o səviyyəyə çatanda kəşf edirsən.</div>`],
["İnkişaf ağacı",`<h1>İnkişaf ağacı</h1>
<p>Səviyyə 5-də inkişaf ağacı açılır. Tədqiqatlar şirkətini daimi olaraq gücləndirir: daha ucuz alış, daha sürətli daşıma, daha çox mağaza, daha aşağı komissiya və s.</p>
<!--v:rules-->
<h2>Budaqlar</h2>
<!--v:branches-->
<h2>Nümunə yol: maşın vəsiqələri</h2>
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
<p>Hər şirkət Türkiyədə başlayır: 81 il və rayonları ilə tam xəritə. Öz ölkəndə elektron ticarət və anbar hazırdır.</p>
<p>Səviyyə qaldırdıqca xarici bazarlara çıxırsan. Orada qiymətlər yüksəkdir, amma gömrük və komissiya da var.</p>
<div class="scroll"><table><tr><th>Ölkə</th><th>Açılma səviyyəsi</th></tr><tr><td>Azərbaycan</td><td>8</td></tr><tr><td>Almaniya</td><td>10</td></tr><tr><td>Birləşmiş Krallıq</td><td>15</td></tr></table></div>
<h2>Dörd addım</h2>
<p>Hər ölkə ardıcıl açılır: ölkəyə giriş, elektron ticarət lisenziyası, anbar icazəsi, mağaza icazəsi. Hər addımın qiyməti və gözləmə müddəti var; müddət bitəndə icazə özü gəlir.</p>
<div class="tip">Yeni ölkələr yeniləmələrlə əlavə olunur.</div>`],
["VIP, video və almaz",`<h1>VIP, video və almaz</h1>
<p>Tradehold-da oyun pulu satılmır. Qazanmaq həmişə sənin qərarlarından asılıdır; pul xərcləmək yalnız gözləməni qısaldır.</p>
<h2>Videolar (könüllü)</h2>
<ul><li>Yolda olan yükün müddətini yarıya endirir.</li><li>Elanın yarısını dərhal satır.</li></ul>
<h2>VIP <span class="tag">Abunə</span></h2>
<ul><li>Reklam yoxdur; sürətləndirmələr videosuz, bir toxunuşla olur.</li><li>Avtomatik bazar izləmə: elan qiymətin bazarla birlikdə özü yenilənir.</li></ul>
<p>Elanlarını özün izləsən VIP olmadan da eyni qazancı əldə edərsən.</p>
<h2>Almaz</h2>
<p>Almazla yükü dərhal gətirə, elanı dərhal sata və ya VIP aça bilərsən. Almazla oyun pulu alınmır. Almaz paketləri əlavə olunanda qiymətlər tətbiqdə göstərilir.</p>
<p>Abunə və alış qaydaları <a href="terms.html#abonelik">İstifadə şərtləri</a> səhifəsindədir.</p>`],
["Tezliklə",`<h1>Tezliklə</h1>
<p>Yol xəritəsindəki böyük sistemlər. Oyunda Profil > Tezliklə ekranında "Gözləyirəm" deyərək hansını istədiyini bildirə bilərsən; prioriteti oyunçular müəyyən edir.</p>
<div class="cards">
<a href="#yakinda"><b>Françayzinq <span class="tag">Tezliklə</span></b><span>Brendini başqalarına aç. Onlar idarə edir, sən pay alırsan.</span></a>
<a href="#yakinda"><b>Yeni ölkələr <span class="tag">Tezliklə</span></b><span>Hər ölkənin qiyməti və tələbi fərqlidir.</span></a>
<a href="#yakinda"><b>Yeni istehsal xətləri <span class="tag">Tezliklə</span></b><span>Xammaldan rəfə öz zəncirin.</span></a>
<a href="#yakinda"><b>Nəqliyyat parkı və yük <span class="tag">Tezliklə</span></b><span>Öz maşınlarını al, başqalarının yükünü daşı.</span></a>
<a href="#yakinda"><b>Dilerlik <span class="tag">Tezliklə</span></b><span>Bir brendin regional dileri ol.</span></a>
<a href="#yakinda"><b>Tərəfdaşlıq <span class="tag">Tezliklə</span></b><span>Başqa tacirlərlə birlikdə böyük işlər gör.</span></a>
</div>`],
["Tez-tez verilən suallar",`<h1>Tez-tez verilən suallar</h1>
<h2>Oflayn oynamaq olar?</h2><p>Xeyr, internet lazımdır. Amma sən oyunda olmayanda elanların satılmağa davam edir.</p>
<h2>Pul xərcləmədən irəliləyə bilərəm?</h2><p>Bəli. Oyun pulu satılmır; ödəniş yalnız gözləməni qısaldır.</p>
<h2>İrəliləyişim itərmi?</h2><p>Qonaq hesab cihaza bağlıdır (telefon və ya planşet). Hesabını Google ilə bağlasan irəliləyişin hesabında saxlanılır.</p>
<h2>Aldığım VIP və ya almaz görünmür.</h2><p>Ayarlardakı "Alışları bərpa et" düyməsini yoxla. Kömək etməsə <a href="support.html">Dəstək</a> səhifəsindən bizə yaz.</p>
<h2>Hesabımı necə silim?</h2><p>Ayarlar > Hesabımı sil. Ətraflı: <a href="delete-account.html">Hesabı silmək</a>.</p>
<h2>Xəta tapdım və ya təklifim var.</h2><p>Oyundakı dəstək söhbətindən və ya <a href="support.html">Dəstək</a> səhifəsindəki e-poçtdan bizə yaz.</p>`]
]};

W.de={side:"Abschnitte",prev:"Zurück",next:"Weiter",s:[
["Was ist Tradehold?",`<div class="hero"><div><h1>Günstig kaufen, teuer verkaufen, eine Holding aufbauen.</h1><p>Tradehold ist ein Mehrspieler-Handelsspiel auf der Karte der Türkei. Du kaufst Waren aus dem ganzen Land, baust dein Lager und deine Läden auf und verkaufst auf demselben Live-Markt wie echte Spieler.</p><p>Die Preise werden auf dem Server für alle gemeinsam bestimmt, nicht auf deinem Handy. Deine Entscheidungen bewegen den Markt, und der Markt bewegt deinen Gewinn.</p></div><img src="logo.png" alt="Tradehold-Logo"></div>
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
<p>Beim ersten Start erklärt eine kurze Willkommensanleitung das Spiel in fünf Schritten. Dann triffst du zwei Entscheidungen:</p>
<ol><li><b>Wähle deine Kategorie.</b> In deiner Kategorie kaufst du günstiger und produzierst später dort. Die Auswahl zeigt, wie viele Händler in jeder Kategorie sind.</li>
<li><b>Gründe deine Zentrale.</b> Du eröffnest Zentrale und erstes Lager in einer Provinz und einem Bezirk. Dein Standort bestimmt die Transportwege und wo deine Läden verkaufen.</li></ol>
<p>Danach führt dich das Spiel Schritt für Schritt durch den ersten Einkauf und Verkauf: Produkt unter Einkauf wählen, Lieferant und Menge festlegen, die Ware kommt in dein Lager, und unter Verkauf stellst du sie zu deinem Preis ein.</p>
<h2>Konto</h2>
<p>Du kannst sofort als Gast starten. Damit dein Fortschritt nie verloren geht, verknüpfe dein Konto am besten mit Google. Für den Handel mit anderen Spielern auf dem Spielermarkt ist ein verknüpftes Konto nötig.</p>
<div class="tip">Etwas vergessen? Tippe auf das Fragezeichen auf einem Bildschirm, dann wird die Erklärung erneut gezeigt. Die ganze Anleitung findest du unter Einstellungen > Hilfe.</div>`],
["Kategorien",`<h1>Kategorien</h1>
<p>Es gibt 12 Kategorien. Du wählst zu Beginn eine: Dort kaufst du günstiger ein und schaltest Forschungen für deine Branche frei.</p>
<div class="scroll"><table><tr><th>Kategorie</th><th>Kategorie</th></tr>
<tr><td>Textilien</td><td>Elektronik</td></tr><tr><td>Kosmetik</td><td>Möbel</td></tr><tr><td>Spielzeug</td><td>Schuhe und Taschen</td></tr><tr><td>Sport und Outdoor</td><td>Haushalt und Küche</td></tr><tr><td>Schreibwaren und Bücher</td><td>Haustiere</td></tr><tr><td>Mutter und Baby</td><td>Schmuck und Accessoires</td></tr></table></div>
<h2>Wettbewerb</h2>
<p>In einer vollen Kategorie verkaufen viele dieselben Produkte, und die Preise geraten unter Druck. In einer ruhigeren Kategorie ist es leichter. Du kannst auch Produkte außerhalb deiner Kategorie handeln, kaufst sie aber etwas teurer ein.</p>`],
["Einkauf und Transport",`<h1>Einkauf und Transport</h1>
<p>Jedes Produkt wird im ganzen Land hergestellt. Bei welchem Lieferanten du kaufst, entscheidest du; nichts ist vorausgewählt.</p>
<div class="scroll"><table><tr><th></th><th>Nah kaufen</th><th>Fern kaufen</th></tr>
<tr><td>Stückpreis</td><td>Höher</td><td>Niedriger</td></tr><tr><td>Transportkosten</td><td>Niedriger</td><td>Höher</td></tr><tr><td>Lieferzeit</td><td>Kurz</td><td>Lang</td></tr></table></div>
<p>Die Entfernung wird in echten Kilometern ab deinem eigenen Lager berechnet. Niemand kann zugleich nah und günstig kaufen; die Abwägung liegt bei dir.</p>
<h2>Fahrzeuge</h2>
<p>Für jede Bestellung wählst du das Fahrzeug. Größere Fahrzeuge transportieren mehr auf einmal, müssen aber gut beladen fahren.</p>
<div class="scroll"><table><tr><th>Fahrzeug</th><th>Kapazität</th><th>Freischaltung</th></tr>
<tr><td>Kleintransporter</td><td>400 Stück</td><td>Von Anfang an</td></tr><tr><td>Pick-up</td><td>1.500 Stück</td><td>Stufe 5 + Forschung</td></tr><tr><td>Lkw</td><td>4.000 Stück</td><td>Stufe 10 + Forschung</td></tr><tr><td>Sattelzug</td><td>9.000 Stück</td><td>Stufe 16 + Forschung</td></tr></table></div>
<div class="tip">Mit einem kurzen Video halbierst du die Restzeit einer Lieferung unterwegs. Mit VIP genügt ein Tippen.</div>`],
["Lager und Läden",`<h1>Lager und Läden</h1>
<h2>Lager</h2>
<p>Dein Lager liegt auf Provinzebene. Alles, was du kaufst, kommt zuerst dort an. Der Platz ist begrenzt: Ist es voll, kannst du erst wieder kaufen, wenn du verkaufst. Das Spiel warnt dich vorher.</p>
<h2>Läden</h2>
<p>Ab Stufe 4 kannst du Läden in Bezirken eröffnen. Ein Laden wird einmal gekauft, Miete gibt es nicht. Ladenverkäufe kosten keine Provision, aber ein Laden zahlt stündlich Rechnungen; ein leerer Laden macht Verlust. Halte die Regale voll.</p>
<ul><li>Mit Autozahlung werden Rechnungen aus dem Tresor bezahlt. Schaltest du sie aus, wachsen Schulden; übersteigen sie die Kosten von zwei Tagen, stoppt der Verkauf des Ladens.</li>
<li>Der Ladenverkauf hängt von der Einwohnerzahl des Bezirks ab: Größere Bezirke verkaufen mehr. Läden im selben Bezirk teilen sich die Nachfrage.</li>
<li>Waren gehen vom Lager in die Läden. Ein Laden in einem fernen Bezirk bedeutet höhere Transportkosten und längere Wege.</li></ul>`],
["Verkaufen",`<h1>Verkaufen</h1>
<p>Im Verkaufsbildschirm ist jede Karte ein Verkaufsort: E-Commerce oder einer deiner Läden. Erlös und voraussichtliche Dauer werden vorher angezeigt.</p>
<h2>E-Commerce</h2>
<p>Online-Kunden werden vom Spiel gesteuert, deine Provinz spielt keine Rolle. Von jedem Verkauf wird eine Provision abgezogen.</p>
<h2>Preis und Tempo</h2>
<ul><li>Nahe am Marktpreis: gleichmäßiger Verkauf.</li><li>Höherer Preis: mehr Gewinn, langsamerer Verkauf.</li><li>Niedrigerer Preis: schneller Verkauf, aber möglicher Verlust.</li></ul>
<p>Kunden kaufen nach und nach, das Geld landet automatisch in deinem Tresor. Dein Angebotspreis bleibt fest, der Markt bewegt sich: Steigt der Markt, wirkt dein Angebot günstig und verkauft schneller; fällt er, wird es langsamer. Mit „An Markt anpassen“ setzt du den Preis auf den heutigen Markt.</p>
<h2>Die Hälfte sofort verkaufen</h2>
<p>Schau bei einem Angebot ein kurzes Video, dann wird die Hälfte sofort verkauft und der Rest in der halben Zeit. Die sofortige Hälfte geht zu deinem Preis weg, höchstens jedoch 10 % über dem Markt.</p>
<div class="tip">Ein Angebot, bei dem du diese Funktion genutzt hast, ist gesperrt und kann nicht entfernt werden. Seinen Preis kannst du nur so weit ändern, wie sich der Markt seitdem bewegt hat, und nur in dieselbe Richtung.</div>`],
["Live-Markt und Nachrichten",`<h1>Live-Markt und Nachrichten</h1>
<p>Bei Tradehold werden die Preise auf dem Server bestimmt und gelten für alle Spieler.</p>
<ul><li>Verkaufen Spieler viel von einem Produkt, fällt der Preis; kaufen sie viel, steigt er.</li><li>Jedes Produkt geht seinen eigenen Weg: T-Shirts können fallen, während Regenschirme steigen.</li><li>Die Preise schwanken auch leicht, damit der Markt lebendig bleibt, wenn wenige online sind.</li></ul>
<h2>Tägliche Nachrichten</h2>
<p>Jeden Tag passiert etwas Neues, etwa eine Knappheit in einer Provinz oder ein Nachfrageboom bei einem Produkt. Unter Nachrichten siehst du die heutigen Ereignisse und den Marktbericht. Wer zuerst liest, nutzt die Chance zuerst.</p>
<p>Der Einnahmen-Ausgaben-Bericht zeigt, wo dein Unternehmen verdient und ausgibt.</p>`],
["Spielermarkt",`<h1>Spielermarkt</h1>
<p>Der Spielermarkt öffnet auf Stufe 5. Kaufe Waren aus den Angeboten anderer Händler und verkaufe ihnen deine eigenen. Für den Handel dort brauchst du die Spielermarkt-Lizenz des jeweiligen Landes.</p>
<ul><li>Gekaufte Waren kommen in dein Lager. Verkaufe sie online oder schicke sie in deine Läden.</li><li>Dein eigenes Angebot kannst du nicht kaufen.</li><li>Angebotspreise müssen zwischen einer Unter- und einer Obergrenze liegen.</li><li>Für den Handel zwischen Spielern muss dein Konto mit Google (später Apple) verknüpft sein.</li></ul>
<div class="tip">Für faires Spiel werden verdächtige Geschäfte von einem Menschen geprüft. Details in den Nutzungsbedingungen.</div>`],
["Level und Erfahrung",`<h1>Level und Erfahrung</h1>
<p>Durch Handel sammelst du Erfahrungspunkte (XP) und steigst im Level auf. Es gibt 60 Level, und der Fortschritt ist bewusst langsam: Ein Imperium entsteht in Wochen und Monaten, nicht in wenigen Tagen.</p>
<h2>Woher kommen die XP?</h2>
<!--v:xp-->
<p>XP aus Verkäufen hängen vom Umsatz ab, nicht von der Stückzahl. So kommst du mit günstiger wie mit teurer Ware gleich fair voran.</p>
<h2>Was schaltet welches Level frei?</h2>
<!--v:levels-->
<div class="tip">Gesperrte Systeme zeigen nur ihren Namen und ein Schloss. Was drin ist, entdeckst du, wenn du das Level erreichst.</div>`],
["Technologiebaum",`<h1>Technologiebaum</h1>
<p>Ab Level 5 öffnet sich der Technologiebaum. Forschung macht deine Firma dauerhaft stärker: günstigerer Einkauf, schnellere Lieferungen, mehr Läden, niedrigere Provision und mehr.</p>
<!--v:rules-->
<h2>Zweige</h2>
<!--v:branches-->
<h2>Beispielpfad: Fahrzeuglizenzen</h2>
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
<p>Jedes Unternehmen startet in der Türkei, mit der vollständigen Karte der 81 Provinzen und ihrer Bezirke. Im Heimatland sind E-Commerce und Lager bereit.</p>
<p>Mit steigender Stufe kannst du in Auslandsmärkte expandieren. Dort sind die Preise höher, aber Zoll und Provision fallen an.</p>
<div class="scroll"><table><tr><th>Land</th><th>Ab Stufe</th></tr><tr><td>Aserbaidschan</td><td>8</td></tr><tr><td>Deutschland</td><td>10</td></tr><tr><td>Vereinigtes Königreich</td><td>15</td></tr></table></div>
<h2>Vier Schritte</h2>
<p>Jedes Land öffnet sich der Reihe nach: Markteintritt, E-Commerce-Lizenz, Lagergenehmigung, Ladengenehmigung. Jeder Schritt kostet Geld und Wartezeit; danach kommt die Genehmigung automatisch.</p>
<div class="tip">Neue Länder kommen mit Updates hinzu.</div>`],
["VIP, Videos und Edelsteine",`<h1>VIP, Videos und Edelsteine</h1>
<p>Tradehold verkauft niemals Spielgeld. Erfolg hängt immer von deinen Entscheidungen ab; Geld verkürzt nur Wartezeiten.</p>
<h2>Videos (freiwillig)</h2>
<ul><li>Halbieren die Restzeit einer Lieferung unterwegs.</li><li>Verkaufen die Hälfte eines Angebots sofort.</li></ul>
<h2>VIP <span class="tag">Abo</span></h2>
<ul><li>Keine Werbung; Beschleunigungen mit einem Tippen, ohne Video.</li><li>Automatische Marktverfolgung: Dein Angebotspreis folgt dem Markt von selbst.</li></ul>
<p>Wer seine Angebote selbst verfolgt, verdient ohne VIP genauso viel.</p>
<h2>Edelsteine</h2>
<p>Mit Edelsteinen kannst du eine Lieferung sofort ankommen lassen, ein Angebot sofort verkaufen oder VIP freischalten. Spielgeld gibt es dafür nie. Sobald Edelsteinpakete verfügbar sind, werden die Preise in der App angezeigt.</p>
<p>Regeln für Abos und Käufe stehen in den <a href="terms.html#abonelik">Nutzungsbedingungen</a>.</p>`],
["Demnächst",`<h1>Demnächst</h1>
<p>Große Systeme auf der Roadmap. Tippe im Spiel unter Profil > Demnächst auf „Will ich“; die Spieler bestimmen die Reihenfolge.</p>
<div class="cards">
<a href="#yakinda"><b>Franchise <span class="tag">Demnächst</span></b><span>Öffne deine Marke für andere. Sie betreiben, du bekommst einen Anteil.</span></a>
<a href="#yakinda"><b>Neue Länder <span class="tag">Demnächst</span></b><span>Jedes mit eigenen Preisen und eigener Nachfrage.</span></a>
<a href="#yakinda"><b>Neue Produktionslinien <span class="tag">Demnächst</span></b><span>Deine Kette vom Rohstoff bis ins Regal.</span></a>
<a href="#yakinda"><b>Fuhrpark und Fracht <span class="tag">Demnächst</span></b><span>Eigene Fahrzeuge und Fracht für andere Händler.</span></a>
<a href="#yakinda"><b>Händlerschaft <span class="tag">Demnächst</span></b><span>Werde Regionalhändler einer Marke.</span></a>
<a href="#yakinda"><b>Partnerschaft <span class="tag">Demnächst</span></b><span>Gemeinsam mit anderen Händlern größer werden.</span></a>
</div>`],
["Häufige Fragen",`<h1>Häufige Fragen</h1>
<h2>Kann ich offline spielen?</h2><p>Nein, das Spiel braucht Internet. Deine Angebote verkaufen sich aber weiter, während du weg bist.</p>
<h2>Komme ich ohne Bezahlen voran?</h2><p>Ja. Spielgeld wird nie verkauft; Bezahlen verkürzt nur Wartezeiten.</p>
<h2>Geht mein Fortschritt verloren?</h2><p>Ein Gastkonto ist an das Gerät gebunden (Handy oder Tablet). Verknüpfe es mit Google, dann bleibt dein Fortschritt in deinem Konto.</p>
<h2>Mein VIP oder meine Edelsteine fehlen.</h2><p>Nutze „Käufe wiederherstellen“ in den Einstellungen. Hilft das nicht, schreib uns über die <a href="support.html">Support</a>-Seite.</p>
<h2>Wie lösche ich mein Konto?</h2><p>Einstellungen > Konto löschen. Details: <a href="delete-account.html">Konto löschen</a>.</p>
<h2>Ich habe einen Fehler gefunden oder eine Idee.</h2><p>Nutze den Support-Chat im Spiel oder die E-Mail auf der <a href="support.html">Support</a>-Seite.</p>`]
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
