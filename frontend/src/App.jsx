import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState('home');
  const [isSeller, setIsSeller] = useState(() => {
    return localStorage.getItem('isSeller') === 'yes';
  });
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [cat, setCat] = useState('Mobiles');
  const [imageFile, setImageFile] = useState(null);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('myCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const defaultProducts = [
    { _id: '1', title: 'Nike Air Running Shoes', price: 1999, category: 'Shoes', stock: 10, image: '/p1.jpg' },
    { _id: '2', title: 'Premium Wireless Headphones', price: 1499, category: 'Electronics', stock: 12, image: '/p2.jpg' },
    { _id: '3', title: 'Smart Fitness Watch', price: 2999, category: 'Electronics', stock: 8, image: '/p3.jpg' },
    { _id: '4', title: 'Samsung Galaxy 5G Mobile', price: 14999, category: 'Mobiles', stock: 10, image: '/p4.jpg' },
    { _id: '5', title: 'Men Premium Casual Shirt', price: 699, category: 'Fashion', stock: 30, image: '/p5.jpg' },
    { _id: '6', title: 'Ceramic Coffee Mug - 350ml', price: 299, category: 'Home', stock: 30, image: '/p6.jpg' },
    { _id: '7', title: 'Wireless Bluetooth Earbuds', price: 1299, category: 'Electronics', stock: 20, image: '/p7.jpg' },
    { _id: '8', title: 'Stylish UV Sunglasses', price: 749, category: 'Fashion', stock: 22, image: '/p8.jpg' },
    { _id: '9', title: 'Travel Backpack Bag', price: 899, category: 'Fashion', stock: 20, image: '/p9.jpg' },
    { _id: '10', title: 'Portable Bluetooth Speaker', price: 1999, category: 'Electronics', stock: 10, image: '/p10.jpg' },
  ];

  const load = () => {
    const saved = localStorage.getItem('myProducts');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(defaultProducts);
    }
    fetch('http://localhost:5000/api/products')
      .then(r => r.json())
      .then(d => {
        if (d && d.length > 0) {
          const localOnly = saved ? JSON.parse(saved).filter(p => !d.find(x => x._id === p._id)) : [];
          setProducts([...localOnly, ...d]);
        }
      })
      .catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const getImage = (p) => {
    if (!p.image) return '/p1.jpg';
    if (p.image.startsWith('blob:')) return p.image;
    if (p.image.startsWith('http')) return p.image;
    if (p.image.startsWith('data:')) return p.image;
    if (p.image.startsWith('/uploads')) return `http://localhost:5000${p.image}`;
    if (p.image.startsWith('/')) return p.image;
    return `/${p.image}`;
  };

  const filtered = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  // CART FUNCTIONS - NEW
  const addToCart = (p) => {
    const updated = [...cart, p];
    setCart(updated);
    localStorage.setItem('myCart', JSON.stringify(updated));
    alert('Added to Cart - ' + p.title);
  };

  const removeFromCart = (id) => {
    const updated = cart.filter((item, index) => {
      // Remove only first matching item
      if (item._id === id && !updated._removed) { updated._removed = true; return false; }
      return true;
    });
    // Simpler remove - remove one item
    const idx = cart.findIndex(item => item._id === id);
    const newCart = [...cart];
    newCart.splice(idx, 1);
    setCart(newCart);
    localStorage.setItem('myCart', JSON.stringify(newCart));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('myCart');
  };

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const addProduct = async () => {
    if (!title || !price) { alert('Enter Title and Price'); return; }
    let imageUrl = '/p1.jpg';
    if (imageFile) {
      imageUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(imageFile);
      });
    }
    const newProduct = {
      _id: Date.now().toString(),
      title: title,
      price: price,
      category: cat,
      stock: stock || 10,
      image: imageUrl
    };
    const updated = [newProduct, ...products];
    setProducts(updated);
    localStorage.setItem('myProducts', JSON.stringify(updated));
    alert('Product Added! - ' + title);
    setTitle(''); setPrice(''); setStock(''); setImageFile(null);
    setPage('home');
    try {
      const form = new FormData();
      form.append('title', title);
      form.append('price', price);
      form.append('category', cat);
      form.append('stock', stock || 10);
      if (imageFile) form.append('image', imageFile);
      await fetch('http://localhost:5000/api/products', { method: 'POST', body: form });
    } catch (err) {}
  };

  const blackInput = { width: '95%', padding: '12px', margin: '6px 0', color: '#000000', backgroundColor: '#ffffff', border: '1px solid #999', borderRadius: '5px', fontSize: '15px' };
  const blackSelect = { width: '100%', padding: '12px', margin: '6px 0', backgroundColor: '#ffffff', color: '#000000', border: '1px solid #999', borderRadius: '5px', fontSize: '15px' };

  if (page === 'seller' && !isSeller) {
    return (
      <div style={{ maxWidth: '400px', margin: '80px auto', padding: '25px', background: '#fff', borderRadius: '10px', textAlign: 'center', color: '#000' }}>
        <h2 style={{ color: '#000' }}>Seller Login</h2>
        <input type="password" placeholder="Enter Password" onChange={e => { if (e.target.value === '1234') { setIsSeller(true); localStorage.setItem('isSeller', 'yes'); } }} style={blackInput} />
        <p style={{ color: '#000', fontSize: '13px' }}>Password is: 1234</p>
        <button onClick={() => setPage('home')} style={{ padding: '10px 20px', background: '#2874f0', color: '#fff', border: 'none', borderRadius: '5px' }}>Go to Home</button>
      </div>
    );
  }

  if (page === 'seller') {
    return (
      <div style={{ maxWidth: '450px', margin: '30px auto', padding: '25px', background: '#fff', borderRadius: '10px', color: '#000' }}>
        <h2 style={{ color: '#000', textAlign: 'center' }}>Add New Product</h2>
        <label style={{ color: '#000', fontWeight: 'bold' }}>Product Title</label>
        <input placeholder="Example: Women Kurti Set" value={title} onChange={e => setTitle(e.target.value)} style={blackInput} />
        <label style={{ color: '#000', fontWeight: 'bold' }}>Price</label>
        <input placeholder="Example: 999" type="number" value={price} onChange={e => setPrice(e.target.value)} style={blackInput} />
        <label style={{ color: '#000', fontWeight: 'bold' }}>Select Category</label>
        <select value={cat} onChange={e => setCat(e.target.value)} style={blackSelect}>
          <option>Mobiles</option><option>Electronics</option><option>Fashion</option><option>Shoes</option><option>Home</option><option>Kitchen</option><option>Beauty</option><option>Sports</option>
        </select>
        <label style={{ color: '#000', fontWeight: 'bold' }}>Stock</label>
        <input placeholder="Example: 10" type="number" value={stock} onChange={e => setStock(e.target.value)} style={blackInput} />
        <label style={{ color: '#000', fontWeight: 'bold' }}>Product Image - Choose From Desktop</label><br />
        <input type="file" onChange={e => setImageFile(e.target.files[0])} style={{ margin: '10px 0', color: '#000' }} /><br />
        <button type="button" onClick={addProduct} style={{ width: '100%', padding: '12px', background: '#2874f0', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }}>Add Product</button><br /><br />
        <button onClick={() => setPage('home')} style={{ width: '100%', padding: '10px', background: '#eee', color: '#000', border: 'none', borderRadius: '5px' }}>Go to Home</button>
        <button onClick={() => { localStorage.removeItem('isSeller'); setIsSeller(false); setPage('home'); }} style={{ width: '100%', padding: '10px', background: '#ff4444', color: '#fff', border: 'none', borderRadius: '5px', marginTop: '10px' }}>Logout Seller</button>
      </div>
    );
  }

  // CART PAGE - NEW
  if (page === 'cart') {
    return (
      <div style={{ fontFamily: 'Arial', background: '#f1f3f6', minHeight: '100vh', color: '#000', padding: '20px' }}>
        <div style={{ background: '#2874f0', color: '#fff', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '8px' }}>
          <h2 style={{ margin: 0 }}>StyleKart 🛍️ - My Cart ({cart.length})</h2>
          <button onClick={() => setPage('home')} style={{ padding: '9px 15px', background: '#fff', color: '#2874f0', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Back to Home</button>
        </div>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '50px', background: '#fff', padding: '30px', borderRadius: '10px' }}>
            <h3>Your Cart is Empty 🛒</h3>
            <p>Go to Home and Add Products</p>
            <button onClick={() => setPage('home')} style={{ padding: '10px 20px', background: '#2874f0', color: '#fff', border: 'none', borderRadius: '5px' }}>Shop Now</button>
          </div>
        ) : (
          <div style={{ maxWidth: '600px', margin: '20px auto' }}>
            {cart.map((item, idx) => (
              <div key={idx} style={{ background: '#fff', padding: '12px', borderRadius: '8px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={getImage(item)} alt={item.title} style={{ width: '70px', height: '70px', objectFit: 'contain' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{item.title}</h4>
                  <p style={{ color: '#2874f0', fontWeight: 'bold' }}>₹{item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item._id)} style={{ background: '#ff4444', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '5px' }}>Remove</button>
              </div>
            ))}
            <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
              <h3>Total: ₹{totalPrice}</h3>
              <button onClick={() => { alert('Order Placed! Total ₹' + totalPrice); clearCart(); setPage('home'); }} style={{ width: '100%', padding: '12px', background: '#fb641b', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold' }}>Place Order</button>
              <button onClick={clearCart} style={{ width: '100%', padding: '10px', background: '#eee', color: '#000', border: 'none', borderRadius: '5px', marginTop: '10px' }}>Clear Cart</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial', background: '#f1f3f6', minHeight: '100vh', color: '#000' }}>
      <div style={{ background: '#2874f0', color: '#fff', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>StyleKart 🛍️</h2>
        <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '35%', padding: '9px', borderRadius: '5px', border: 'none', color: '#000', background: '#fff' }} />
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setPage('cart')} style={{ padding: '9px 15px', background: '#ff9f00', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Cart ({cart.length}) 🛒</button>
          <button onClick={() => setPage('seller')} style={{ padding: '9px 15px', background: '#fff', color: '#2874f0', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Seller Login</button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px', padding: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['All', 'Mobiles', 'Electronics', 'Fashion', 'Shoes', 'Home', 'Kitchen', 'Beauty', 'Sports'].map(c => (
          <button key={c} onClick={() => setCategory(c)} style={{ padding: '7px 14px', borderRadius: '20px', border: '1px solid #2874f0', background: category === c ? '#2874f0' : '#fff', color: category === c ? '#fff' : '#000', cursor: 'pointer' }}>{c}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '15px', padding: '15px' }}>
        {filtered.map(p => (
          <div key={p._id} style={{ background: '#fff', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
            <img src={getImage(p)} alt={p.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=No+Image'; }} style={{ width: '100%', height: '180px', objectFit: 'contain' }} />
            <h3 style={{ color: '#000', fontSize: '16px' }}>{p.title}</h3>
            <p style={{ color: '#2874f0', fontWeight: 'bold', fontSize: '18px' }}>₹{p.price}</p>
            <p style={{ color: '#555', fontSize: '13px' }}>{p.category} • Stock: {p.stock}</p>
            <button onClick={() => addToCart(p)} style={{ background: '#ff9f00', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: '5px', cursor: 'pointer' }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;