import fetchProducts from "./api.js";
import { addToCart } from "./cart.js";
import { displayCartTotal,getFromLocalStorage, updateCartIcon } from "./helper.js";
import { elements, renderCartItems, renderProducts } from "./ui.js";



elements.menuIcon.addEventListener("click",()=>{

    elements.menu.classList.toggle("open-menu");
});



document.addEventListener("DOMContentLoaded", ()=>{

    // * Bu projede  kullanıcı ana sayfada ise api'dan verileri almalı ve arayüzü renderlamalıyız ama eğer sepet sayfasında isek sepetteki ürünleri renderlamalıyız.Bu sebeple hangi sayfada olduğumuza karar vermeliyiz.

    // *Hangi sayfada olduğumuza window.location komutu ile ulaşırız. window.location'ın sonuna pathname koyarsak, bu da incele kısmında location içerinde konumu veren seçenektir. Pathname'i eklediğimizde direk ispect kısmında hangi sayfada olduğumuzu görürüz. yanına eklenen includes() ise bize şöyle bir durum sağlar,includes() parantezi içerisine bir konum yazarız ve o sayfadaysak, ve ayrıca aşağıdaki gibi console'a yazdırıyorsak true yazar, farklı bir sayfadaysak, misal includes içerisinde index.html yazıyor fakat biz cart sayfasındayız o zaman false yazar.

     // * Localstorage'dan sepetteki ürünleri al

     const cart =getFromLocalStorage();

   

    // * Hangi Sayfadayız?

    if (window.location.pathname.includes("/cart.html")) {

        // * Sepet Sayfası işlemleri

       

        renderCartItems(cart);

        
   // * Sepetteki toplam ürün fiyatını renderla

    displayCartTotal(cart);

        
        
    } else {

        // * Ana Sayfa İşlemleri

        // * Eğer ana sayfada isek api'ya istek atıp verileri çekeriz.

        fetchProducts().then((products)=>{

           renderProducts(products,(e)=>{

            addToCart(e,products);

            // * Yukarıda fonksiyonun içerisine Event(e) eklememizin nedeni tıklanma olayı sonrası sepete eklenme özelliğini ayarlamak içindir. Bunu cart.js de de ekledik.
           });

        // * Aslında biz burayı promise hatası verdiğinden dolayı asycn await yapısıyla yazmıştık const x = await fetchProducts(); sonrasında da console.log(x); gibisinden ama bu seferlik yukarıda olduğu gibi promise yapısını kullandık.console'u örnek olsun ekranda görelim diye yazdık, ve sonra kaldırdık, parantez içerisinde res yazıyordu onu da data'ya sonra da products'a çevirdik aldığımız datayı products değişkeniyle render fonksiyonuna atadık ve render fonksiyonunun kullanıldığı js de kullandık.

        // *Sonrasında da yani cevap aldıktan sonra ui.js'deki render fonksiyonunun çalışmasını yukarıda promise yapısının içerisinde istedik.


        })

        .catch((err)=>{

            console.log(`Error: ${err}`);


        });
        
    }

// * Sepet iconu yanıdaki miktarı render et
    updateCartIcon(cart);
});