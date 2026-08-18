let container=document.querySelector(".products");
let request =new XMLHttpRequest();
request.onload=function(){
    if(request.readyState==4 && request.status==200){
        let response=JSON.parse(request.responseText);
    let products =response.products;
   //Console.log(products);
   products.map(function(element){
    container.innerHTML+=
    `<div class="product-card">
    <img src=${element.thumbnail}
    <h3>${element.title}</h3>
    <p class ="price">price :<span>${element.price}</span>$</p>
    </div>
    `
   })
}
}
request.open("Get","https://dummyjson.com/products",true);
request.send();

function showCategory(url){
    container.innerHTML=""

request.open("Get",url,true);
request.send();
}
let categoriesLink ="https://dummyjson.com/products/categories"
function getCategories(link){
    let categoryRq= new XMLHttpRequest();
   categoryRq.onload=function(){
        if(categoryRq.status==200 && categoryRq.readyState==4){
let categories=JSON.parse(categoryRq.responseText);
console.log(categories);
        
        let categoriesContainer=document.querySelector(".categories")
        categories.map(function(c){
        categoriesContainer.innerHTML+=`
        <span class="category" onclick="showCategory('${c.url}')">${c.name} </span>
        `;
        })
    }
        }
categoryRq.open("GEt",link,true)
categoryRq.send();
}
getCategories(categoriesLink);

function search(word){
    request.open("Get",`https://dummyjson.com/products/search?q=${word}`,true);
    request.send();
    }
    let searchInput=document.querySelector(".search")
    searchInput.addEventListener("keyup",()=>{
        container.innerHTML='';
        search(searchInput.value);
    })


    