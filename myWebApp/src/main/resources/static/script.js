
const productList = document.getElementById("product-list");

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
getProducts();
//to add a new product
document.getElementById("add-form").addEventListener("submit",async function(event){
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
//to update an existing product
document.getElementById("update-form").addEventListener("submit",async function(event){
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
//Delete a product
document.getElementById("delete-form").addEventListener("submit",async function (event){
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
