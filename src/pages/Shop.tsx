import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, Filter, X, Plus, Minus, Trash2, Smartphone, Monitor, Cpu, Network, Camera, Lock, Zap } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const productsData = [
  { id: 1, name: "Business Laptop i7", price: 2500000, category: "Laptops", icon: Monitor, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, name: "Gaming Desktop Pro", price: 4500000, category: "Computers", icon: Monitor, image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, name: "Enterprise Server", price: 8000000, category: "Servers", icon: Cpu, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, name: "WiFi 6 Router", price: 450000, category: "Networking", icon: Network, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, name: "4K CCTV Camera", price: 350000, category: "Security", icon: Camera, image: "https://images.unsplash.com/photo-1557597774-9d2739f85a94?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, name: "Mechanical Keyboard", price: 150000, category: "Accessories", icon: Zap, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop" },
  { id: 7, name: "27\" IPS Monitor", price: 850000, category: "Computers", icon: Monitor, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1000&auto=format&fit=crop" },
  { id: 8, name: "Smart Door Lock", price: 650000, category: "Security", icon: Lock, image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000&auto=format&fit=crop" },
  { id: 9, name: "Network Switch 24P", price: 1200000, category: "Networking", icon: Network, image: "https://images.unsplash.com/photo-1551708501-13202ca7a5d4?q=80&w=1000&auto=format&fit=crop" },
];

const categories = ["All", "Computers", "Laptops", "Networking", "Security", "Servers", "Accessories"];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<any[]>([]);

  const filteredProducts = productsData.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return newQty === 0 ? null : { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <PageLayout>
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Pearl <span className="text-primary">Tech Shop</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            High-quality genuine IT hardware and software at the best prices in Jinja.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search products..."
                className="h-14 pl-12 bg-white/10 border-white/20 text-white rounded-2xl focus:ring-primary focus:border-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? "bg-primary text-black" : "border-white/20 text-white hover:bg-white/10"}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Cart Button */}
        <Sheet>
          <SheetTrigger asChild>
            <button className="fixed top-24 right-6 z-40 bg-primary text-black p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2">
              <ShoppingCart size={24} />
              {cartCount > 0 && <span className="bg-black text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">{cartCount}</span>}
            </button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md bg-background">
            <SheetHeader className="mb-8">
              <SheetTitle className="text-2xl font-bold flex items-center gap-3">
                <ShoppingCart className="text-primary" /> Your Cart
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col h-[calc(100vh-200px)]">
              {cart.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center text-muted-foreground">
                  <ShoppingCart size={64} className="mb-4 opacity-20" />
                  <p className="text-lg">Your cart is empty</p>
                  <Button variant="link" className="text-primary mt-2">Start Shopping</Button>
                </div>
              ) : (
                <>
                  <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 items-center">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                        <div className="flex-grow">
                          <h4 className="font-bold">{item.name}</h4>
                          <p className="text-primary font-bold text-sm">UGX {item.price.toLocaleString()}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted"><Minus size={14} /></button>
                            <span className="font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted"><Plus size={14} /></button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive"><Trash2 size={18} /></button>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-border mt-auto">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-muted-foreground font-medium">Subtotal</span>
                      <span className="text-2xl font-black">UGX {cartTotal.toLocaleString()}</span>
                    </div>
                    <Button className="w-full bg-primary text-black font-black h-14 rounded-2xl text-lg">
                      Checkout Now
                    </Button>
                  </div>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full group hover:shadow-2xl transition-all duration-300 border-border overflow-hidden">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary text-black font-bold border-none">
                        {product.category}
                      </Badge>
                      <button
                        onClick={() => addToCart(product)}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-xl hover:bg-primary hover:scale-110 transition-all opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0"
                      >
                        <Plus size={24} />
                      </button>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg font-bold truncate">{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-black text-primary">UGX {product.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground mt-1">In Stock • Fast Delivery</p>
                    </CardContent>
                    <CardFooter>
                      <Button
                        onClick={() => addToCart(product)}
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary hover:text-black font-bold"
                      >
                        Add to Cart
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
