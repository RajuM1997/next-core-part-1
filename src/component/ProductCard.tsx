interface IProps {
  id: string;
  brand: string;
  model: string;
}
const ProductCard = ({ product }: { product: IProps }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <div className="relative w-full h-52 object-contain"></div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-black">{product?.brand}</h2>
          <span className="ml-4 text-black bg-blue-100 text-xs font-semibold uppercase tracking-wide py-1 px-3 rounded-lg">
            {product?.model}
          </span>
        </div>
        <button className="text-black">View Details</button>
      </div>
    </div>
  );
};

export default ProductCard;
