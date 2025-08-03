import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { ShoppingCart, ShoppingBag, History, CreditCard, LogOut } from "lucide-react";
import type { Item, CartWithItem, OrderWithItems } from "@shared/schema";

export default function Shop() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: items = [], isLoading: isLoadingItems } = useQuery<Item[]>({
    queryKey: ["/api/items"],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const { data: cartItems = [] } = useQuery<CartWithItem[]>({
    queryKey: ["/api/cart"],
    staleTime: 0,
  });

  const { data: orders = [] } = useQuery<OrderWithItems[]>({
    queryKey: ["/api/orders"],
    staleTime: 0,
  });

  const seedItemsMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/items/seed");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
      toast({
        title: "Success",
        description: "Sample products have been added!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add sample products",
        variant: "destructive",
      });
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async (itemId: number) => {
      await apiRequest("POST", "/api/cart", { itemId, quantity: 1 });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Success",
        description: "Item added to cart!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add item to cart",
        variant: "destructive",
      });
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/orders");
      return response.json();
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Order Successful!",
        description: `Order ID: ${order.id}\n\nThank you for your purchase!`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to place order",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (itemId: number) => {
    addToCartMutation.mutate(itemId);
  };

  const showCart = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Your cart is empty!",
      });
      return;
    }

    const total = cartItems.reduce((sum, item) => {
      return sum + parseFloat(item.item.price) * item.quantity;
    }, 0);

    let cartContent = "Cart Items:\n\n";
    cartItems.forEach((item, index) => {
      cartContent += `${index + 1}. ${item.item.name} (x${item.quantity}) - $${(parseFloat(item.item.price) * item.quantity).toFixed(2)}\n`;
    });
    cartContent += `\nTotal: $${total.toFixed(2)}`;

    alert(cartContent);
  };

  const showOrderHistory = () => {
    if (orders.length === 0) {
      toast({
        title: "No Orders",
        description: "No order history found!",
      });
      return;
    }

    let historyContent = "Order History:\n\n";
    orders.forEach((order, index) => {
      historyContent += `${index + 1}. Order ID: ${order.id}\n`;
      historyContent += `   Date: ${new Date(order.createdAt!).toLocaleDateString()}\n`;
      historyContent += `   Total: $${order.total}\n\n`;
    });

    alert(historyContent);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Your cart is empty! Add some items first.",
        variant: "destructive",
      });
      return;
    }
    checkoutMutation.mutate();
  };



  if (isLoadingItems) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-neutral-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="text-white text-sm" />
              </div>
              <h1 className="text-xl font-bold text-neutral-900">ShopCart</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={showCart}
                className="flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Cart</span>
                <Badge variant="default" className="bg-primary">
                  {cartItems.length}
                </Badge>
              </Button>
              
              <Button
                variant="outline"
                onClick={showOrderHistory}
                className="flex items-center space-x-2"
              >
                <History className="w-4 h-4" />
                <span>Orders</span>
              </Button>
              
              <Button
                onClick={handleCheckout}
                disabled={checkoutMutation.isPending}
                className="flex items-center space-x-2 bg-accent hover:bg-green-700"
              >
                <CreditCard className="w-4 h-4" />
                <span>{checkoutMutation.isPending ? "Processing..." : "Checkout"}</span>
              </Button>
              
              <Button
                variant="ghost"
                onClick={logout}
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Welcome back, {user?.name}!</h2>
            <p className="mt-2 text-blue-100">Discover amazing products and add them to your cart</p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-neutral-900">Featured Products</h3>
          <p className="mt-2 text-neutral-600">Click on any item to add it to your cart</p>
        </div>
        
        {items.length === 0 && !isLoadingItems ? (
          <div className="text-center py-12">
            <h4 className="text-xl font-semibold text-neutral-700 mb-4">No Products Available</h4>
            <p className="text-neutral-600 mb-6">Get started by adding some sample products to the store</p>
            <Button
              onClick={() => seedItemsMutation.mutate()}
              disabled={seedItemsMutation.isPending}
              className="bg-primary hover:bg-blue-700"
            >
              {seedItemsMutation.isPending ? "Adding Products..." : "Add Sample Products"}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item: Item) => (
              <ProductCard
                key={item.id}
                item={item}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
