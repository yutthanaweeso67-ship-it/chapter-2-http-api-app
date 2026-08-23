"use client";
import { useState } from "react";
export default function DeleteProductPage() {
const [message, setMessage] = useState("");
async function deleteProduct() {
const confirmDelete = confirm(
"คุณต้องการลบสินค้านี้หรือไม่?"
);
if (!confirmDelete) {
return;
}
const response = await fetch("/api/products/1", {
method: "DELETE",
});
const data = await response.json();
console.log(data);

if (data.success) {
setMessage("ลบสินค้าเรียบร้อย");
} else {
setMessage(data.message);
}
}
return (
<main>
<h1>ลบสินค้า</h1>
<p>รหัสสินค้า: 1</p>
<p>ชื่อสินค้า: Notebook</p>
<p>ราคา: 25,000 บาท</p>
<button onClick={deleteProduct}>
ลบสินค้า
</button>
<p>{message}</p></main>
);
}