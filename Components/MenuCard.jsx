import Image from "next/image";

export default function MenuCard({ item, onClick }) {
  // Format price for display
  const formatPrice = (price) => {
    if (!price) return 'Price varies';
    return `$${price.toFixed(2)}`;
  };

  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      aria-haspopup="dialog"
      className="block w-full text-left bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-green"
    >
      <span className="flex gap-4">
        {/* Item Image (if available) */}
        {/* {item.img && (
          <span className="flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-gray-100">
            <Image
              src={item.img}
              alt={item.name}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </span>
        )}
         */}
        {/* Item Details */}
        <span className="flex-1 flex flex-col justify-between">
          <span className="block">
            <span className="flex justify-between items-start gap-3 mb-2">
              <span className="block font-semibold text-black text-lg md:text-xl">
                {item.name}
              </span>
              <span className="block text-primary-green font-bold text-lg md:text-xl whitespace-nowrap">
                {formatPrice(item.price)}
              </span>
            </span>
            
            {item.description && (
              <span className="block text-black-500 text-sm md:text-base leading-relaxed line-clamp-2">
                {item.description}
              </span>
            )}
            
            {/* Show available variations if any */}
            {item.variations && item.variations.length > 1 && (
              <span className="block text-black-400 text-xs mt-2">
                {item.variations.length} size options available
              </span>
            )}
            
            {/* Show available modifiers if any */}
            {item.modifiers && item.modifiers.length > 0 && (
              <span className="block text-black-400 text-xs mt-1">
                Customizations available
              </span>
            )}
          </span>
        </span>
      </span>
    </button>
  );
}