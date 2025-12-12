
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { CartProvider, useCart } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { Header } from './components/Customer/Header';
import { MenuGrid } from './components/Customer/MenuGrid';
import { CartDrawer } from './components/Customer/CartDrawer';
import { AdminLayout } from './components/Admin/AdminLayout';
import { ChefHat, Bike, Timer, Sparkles, Store, MapPin, Phone, Instagram, ShoppingBag } from 'lucide-react';

const CustomerLayout: React.FC = () => {
    const { storeConfig, isStoreOpen } = useStore();
    const { cart } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isBumping, setIsBumping] = useState(false);
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    // Animation effect when items are added
    useEffect(() => {
        if (itemCount === 0) return;
        setIsBumping(true);
        const timer = setTimeout(() => setIsBumping(false), 300);
        return () => clearTimeout(timer);
    }, [itemCount]);


    // If Store is closed
    if (!isStoreOpen) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
                {/* Background Image with Blur */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-110"
                    style={{ backgroundImage: `url(${storeConfig.bannerUrl || storeConfig.heroImageUrl})` }}
                ></div>
                <div className="absolute inset-0 bg-black/60"></div>

                {/* Content Card */}
                <div className="relative z-10 w-full max-w-md">
                    <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-12 text-center shadow-2xl flex flex-col items-center">

                        {/* Store Brand */}
                        <div className="w-24 h-24 mb-6 relative">
                            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
                            {storeConfig.logoUrl ? (
                                <img src={storeConfig.logoUrl} alt="Logo" className="w-full h-full object-contain relative z-10 drop-shadow-xl" />
                            ) : (
                                <div className="w-full h-full bg-zinc-800 rounded-full flex items-center justify-center relative z-10 border border-white/10">
                                    <Store size={40} className="text-zinc-400" />
                                </div>
                            )}
                        </div>

                        <h1 className="text-3xl font-black text-white mb-2 tracking-tight">{storeConfig.name}</h1>

                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 font-bold text-sm uppercase tracking-wide mb-6">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            Fechado no Momento
                        </div>

                        <p className="text-zinc-400 mb-8 leading-relaxed">
                            No momento estamos fechados, mas não se preocupe! Consulte nosso cardápio ou fale conosco.
                        </p>

                        {/* Actions */}
                        <div className="grid gap-3 w-full">
                            <a
                                href={`https://wa.me/${storeConfig.whatsapp?.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-green-900/20 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <Phone size={20} />
                                Falar no WhatsApp
                            </a>

                            {storeConfig.instagram && (
                                <a
                                    href={`https://instagram.com/${storeConfig.instagram.replace('@', '')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl border border-white/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <Instagram size={20} />
                                    Ver no Instagram
                                </a>
                            )}
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 w-full">
                            <Link
                                to="/admin"
                                className="text-zinc-600 hover:text-primary text-xs font-bold flex items-center justify-center gap-2 transition-colors uppercase tracking-widest"
                            >
                                <ChefHat size={14} /> Área do Parceiro
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const bgStyle = storeConfig.bannerUrl ? { backgroundImage: `url(${storeConfig.bannerUrl})` } : {};
    const isTexture = storeConfig.bannerUrl?.includes('transparenttextures');

    return (
        <div className="min-h-screen bg-zinc-950 pb-24 md:pb-10 relative overflow-x-hidden flex flex-col">
            {/* Background Ambient Glow */}
            <div className="fixed top-0 left-0 w-full h-[500px] bg-primary opacity-[0.03] blur-[120px] pointer-events-none"></div>

            <Header onOpenCart={() => setIsCartOpen(true)} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 w-full">
                {/* Modern Hero Section - Dark & Premium */}
                {/* Mobile Optimization: Reduced margins and padding */}
                <div className="mt-4 md:mt-8 mb-8 md:mb-16 relative rounded-[2rem] md:rounded-[2.5rem] bg-zinc-900/50 border border-white/5 overflow-hidden shadow-2xl shadow-black/50 min-h-[auto] md:min-h-[420px] flex items-center group">
                    {/* Dynamic Background */}
                    <div
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${isTexture ? 'opacity-20' : 'opacity-40'}`}
                        style={bgStyle}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent"></div>

                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/3 group-hover:opacity-30 transition-opacity duration-1000 hidden md:block"></div>

                    <div className="relative z-10 w-full px-5 py-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
                        <div className="space-y-6 md:space-y-8 max-w-xl text-center md:text-left w-full">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-primary font-bold text-[10px] md:text-sm uppercase tracking-wide shadow-lg shadow-black/20">
                                <Sparkles size={14} />
                                <span>Premium Delivery</span>
                            </div>
                            {/* Typography optimized for mobile: smaller size on small screens */}
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1] text-white drop-shadow-xl">
                                {storeConfig.slogan}
                            </h1>
                            <p className="text-sm md:text-lg text-zinc-400 font-light leading-relaxed max-w-md mx-auto md:mx-0">
                                {storeConfig.heroDescription || "Entregas X traz a excelência gastronômica para o conforto da sua casa. Sabor intenso, design único."}
                            </p>

                            {/* Delivery Tags */}
                            <div className="flex flex-wrap gap-2 md:gap-4 justify-center md:justify-start">
                                <div className="flex items-center gap-2 bg-zinc-800/50 backdrop-blur-sm px-3 py-2 md:px-5 md:py-3 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                                    <div className="p-1.5 md:p-2 bg-primary/10 rounded-full text-primary"><Bike size={16} className="md:w-[18px] md:h-[18px]" /></div>
                                    <span className="font-bold text-zinc-200 text-xs md:text-base">
                                        {storeConfig.deliveryFee === 0 ? 'Entrega Grátis' : `Entrega R$ ${storeConfig.deliveryFee?.toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 bg-zinc-800/50 backdrop-blur-sm px-3 py-2 md:px-5 md:py-3 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                                    <div className="p-1.5 md:p-2 bg-primary/10 rounded-full text-primary"><Timer size={16} className="md:w-[18px] md:h-[18px]" /></div>
                                    <span className="font-bold text-zinc-200 text-xs md:text-base">30-45 min</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual 3D Placeholder - Hidden on mobile to save space/performance */}
                        <div className="hidden lg:block relative animate-float">
                            <div className="relative z-10 w-80 h-80 bg-gradient-to-br from-zinc-800 to-black rounded-[3rem] rotate-6 shadow-2xl flex items-center justify-center border border-white/5 group-hover:rotate-3 transition-all duration-500 overflow-hidden">
                                <div className="absolute inset-0 bg-primary opacity-5 rounded-[3rem] blur-xl"></div>

                                {storeConfig.heroImageUrl ? (
                                    <img
                                        src={storeConfig.heroImageUrl}
                                        alt="Destaque"
                                        className="w-[120%] h-[120%] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] transform group-hover:scale-110 transition-transform duration-500 relative z-20"
                                    />
                                ) : (
                                    <span className="text-[9rem] filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-500 relative z-20">🍔</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <MenuGrid />
            </main>

            {/* FOOTER - Functional Contact Info */}
            <footer className="mt-12 border-t border-white/5 bg-black/50 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-center md:text-left">
                            <h2 className="text-2xl font-black text-white tracking-tight mb-2">{storeConfig.name}</h2>
                            <div className="flex flex-col gap-2 text-zinc-400">
                                <div className="flex items-center gap-2 justify-center md:justify-start">
                                    <MapPin size={16} className="text-primary" />
                                    <span className="text-sm">{storeConfig.address}</span>
                                </div>
                                <div className="flex items-center gap-2 justify-center md:justify-start">
                                    <Phone size={16} className="text-primary" />
                                    <span className="text-sm">{storeConfig.whatsapp}</span>
                                </div>
                                {storeConfig.instagram && (
                                    <div className="flex items-center gap-2 justify-center md:justify-start">
                                        <Instagram size={16} className="text-primary" />
                                        <span className="text-sm">{storeConfig.instagram}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-end gap-2">
                            <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Powered By</span>
                            <div className="flex items-center gap-2 text-white font-black text-lg">
                                <Sparkles size={18} className="text-primary" /> Entregas X
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

            {/* Mobile Floating Cart Button (FAB) */}
            {itemCount > 0 && (
                <div className="fixed bottom-6 right-6 z-50 md:hidden animate-slide-up">
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className={`
                    relative w-16 h-16 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 
                    flex items-center justify-center border border-white/20 active:scale-90 transition-transform duration-200
                    ${isBumping ? 'scale-110' : 'scale-100'}
                `}
                    >
                        <ShoppingBag size={28} fill="currentColor" className="text-white" />
                        <span className="absolute -top-1 -right-1 bg-white text-primary text-xs font-black w-6 h-6 flex items-center justify-center rounded-full border-[3px] border-zinc-950 shadow-sm">
                            {itemCount}
                        </span>
                    </button>
                </div>
            )}

            {/* Admin Switcher */}
            <div className="fixed bottom-24 md:bottom-6 right-6 md:right-6 z-40 hidden md:block">
                <Link
                    to="/admin"
                    className="bg-zinc-900/80 backdrop-blur-md text-zinc-400 p-3 rounded-full shadow-lg border border-zinc-800 hover:scale-110 hover:text-primary transition-all group flex items-center justify-center"
                    title="Acessar Admin"
                >
                    <ChefHat size={20} className="group-hover:rotate-12 transition-transform" />
                </Link>
            </div>

            {/* Mobile Admin Link (Small link in footer to avoid clutter) */}
            <div className="fixed top-4 left-4 z-40 md:hidden">
                <Link
                    to="/admin"
                    className="bg-black/20 backdrop-blur text-white/30 p-2 rounded-full hover:bg-black/50 hover:text-white transition-colors flex items-center justify-center"
                >
                    <ChefHat size={16} />
                </Link>
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <StoreProvider>
            <CartProvider>
                <OrderProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<CustomerLayout />} />
                            <Route path="/admin/*" element={<AdminLayout />} />
                        </Routes>
                    </BrowserRouter>
                </OrderProvider>
            </CartProvider>
        </StoreProvider>
    );
};

export default App;
