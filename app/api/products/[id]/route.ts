//2.2.5 get
import { NextResponse } from "next/server";
import { products } from "@/data/products";
export async function GET(
request: Request,
{ params }: { params: Promise<{ id: string }> },
) {
const { id } = await params;
const product = products.find((item) => item.id === Number(id));
if (!product) {
return NextResponse.json(
{
success: false,
message: "ไม่พบสินค้า",
},
{
status: 404,
},
);
}
return NextResponse.json({
success: true,
data: product,
});
}
//2.2.6 put
export async function PUT(
request: Request,
{ params }: { params: Promise<{ id: string }> },
) {
const { id } = await params;
const body = await request.json();

const index = products.findIndex((item) => item.id === Number(id));

if (index === -1) {
return NextResponse.json(
{
success: false,
message: "ไม่พบสินค้า",
},
{
status: 404,
},
);
}

products[index] = {
id: Number(id),
name: body.name,
price: body.price,
};

return NextResponse.json({
success: true,
message: "แก้ไขสินค้าเรียบร้อย",
data: products[index],
});
}
//2.2.7 path
export async function PATCH(
request: Request,
{ params }: { params: Promise<{ id: string }> }
) {
const { id } = await params;
const body = await request.json();
const index = products.findIndex(
(item) => item.id === Number(id)
);
if (index === -1) {
return NextResponse.json(
{
success: false,
message: "ไม่พบสินค้า",
},
{
status: 404,
}
);
}
products[index] = {...products[index],
...body,
};
return NextResponse.json({
success: true,
message: "แก้ไขข้อมูลเรียบร้อย",
data: products[index],
});
}
//2.2.8 del
export async function DELETE(
request: Request,
{ params }: { params: Promise<{ id: string }> }
) {
const { id } = await params;
const index = products.findIndex(
(item) => item.id === Number(id)
);
if (index === -1) {
return NextResponse.json(
{
    success: false,
message: "ไม่พบสินค้า",
},
{
status: 404,
}
);
}
const deletedProduct = products[index];
products.splice(index, 1);
return NextResponse.json({
success: true,
message: "ลบสินค้าเรียบร้อย",
data: deletedProduct,
});
}