// * UI(User interface) yani arayüz elemanlarının tutulduğu obje

import { onQuantityChange, removeFromCart } from "./cart.js";

const elements = {
  menuIcon: document.querySelector("#menu-icon"),
  menu: document.querySelector(".navbar"),
  productList: document.querySelector("#product-list"),
  cartContainer: document.querySelector("#cart-items"),
  cartTotal : document.querySelector("#cart-total"),

};

// * Ürün kartlarını render eden fonksiyon

const renderProducts = (products,addToCartFunction) => {

  // * product dizisini dön ve bir html dizisi oluştur.


  // * Dinamik hale yukarıda diziyi map ile product diye döndürdüğümüzden product. db.jsondaki ismi neyse . koyarak ve product'ın arkasına ekleyerek yazarız. product'ın içerisindeki image gibisinden.

  const productsHtml = products
    .map(
      (product) => ` <div class="product">

       <img
            src="${product.image}"
            alt="product-image"
            class="product-image"
          />

        

          <div class="product-info">

            <h2 class="product-title">${product.title}</h2>
            <p class="product-price">$${product.price}</p>
            <a class="add-to-cart" data-id=${product.id}>Add to cart</a>
        </div>
       </div>`
      
      ).join("  ");

      //* Yukarıda, add-to-cart butonların tıklandığında butonları birbirinden ayırt etmek için bunlara data-id ile birer uniq id atadık.Bu sayede bu butonların birbirinde farklı olmasını sağladık.


      // * Oluşturulan html'i arayüze aktar

      // * Yukarıda elements diye bir dizi oluşturduk ve html elemanlarını oraya çekip key value adlandırdık. aşağıdaki elements.productsList gösterimi yukarıda oluşturduğumuzdan bahsettiğimiz elements dizisi içerisindeki productList elemanı demenin gösterimidir elements.productsList. Biz innerHtml komutu ile bu çektiklerimizi  productsHtml'e aktarıyoruz ve map ile döndürüp yeni bir dizi olup dinamik bir şekilde ekrana veriyoruz. Aslında dinamik hal tabiri yanlış dinamik hale ${} ifadesi içerisine db.jsondan çektiğimiz verileri aktardığımızda geçmiş olacağız. Bunu yapmadan hala statik.

      elements.productList.innerHTML = productsHtml;

      // * Yukarıdaki elements içerisinde add-to-cart yapısına productHtml içerisnde olduğundan erişemez ve aşağıdaki gibi dışardan erişiriz. Dizi olduğundan queryselectorall kullandık. Bunlara tıklandığında olan olayı gerçekleştirmek için ilk önce aşağıda eriştik. Buttona tıklanma olayındaki durumlar renderProducts'un içerisinde yapılmıştır, çünkü add-to-cart yani button buradadır. Tıklandığında cart.js'de çalışacak addToCart function'unu da buraya koyduk bu yüzden.

      // * Class'ı add-to-cart olan elemanlara eriş

      const addToCartButtons = document.querySelectorAll(".add-to-cart")


      // * querySelectorAll metodu erişilen elemanları bir dizi şeklinde döndürdüğünden bu elemana direkt addEventListener ekleyemeyiz. Bunun için dizi içerisindeki elemanlara teker teker erişmemiz gerek


      for(let i= 0; i<addToCartButtons.length;i++){

        // * Dizisinin içerisindeki butonlara teker teker eriş

        const addToCartButton = addToCartButtons[i];

        // * Erişilen elemana bir click olayı ekle

        addToCartButton.addEventListener("click",addToCartFunction);

        
      }

  

    };
  
  // * Sepetteki ürünleri renderlayan fonksiyon

  const renderCartItems = (cart)=>{

    elements.cartContainer.innerHTML= cart.map((item)=>` <div class="cart-item">
              <img
                src="${item.image}"
                alt=""
              />

              <div class="cart-item-info">
                <h2 class="cart-title">${item.title}</h2>

                <input type="number" min="1" 

                value="${item.quantity}"
                
                class="cart-item-quantity" 
                
                data-id="${item.id}"
                />
              </div>
              
              

              <h2 class="cart-item-price">$${item.price}</h2>

              <button class="remove-from-cart" data-id="${item.id}">Remove</button>
            </div>`).join("");

            // * Yukarıda Remove buttonu içerisine data-id=${item.id} yazmamızın nedeni, normalde remove a tılandığında console bölümünde hep aynı çıktıyı alırız ve bu elemanların uniq değeri idleridir. hangi elemanı kaldırmak istiyorsak onun id'sine ulaşmalıyız. Hangi elemanı remove yapıyorsak console da onun idsini görmeliyiz. bu data-id bunun için eklenmiştir. Artık remove'a tıkladığımız noktada hangi eleman için tıkladıysak o elemanın idsini görürüz. Bu durum ilerleyen aşamada miktarda değişiklik yaptığımızda ve çıktı olarak e.target ile addeventlistener("change") ile değişen elemanı takip ettiğimizde de karşımıza çıkar çıktılar miktarlar dışında aynıdır, bundan dolayı daha yukarıda item.quantity nin altında da data-id:${item.id} olayını kullandık.


// * Remove butonları bu render fonksiyonu içerisinde gelen yapılardır, ve sayfa yenilendiğinde gelir ve eklendiğinde değişimler olur ,fuction scope içindedir bu yüzden bu function scope içerisinde erişmeliyiz, yoksa remove elemanlarına ulaşamayız.

            // * Remove butonlarına eriş

       const removeButtons =document.querySelectorAll(".remove-from-cart");

       

      //  * Yukarıda remove elemanları birden fazla olduğu için queryselectorle değil de queryselectorAll ile çağırdık. Dizi halinde gelen bu elemana olay izleyicisi ekleyemeyiz. Bundan dolayı for döngüsü ile elemanları görürüz. Herbirine index atar ve o şekilde olay izleyicisi ekleriz.

      //  * Remove buttonlarına olay izleyicisi ekle

      for(let i =0; i < removeButtons.length; i++){

        // * Remove buttonlara eriş

        const removeButton = removeButtons[i];

        // * Remove buttonlara olay izleyicisi ekle.

        // * Click yapıldıktan sonra cart.js'de olan sepetten ürün kaldırma fonksiyonu removeFromCart çağırılır. removeButton.addEventListener("click", removeFromCart); Bu çağırılma gösterim şeklidir , yani tıklanınca cart.js deki removeFromCart fonksiyonunun çalıştırılması anlamına gelir.

        removeButton.addEventListener("click", removeFromCart);


      }

      // * Quantity inputlarına eriş

      const quantityInputs = document.querySelectorAll(".cart-item-quantity");

      // * Quantity inputlarına eriş ve her birine bir olay izleyici ekle

      for (let k = 0; k < quantityInputs.length; k++) {
        const quantityInput = quantityInputs[k];
    
        quantityInput.addEventListener("change", onQuantityChange);
      }
      
  };


  
  
  
  //  * Dinamik bir yapı oluşturmak için html'deki cartı kopyalayıp, buradaki backtick içerisine yapıstırdık ve html'de oluşturulan o bölümün içerisindeki yorum satırlarını total bir yorum satırına almak için silerek, sonunda yorum satırına aldık. Fakat bu yapıştırdığımız örnek kart içerisinde de yorum satırları var. O bölümü silersek inspect bölümünden karmaşık bir çıktı alırız, sadece virgüller ayraçtır. bundan dolayı yukarıdaki cart dizisinin her bir elemanını virgül haricinde belirgin bir şekilde ayırmak için .join("") metodunu kullanırız. join("") içerindeki bölüme ne yazarsak, virgül yerine o konulur ve o şekilde elemanlar ayrılır. Biz bu çalışmada .join(" "); yaptığımızdan elemanlar arasına boşluk konur. 
  
  // *.join(`\n`) demek satır aşağı in demektir.


export { elements, renderProducts ,renderCartItems };
