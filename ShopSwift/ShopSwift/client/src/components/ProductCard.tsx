import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Item } from "@shared/schema";

interface ProductCardProps {
  item: Item;
  onAddToCart: (itemId: number) => void;
}

export default function ProductCard({ item, onAddToCart }: ProductCardProps) {
  return (
    <Card 
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
      onClick={() => onAddToCart(item.id)}
    >
      <img 
        src={item.imageUrl} 
        alt={item.name}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-6">
        <h4 className="text-lg font-semibold text-neutral-900">{item.name}</h4>
        <p className="mt-2 text-sm text-neutral-600">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${item.price}</span>
          <div className="flex items-center text-amber-400">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-sm text-neutral-600">{item.rating}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
