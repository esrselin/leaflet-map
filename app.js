var map = L.map('map').setView([41.01, 28.97], 11);
//setView çağrısı map nesnesini geri döndürür.
/*bu da method chaining'e izin veirr.
method chaning de birden fazla metodu arka arkaya 
tek satırda çağırabilmesi demek. bunun olabilmesi icin çağrılan metodun
tekrar aynı nesneyi geri döndürmesi gerekir.

mesela burada harita oluşturuluyor ve başlangıç konumu ayarlanıyor
bu aslında 2 ayrı adım. bu şekilde de yazılabilirdi.

var map = L.map('map');
map.setView([51.505, -0.09], 13);



*/
//L.map("map") ile haritayı bağlıyoruz.
//.setView([lat, lng], zoom) ile koordinat girip İstanbul'dan başlatıyoruz.


L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

/*
https://tile.openstreetmap.org/{z}/{x}/{y}.png
burada z -> zoom seviyesi
0 -> dünya
13 -> şehir
18 -> sokak

x -> yatay kare indexi
y -> dikey kare indexi

“Ben {z}/{x}/{y} yazıyorum,
Leaflet gerçek sayıları koyup
OpenStreetMap’e istek atıyor.”

attribution: '&copy; OpenStreetMap' haritanın sağ alt köşesinde copyright veriyor.
*/
var marker = L.marker([41.1066, 28.9869]).addTo(map);