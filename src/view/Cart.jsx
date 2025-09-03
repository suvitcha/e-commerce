import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import CartSummaryCard from "@/components/CartSummaryCard";

const defaultFormatTHB = (n) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 0,
  }).format(n);

const Cart = () => {
  return (
    <div className="container mx-auto px-4 py-6 md:py-10">
      <div className="mb-6 flex items-center gap-3">
        <ShoppingCart className="h-6 w-6" />
        <h1 className="text-2xl font-semibold tracking-tight">ตระกร้าสินค้า</h1>
        <Badge variant="secondary" className="ml-1">
          {" "}
          รายการ
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT: รายการสินค้า */}
        <Card className="lg:col-span-8">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">สินค้าในตะกร้า</CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="p-0">{/* <CartList /> */}</CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-muted-foreground">
              ส่งฟรีเมื่อยอดสั่งซื้อ ≥ {defaultFormatTHB(1000)}
            </div>
            <Button variant="outline" className="rounded-full">
              ล้างตระกร้าทั้งหมด
            </Button>
          </CardFooter>
        </Card>

        {/* RIGHT: สรุปยอด & Checkout */}
        <div className="lg:col-span-4">
          <CartSummaryCard />
        </div>
      </div>
    </div>
  );
};

export default Cart;
