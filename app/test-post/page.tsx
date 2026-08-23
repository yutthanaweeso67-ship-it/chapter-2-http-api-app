"use client";

export default function TestPostPage() {

async function addProduct() {
    const response = await fetch("/api/products", {
method: "POST",

headers: {
"Content-Type": "application/json",
},

body: JSON.stringify({
name: "Monitor",
price: 4900,
}),
});

const data = await response.json();

console.log(data);

alert(data.message);
}

return (
<main>
<h1>ทดสอบ POST API</h1>

<button onClick={addProduct}>
เพิ่มสินค้า
</button>
</main>
);
}