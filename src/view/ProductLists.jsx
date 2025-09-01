import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/context/ProductsContext";

const ProductLists = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <div className="p-6">กำลังโหลดสินค้า...</div>;
  if (error) return <div className="p-6 text-red-600">โหลดข้อมูลไม่สำเร็จ</div>;
  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductLists;
