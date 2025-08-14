import { displayCartTotal, getFromLocalStorage, saveToLocalStorage, updateCartIcon } from "./helper.js";
import { renderCartItems } from "./ui.js";

// * Cart.js içerisinde getfromlocalstorage'ı çağırmamızın nedeni biz eğer bunu yapmaz ve saveToLocalStorage(product); ile yetinirsek, localstorage'da sadece son tıklanan görünür biz helper.js deki return strData ? JSON.parse(strData) : []; ile tıklanan eleman varsa onu döndür, yoksa boş dizi döndür dedik, ve aşağıda let cart = getFromLocalStorage(); ile boş dizi döndürüp, sonra girdiğimiz komutlarla hangi elemana tıklanıyorsa bu diziye ekleyeceğiz ve bundan sonra geçmişte tıklanan elemanlar kaybolmayacak,onları da görebileceğiz. Buradaki amaç tıklanan elemanları korumak, çünkü alışveriş sepeti oluşturmaya çalışıyoruz. En aşağıdaki const product = products.find((product)=>product.id===productId) ilgili yani tıklanan elemanı bulur ve biz ondan sonra ilgili elemanın cart içerisine cart.push(product); ile pushlanmasını sağlarız. bu push işlemini en aşağıda yaptırmamızın nedeni ilgili eleman yani tıklanan eleman orada, const product = products.find((product)=>product.id===productId) ile bulunur.


let cart = getFromLocalStorage();


// * Sepete ürün ekleyen fonksiyon

const addToCart = (e,products)=>{

   

    //* add-to-cart butonların tıklandığında butonları birbirinden ayırt etmek için bunlara data-id ile birer uniq id atadık.Bu sayede bu butonların birbirinde farklı olmasını sağladık.

// * Tıklanılan elemanın  id'sine eriş

// * Tıklanılan elemanın id'sine dateset ile erişiriz. .dataset dediğimizde önümüze strşng bir ifade çıkar eğer biz direk id'ye erişmek istersek sona bir de .id ekleriz. Yani console.log(e.target.dataset.id); yaparak. Bunu yaptığımızda yine string bir karşılık alırız ve eğer başa "+" eklersek console.log(+e.target.dataset.id); da olduğu gibi bu ifade number'a döner.

    const productId= +e.target.dataset.id;

    // * Id'si bilinen ürünü product dizisi içerisinden bul

   const product = products.find((product)=>product.id===productId)

   console.log(product);

  

    // * Eğer ürün varsa

    if (product) {

        // * Bu ürün sepete önceden eklendi mi diye konstrol et

        const existingItem = cart.find((item)=>item.id===productId);

        if(existingItem){

            // * Eğer ürün sepette varsa bunun miktarını bir arttır

            existingItem.quantity++;
        } else{

            //  * Sepete eklenecek ürün için bir ürün objesi oluştur.

   const cartItem= {

    id:product.id,
    title:product.title,
    price:product.price,
    image:product.image,
    quantity:1,


   };

    // * Sepet dizisine oluşuturulan elemanı ekle

    // * Yukarıda sepet dizisinden kasıt cart dizisidir.

   cart.push(cartItem);

    //   * Sepetteki ürün miktarını renderla

   updateCartIcon(cart);



        }

       
        
    } 

   

   // * Aşağıda cart.push ile yukarıda const product = products.find((product)=>product.id===productId) ile bulunan ilgili eleman yani tıklanan eleman cart dizisine pushlanır. Bu şekilde önceden tıklanan elemanların localStorage'da kaybolması engellenir.

    // * Yukarıda cartItem adlı bir dizi oluşturduk. Bunun nedeni localStorage'a aynı elemanları eklediğimizde aynı elemanı ayrıca eklemesi ve bizim sepette aynı eleman eklendiğinde ondan sepette kaç tane eklendiğini görmemiz, gerektiğinde silmek istememiz. Bizim elemanlara dair oluşturduğumuz kartta id var, resim var, fiyat var ama quantity değeri yok ondan bu işlemleri yapmamıza yarayacak quantity değerinin de ekli olduğu bir cart dizisi oluşturduk yukarıda bunun ismi cartItem ve yine yukarıda block scope içerisinde, artık cart dizisi içerisine product değilde producttan sonra oluşturduğumuz ve istediğimiz özelliklere sahip cartItem pushlanır.

   

//    * Artık product verileri yani tıklanan eleman cart dizisine pushlandığından aşağıdaki saveToLocalStorage(); fonksiyonuna product yerine cart verilir ve öyle çalıştırılır. saveToLocalStorage(cart); şeklinde. İlgili eleman olan cart'tır ve locale o setlenir.

// * Sepet dizisini localstorage'a kayıt et

// * Yukarıda sepet dizisi diye bahsedilen cart dizisidir.

   saveToLocalStorage(cart);

   // * Add to cart butonunun içeriğini güncelle

//  * Aşağıdaki komut Add to Cart'a tıklandığında "Added" yazmasını sağlar.

   e.target.innerText ="Added";

  // * 3s sonra Add to cart butonunun eski haline dönmesini sağla

    // *  Yukarıda add to cart butonuna tıklandığında added yazmasını sağlamıştık, aşağıda ise 2s sonra eski haline yani add to cart haline dönmesini sağlayacağız. Mili saniye olarak istediğinden 2s yerine 2000 yazdık. setTimeout içerisine bir call back function ile istediğimizi ve call back dışına kaç mili sn sonra devreye giresi gerektiğini yazdık. 

    setTimeout(()=>{

        e.target.innerText= "Add to cart";
    },2000);

    // * Main.js'de atadığımız e (event) parametresini kullandık ve yanına bir de hangi elemanın tıklandığını görmek için .target komutunu ekledik. 


};

// * Sepetten ürün kaldıran fonksiyon

const removeFromCart = (e)=>{

// * Tıklan buttonun id'sine eriş

// * Tıklanılan elemanın özelliklerine erişmek için dataset'i kullanırız fakat bu bize birçok veriyi verir. Biz id'yi istediğimizden dataset'in sonuna .id'yi ekleriz.

 const productId =parseInt(e.target.dataset.id);

//* Tıklanılan elemanı sepet dizisinden kaldır

// * find metodu bir eleman döndürür, filter ise bir dizi döndürür, biz bu yüzden filter kullanacağız çünkü bir elemanı remove ettiğimizde onun id'sine eşit olmayanların sepette kalmasını isteriz. Bu elemanları ilgili diziden filter ile çekebiliriz. Find tek eleman çeker. Bizim sepet dizimizin ismi cart, cart.filter yapacağız.


cart = cart.filter((item) => item.id !== productId);

// * Localstorage'ı güncelle

saveToLocalStorage(cart);

// * Arayüzü renderla

renderCartItems(cart);



//   * Sepetteki ürün miktarını renderla

updateCartIcon(cart);


// * Sepetteki toplam ürün fiyatını renderla

displayCartTotal(cart);

 
};

// * Sepetteki ürünlerin miktarını güncelleyen fonksiyon

const onQuantityChange = (e)=>{
     // * Sepette miktarını değiştirdiğimiz elemanın yeni oluşan miktarına aşağıdaki gibi ulaşırız. Bu değeri kaybetmeden localstorage da tutmamız gerekir.

        // * Yeni miktara eriş
    
        const newQuantity= +e.target.value;
    
        // * Güncellenecek elemanın id'sine eriş
     
         const productId= +e.target.dataset.id;
     
         // * İd değerine erişmek için dataset.id kullanılır.

   

    // * Yeni miktar 0'dan büyükse güncellenecek elemanın miktarını güncelle

    if (newQuantity>0) { 
        
        // * Güncellenecek elemanı dizi içerisinden bul
    
        const updateItem =cart.find((item)=> item.id===productId);
    
        // *  Güncellenecek elemanın miktarını güncelle
    
        updateItem.quantity= newQuantity;
    
        // * Localstorage'ı güncelle
    
        saveToLocalStorage(cart);

        //   * Sepetteki ürün miktarını renderla

        updateCartIcon(cart);

        // * Yukarıdaki sepetteki ürün miktarını renderla fonksiyonunu sürekli başka yerlerde kullanmamızın nedeni, sepetteki ürünü değiştirecek her hamleden sonra bunu yapmazsak ancak sayfa yenilendiğinde sepetteki ürün miktarını gösteren alanda değişikliği görebilecek olmamızdandır. Bunu her hamlemizden sonra direkt yapmasını istememizden dolayı her hamlenin sonuna sepetteki ürün miktarını renderla fonksiyonunu çalıştırma işleini ekleriz.


        // * Sepetteki toplam ürün fiyatını renderla

        displayCartTotal(cart);
    
    }

  
};

export { addToCart,removeFromCart,onQuantityChange};