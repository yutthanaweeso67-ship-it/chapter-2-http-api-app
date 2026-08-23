
"use client";
import { useState } from "react";
export default function EditProductPage() {
const [name, setName] = useState("producr2");
const [price, setPrice] = useState("20.99");
const [message, setMessage] = useState("");
async function updateProduct() {
const response = await fetch("/api/products/1", {
method: "PUT",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
name: name,
price: Number(price),
}),
});
const data = await response.json();
console.log(data);
if (data.success) {
setMessage("แก้ไขสินค้าเรียบร้อย");
} else {
setMessage("เกิดข้อผิดพลาด");
}
}
return (
<main>
<h1>แก้ไขสินค้า</h1>
<div>
<label>ชื่อสินค้า</label>
<br />
<input
type="text"
value={name}
onChange={(e) => setName(e.target.value)}
/>
</div>
<br />
<div>
<label>ราคา</label>
<br />
<input
type="number"
value={price}
onChange={(e) => setPrice(e.target.value)}
/>
</div>
<br />

<button onClick={updateProduct}>
บันทึกการแก้ไข
</button>
<p>{message}</p>
</main>
);
}