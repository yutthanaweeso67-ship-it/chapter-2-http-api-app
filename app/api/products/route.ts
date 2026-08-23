//get
import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET() {
return NextResponse.json({
success: true,
total: products.length,
data: products,
});
}
//post
export async function POST(request: Request) {
const body = await request.json();

const newProduct = {
id: products.length + 1,
name: body.name,
price: body.price,
};

products.push(newProduct);

return NextResponse.json({
success: true,
message: "เพิ่มสินค้าเรียบร้อย",
data: newProduct,
},
{
status: 201,
}
);
}
