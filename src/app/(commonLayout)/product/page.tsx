import ProductCard from "@/component/ProductCard";

interface IProps {
  id: string;
  brand: string;
  model: string;
}

const ProductPage = async () => {
  const res = await fetch("http://localhost:3001/product", {
    // ssr
    cache: "no-store",

    // per 30sc it's send req or refetch
    // next: {
    //   revalidate: 30,
    // },
  });
  const products = await res.json();

  return (
    <div>
      <h2>This is Product page</h2>
      <div className="grid grid-cols-3 gap-3">
        {products.map((product: IProps) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
