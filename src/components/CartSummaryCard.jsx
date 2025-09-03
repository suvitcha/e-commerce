import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const defaultFormatTHB = (n) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 0,
  }).format(n);

const Cart = () => {
  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">สรุปคำสั่งซื้อ</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="space-y-4 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span>จำนวนสินค้า</span>
          <span className="font-medium">5 ชิ้น</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span>ยอดรวมสินค้า</span>
          <span className="font-medium">555555555555555</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span>ค่าจัดส่ง</span>
          <span className="font-medium">"ฟรี"</span>
        </div>
        <div>
          <div className="mb-2 text-sm font-medium">โค้ดส่วนลด</div>
          <div className="flex gap-2">
            <Input placeholder="เช่น SAVE50 หรือ SAVE10P" value="" />
            <Button variant="secondary" className="whitespace-nowrap">
              ใช้โค้ด
            </Button>
          </div>
        </div>
        <Separator />
        <div className="flex items-center justify-between text-base">
          <span className="font-semibold">ยอดสุทธิ</span>
          <span className="font-semibold">9999999999</span>
        </div>
        <p className="text-xs text-muted-foreground">
          * ราคาสินค้าอาจมีการเปลี่ยนแปลง โปรดตรวจสอบอีกครั้งในขั้นตอน Checkout
        </p>
      </CardContent>
      <CardFooter>
        <Button className="h-11 w-full rounded-full">Checkout</Button>
      </CardFooter>
    </Card>
  );
};

export default Cart;
