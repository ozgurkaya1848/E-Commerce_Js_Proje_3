const fetchProducts = async()=>{

    try {

        // * Apı'a istek at

        const res = await fetch("../db.json");

        // * Gelen veriyi Js nesnesine çevir

        const data= await res.json();

        // * Veriyi fonksiyon çağırıldığında return et
    
    return data;
    
        
    } catch (error) {

        // * Hata varsa hatayı uyarı ver

        alert(`Error: ${error}`);

        // * Hata varsa boş bir dizi return et, döndür.

        return [];
        
    }

   

};


export default fetchProducts;