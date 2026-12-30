const productList = document.getElementById("product-list");
// Only load products on the page containing product-list
if (productList) {
    getProducts();
}
// to display the products
async function getProducts() {
    productList.innerHTML="";
    const response = await fetch("/products");

    const products = await response.json();

    products.forEach(product => {

        const productCard = document.createElement("div");
        console.log(product);
        productCard.innerHTML = `
            <h3>${product.ProductName}</h3>
            <p>Product ID: ${product.ProductId}</p>
            <p>Price: ₹${product.ProductPrice}</p>
        `;

        productList.appendChild(productCard);
    });
}

//to add a new product
const addform=document.getElementById("add-form");
if(addform){
    addform.addEventListener("submit",async function(event){
        event.preventDefault();
        const name=document.getElementById("addName");
        const price=document.getElementById("addPrice");
        const product={
            ProductName:name.value,
            ProductPrice:Number(price.value)
        };
        const response=await fetch("/products",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(product)
        });
        if(response.ok){
            alert("Product added Successfully");
            event.target.reset();
            productList.innerHTML="";
            getProducts();
        }
        else{
            alert("Failed to add Products");
        }
    });
}
//to update an existing product
const updateform=document.getElementById("update-form");
if(updateform){
    updateform.addEventListener("submit",async function(event){
        event.preventDefault();
        const id=document.getElementById("updateId")
        const name=document.getElementById("updateName");
        const price=document.getElementById("updatePrice");
        const product={
            ProductId:Number(id.value),
            ProductName:name.value,
            ProductPrice:Number(price.value)
        };
        console.log(JSON.stringify(product));   
        const response=await fetch("/products",{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(product)
        });
        if(response.ok){
            alert("Product updated Successfully");
            event.target.reset();
            productList.innerHTML="";
            getProducts();
        }
        else{
            alert("Failed to update the Product");
        }
    });
}
//Delete a product
const deleteform=document.getElementById("delete-form");
if(deleteform){
    deleteform.addEventListener("submit",async function (event){
    event.preventDefault();
    const id=Number(document.getElementById("deleteId").value);
    const response=await fetch(`/products/${id}`,{
            method:"DELETE",
            headers:{
                "Content-Type":"application/json"
            }
        })
        if(response.ok){
            alert("Product deleted Successfully");
            event.target.reset();
            productList.innerHTML="";
            getProducts();
        }
        else{
            alert("Failed to delete the Product");
        }
    });
}
//for search box
const search = document.getElementById("search");

if (search && productList) {
    search.addEventListener("input", function(event) {

        const term = event.target.value.trim().toLowerCase();

        productList.querySelectorAll(":scope > *").forEach(product => {

            const name = product.querySelector("h3").textContent.toLowerCase();

            product.style.display = name.includes(term) ? "" : "none";
        });
    });
}
