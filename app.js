
let list= document.getElementById("list")

async function fetchApi(){
  try{
    let res = await fetch("https://dummyjson.com/products")
    let data = await res.json()
data.products.forEach((product) =>{
console.log(data)

 list.innerHTML += `<div class="max-w-sm p-6 border-0 rounded-xl shadow-xl bg-[#f7eed2] ">
    <a href="#">
        <img class="rounded-base" src="${product.thumbnail}">
    </a>
    <a href="#">
        <h5 class="mt-2 mb-2 text-3xl font-semibold tracking-tight text-heading italic">${product.title}</h5>
    </a>
    <p class="mb-4 text-body italic text-sm">${product.description}</p>
    <p class= "font-bold italic"> RS:${product.price} </p>
    <a href="#" class="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none mt-2">
        view detail
        <svg class="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
    </a>
</div>`
});

}
  catch(error){
    console.log(error)

  }
  finally{
console.log("your data is finally attemped")
  }
}
fetchApi()