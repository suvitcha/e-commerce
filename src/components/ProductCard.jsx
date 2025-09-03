import toast from "react-hot-toast";
import { Card, CardContent, CardFooter } from "@/components/ui/card"; // ถ้าไม่มี alias @/ ให้เปลี่ยนเป็นทางRelative
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

// ✅ ชื่อคอมโพเนนต์ต้อง PascalCase และตรงกับที่ถูกเรียกใช้
export default function ProductCard({ product }) {
  const { add, qtyOf, remove } = useCart();
  return (
    <Card className="group flex h-full flex-col overflow-hidden py-0 rounded-2xl border border-gray-200/70 bg-white shadow-sm transition-all hover:shadow-lg">
      {/* รูป */}
      <div className="relative">
        <img
          src={product?.image || "https://picsum.photos/800?grayscale"}
          alt={product?.title || "product"}
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {/* overlay นุ่ม ๆ */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-black/0" />
      </div>

      {/* เนื้อหา */}
      <CardContent className="flex flex-1 flex-col gap-3 px-4 py-0">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-gray-900">
          {product?.title || "ชื่อสินค้า"}
        </h3>

        <div className="flex items-center justify-between">
          {product?.brand ? (
            <Badge
              variant="secondary"
              className="rounded-full px-2.5 py-1 text-[14px]"
            >
              {product.brand}
            </Badge>
          ) : (
            <span />
          )}

          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-full"
            aria-label="เพิ่มรายการโปรด"
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        {/* ดันราคาลงด้านล่างของ content */}
        <div className="mt-auto">
          <div className="flex items-end gap-2">
            <div className="text-xl font-bold tracking-tight text-gray-900">
              {product?.price || "888888888"}
            </div>
          </div>
        </div>
      </CardContent>

      {/* ปุ่มแดงล่างสุด */}
      <CardFooter className="p-4 pt-0">
        <Button
          variant="destructive"
          className="h-11 w-full rounded-full bg-red-600 !text-white hover:bg-red-700 focus-visible:!ring-2 focus-visible:ring-red-500"
          onClick={() => {
            // เรียก logic เดิม
            const r = add(product.id, 1);

            // ถ้า add เป็น async (คืน Promise) -> ใช้ toast.promise
            if (r?.then) {
              toast.promise(
                r,
                {
                  loading: "กำลังเพิ่มสินค้า...",
                  success: `เพิ่ม ${product.title} ลงตะกร้าแล้ว`,
                  error: "เพิ่มสินค้าไม่สำเร็จ",
                },
                { success: { duration: 1500 } }
              );
            } else {
              // ถ้าเป็น sync -> ยิง success ตรง ๆ
              toast.success(`เพิ่ม ${product.title} ลงตะกร้าแล้ว`, {
                id: `add-${product.id}`, // กันเด้งซ้ำ ๆ ระหว่างคลิกเร็ว
                duration: 1500,
              });
            }
          }}
        >
          <ShoppingCart className="mr-2 h-5 w-5" /> เพิ่มลงตะกร้า
          {qtyOf(product.id) > 0 && (
            <span className="ml-2 text-xs opacity-80">
              ({qtyOf(product.id)})
            </span>
          )}
        </Button>

        <Button onClick={() => remove(product.id, 1)}></Button>
      </CardFooter>
    </Card>
  );
}
