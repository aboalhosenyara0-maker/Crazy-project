const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50,
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0,
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30,
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15,
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0,
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0,
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15,
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10,
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0,
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40,
  },
];

const cart=document.querySelector("#cart")
const cartIcon=document.querySelector("#cartIcon")
const overlay=document.querySelector("#overlay")
const allProducts = document.getElementById('all-products')
const serchInput = document.getElementById('search')

cartIcon.addEventListener("click" ,()=>{

  if (cart.style.display="none") {
    cart.style.display="inline"
    overlay.style.display="block"
  }
    overlay.addEventListener("click",()=>{
      cart.style.display="none"
      overlay.style.display="none"
})
})


function disproduct(price, discount) {
    const p1= price - (price * discount / 100)
}
function readProducts(dis) {
    allProducts.innerHTML = dis.map(product =>
        `
        <!-- ==== Box ==== -->
        <div class="box">
          ${product.discount > 0 ? `<span class="discount">${product.discount}% off</span>` : ""}
          <div class="img-box">
            <img class="images" src="${product.image}" />
          </div>
          <div class="bottom">
            <p>${product.title}</p>
            <div>
            <span>$${disproduct(product.price, product.discount)}</span>
            ${product.discount > 0 ? `<del>$${product.price}</del>` : ""}
            </div>
            
            <button>Add to cart</button>
          </div>
        </div>
    `
    ).join("")
}
readProducts(products)

function searchProducts(input) {
    
    const Filteerproducts = products.filter(product =>
        product.title.toLowerCase().includes(input.toLowerCase())
    )
    readProducts(Filteerproducts)
}
serchInput.addEventListener("input", (event) => {
    searchProducts(event.target.value)
})

