// Fetching Data

fetch("https://dummyjson.com/products/1")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
    });


// Async Await Version

async function getProduct() {
    const response = await fetch("https://dummyjson.com/products/1");

    const data = await response.json();

    console.log(data);
}

getProduct();
