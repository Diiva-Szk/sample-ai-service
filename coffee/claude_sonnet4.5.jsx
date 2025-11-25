import React, { useState } from 'react';
import { ShoppingCart, Coffee, Code, Zap, Moon, Sun, Github, Twitter, Instagram, Menu, X, Plus, Minus } from 'lucide-react';

export default function CoffeeShopDiiva() {
  const [cart, setCart] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const coffeeProducts = [
    {
      id: 1,
      name: 'Morning Debug',
      situation: '朝のコーディング',
      description: '明るく爽やかな酸味が特徴。集中力を高める最適なブレンド',
      price: 1800,
      origin: 'エチオピア・イルガチェフェ',
      roast: '浅煎り',
      notes: ['柑橘系', 'フローラル', '明るい酸味']
    },
    {
      id: 2,
      name: 'Deep Focus',
      situation: '深夜の開発作業',
      description: '深いコクと滑らかな口当たり。長時間の作業をサポート',
      price: 2000,
      origin: 'コロンビア・スプレモ',
      roast: '中煎り',
      notes: ['ナッツ', 'チョコレート', 'バランス']
    },
    {
      id: 3,
      name: 'Bug Hunter',
      situation: 'デバッグ中',
      description: '力強いボディと深い苦味。問題解決への集中力を',
      price: 2200,
      origin: 'インドネシア・マンデリン',
      roast: '深煎り',
      notes: ['ダークチョコ', 'スパイシー', '重厚感']
    },
    {
      id: 4,
      name: 'Code Review',
      situation: 'レビュー・会議',
      description: 'バランスの取れた味わい。クリアな思考をサポート',
      price: 1900,
      origin: 'ブラジル・サントス',
      roast: '中深煎り',
      notes: ['キャラメル', 'ナッツ', 'まろやか']
    }
  ];

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code className="w-6 h-6 text-red-600" />
              <span className="text-xl font-bold tracking-wider">Coffee Shop <span className="text-red-600">Diiva</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="hover:text-red-600 transition">About</a>
              <a href="#products" className="hover:text-red-600 transition">Products</a>
              <a href="#shop" className="hover:text-red-600 transition">Shop</a>
              <button 
                onClick={() => setShowCart(!showCart)}
                className="relative hover:text-red-600 transition"
              >
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              <a href="#about" className="block hover:text-red-600 transition">About</a>
              <a href="#products" className="block hover:text-red-600 transition">Products</a>
              <a href="#shop" className="block hover:text-red-600 transition">Shop</a>
              <button 
                onClick={() => setShowCart(!showCart)}
                className="flex items-center space-x-2 hover:text-red-600 transition"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Cart ({totalItems})</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 opacity-20">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute text-red-600/10 font-mono text-xs"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `float ${5 + Math.random() * 10}s linear infinite`
                }}
              >
                {['<code>', '{...}', '[]', '()', '=>', 'async', 'await'][Math.floor(Math.random() * 7)]}
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-red-600/20 border border-red-600/50 rounded-full mb-8">
            <Coffee className="w-4 h-4 text-red-600" />
            <span className="text-sm text-red-600 font-mono">For Developers</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Code Better<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">
              With Better Coffee
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto font-light">
            エンジニアのために厳選された、最高品質のスペシャルティコーヒー。<br />
            あなたのコーディング体験を次のレベルへ。
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#shop" 
              className="px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Shop Now
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 border border-gray-700 hover:border-red-600 rounded-lg font-semibold transition"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-700 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-red-600 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-red-600">Philosophy</span>
            </h2>
            <p className="text-gray-400 text-lg">エンジニアリングとコーヒーの完璧な融合</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-600/50 transition">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">最適化された焙煎</h3>
              <p className="text-gray-400">
                コードを最適化するように、各豆の特性を最大限に引き出す焙煎プロファイルを開発。科学的アプローチで完璧な一杯を。
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-600/50 transition">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <Code className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">トレーサビリティ</h3>
              <p className="text-gray-400">
                Gitのようなバージョン管理で、各ロットの産地から焙煎まで完全追跡。透明性と品質への こだわり。
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-600/50 transition">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <Coffee className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">シチュエーション設計</h3>
              <p className="text-gray-400">
                朝のコーディング、深夜のデバッグ、コードレビュー。各シーンに最適なコーヒーをキュレーション。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-red-600">Lineup</span>
            </h2>
            <p className="text-gray-400 text-lg">シチュエーション別に厳選されたコーヒー</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coffeeProducts.map((product, index) => (
              <div 
                key={product.id}
                className="bg-black rounded-2xl overflow-hidden border border-gray-800 hover:border-red-600/50 transition transform hover:scale-105"
              >
                <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                  <Coffee className="w-24 h-24 text-red-600/20" />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {product.roast}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    {index === 0 && <Sun className="w-4 h-4 text-yellow-500" />}
                    {index === 1 && <Moon className="w-4 h-4 text-blue-400" />}
                    {index === 2 && <Zap className="w-4 h-4 text-red-500" />}
                    {index === 3 && <Code className="w-4 h-4 text-green-500" />}
                    <span className="text-sm text-gray-400">{product.situation}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{product.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-xs text-gray-500 mb-2">Tasting Notes:</div>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.map((note, i) => (
                        <span key={i} className="text-xs bg-gray-800 px-2 py-1 rounded">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">¥{product.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Start <span className="text-red-600">Shopping</span>
            </h2>
            <p className="text-gray-400 text-lg">最高のコーヒー体験をあなたに</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coffeeProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-gray-800"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-400 mb-2">{product.origin}</p>
                  <p className="text-2xl font-bold text-red-600">¥{product.price.toLocaleString()}</p>
                </div>
                
                <button
                  onClick={() => addToCart(product)}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>カートに追加</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCart(false)}
          ></div>
          
          <div className="relative w-full max-w-md bg-gray-900 h-full overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">ショッピングカート</h2>
                <button onClick={() => setShowCart(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>カートは空です</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="bg-black p-4 rounded-lg border border-gray-800">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold">{item.name}</h3>
                            <p className="text-sm text-gray-400">¥{item.price.toLocaleString()}</p>
                          </div>
                          <p className="font-bold text-red-600">¥{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-800 pt-6">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-lg font-bold">合計</span>
                      <span className="text-2xl font-bold text-red-600">¥{totalPrice.toLocaleString()}</span>
                    </div>
                    
                    <button className="w-full py-4 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-lg transition">
                      チェックアウト
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Code className="w-6 h-6 text-red-600" />
                <span className="text-xl font-bold">Coffee Shop <span className="text-red-600">Diiva</span></span>
              </div>
              <p className="text-gray-400 text-sm">
                エンジニアのための最高品質のスペシャルティコーヒー
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Links</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#about" className="block hover:text-red-600 transition">About</a>
                <a href="#products" className="block hover:text-red-600 transition">Products</a>
                <a href="#shop" className="block hover:text-red-600 transition">Shop</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Coffee Shop Diiva. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}