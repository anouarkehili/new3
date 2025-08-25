"use client";
// React & Next
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Types
import { Product } from "@/types/store";

// UI Components
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import ProductVariantModal from "@/components/store/ProductVariantModal";

// Context
import { useCart } from "@/contexts/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [isMobile, setIsMobile] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleAddToCart = (quantity: number, selectedVariants: { [key: string]: string }) => {
    addToCart(product, quantity, selectedVariants);
    setIsModalOpen(false);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.variants && product.variants.length > 0) {
      setIsModalOpen(true);
    } else {
      handleAddToCart(1, {});
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount;

  return (
    <div
      dir="rtl"
      className="cursor-pointer group relative flex flex-col w-full flex-shrink-0 rounded-xl overflow-hidden transition-all duration-500 bg-gradient-to-br from-gray-900/80 to-gray-800/80 border border-gray-600/30 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 scale-100 hover:scale-[1.02] min-w-[150px] sm:min-w-[170px] md:min-w-[190px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsModalOpen(true)}
    >
      {/* Product Image Container */}
      <div className="relative w-full h-[160px] sm:h-[180px] md:h-[200px] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse rounded-t-xl" />
        )}
        
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          unoptimized
          className={`object-cover transition-all duration-700 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          } ${isHovered ? 'scale-110' : 'scale-100'}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Top Badges */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
          {product.isNew && (
            <Badge className="bg-green-500 hover:bg-green-600 text-white text-[10px] px-1.5 py-0.5 rounded-full shadow-md">
              جديد
            </Badge>
          )}
          {discountPercentage && discountPercentage > 0 && (
            <Badge className="bg-red-500 hover:bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full shadow-md">
              خصم {discountPercentage}%
            </Badge>
          )}
          {product.isBestSeller && (
            <Badge className="bg-primary hover:bg-primary/90 text-black text-[10px] px-1.5 py-0.5 rounded-full shadow-md">
              الأكثر مبيعاً
            </Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className="w-7 h-7 bg-black/80 hover:bg-red-500/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 shadow-md"
          >
            <Heart 
              size={12} 
              className={`${isWishlisted ? 'text-red-500 fill-red-500' : 'text-white'} transition-colors duration-200`} 
            />
          </button>

          {/* Quick View Button */}
          <button
            onClick={handleQuickView}
            className="w-7 h-7 bg-black/80 hover:bg-primary/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 shadow-md"
          >
            <Eye size={12} className="text-white" />
          </button>
        </div>
      </div>

      {/* Product Info - Simplified */}
      <div className="p-3 flex flex-col flex-grow justify-between bg-gradient-to-b from-gray-900 to-gray-800">
        {/* Product Name */}
        <h3 className="font-bold text-sm text-white line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-200 mb-1">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-1">
            <div className="flex items-center gap-0.5">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-medium text-yellow-400">{product.rating}</span>
            </div>
            {product.reviewsCount && (
              <span className="text-xs text-gray-500">({product.reviewsCount})</span>
            )}
          </div>
        )}

        {/* Price Section */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-primary font-bold text-base">
            {product.price.toLocaleString()} دج
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-gray-500 line-through text-xs">
              {product.originalPrice.toLocaleString()} دج
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <div className="mt-auto">
          <Button
            size="sm"
            onClick={handleAddToCartClick}
            className="w-full bg-primary hover:bg-primary/90 text-black font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/30 border border-white/20 rounded-lg py-2 text-xs"
            disabled={!product.inStock}
          >
            <ShoppingCart size={14} className="ml-1" />
            {product.inStock ? 'أضف للسلة' : 'نفد'}
          </Button>
        </div>

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <span className="text-white font-bold text-sm">نفد من المخزن</span>
          </div>
        )}
      </div>

      {/* Product Variant Modal */}
      <ProductVariantModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}