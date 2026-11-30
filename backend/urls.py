"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from django.conf import settings
from django.conf.urls.static import static

def home(request):
    html = """
    <html>
    <head>
      <title>My E-Commerce Shop</title>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        *{margin:0;padding:0;box-sizing:border-box;font-family:Arial}
        .header{background:#1e40af;color:white;padding:20px;text-align:center}
        .header h1{font-size:28px}
        .header p{opacity:0.9;margin-top:5px}
        .nav{padding:15px;text-align:center;background:#eff6ff}
        .nav a{background:#2563eb;color:white;padding:10px 16px;text-decoration:none;border-radius:8px;margin:5px;display:inline-block}
        .nav a.green{background:#16a34a}
        .search{max-width:600px;margin:20px auto;padding:0 15px}
        .search input{width:100%;padding:14px;border:2px solid #ddd;border-radius:10px;font-size:16px}
        #products{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:15px;padding:15px;max-width:1000px;margin:auto}
        .card{border:1px solid #eee;border-radius:12px;padding:12px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.08)}
        .card img{width:100%;height:140px;object-fit:cover;border-radius:8px;background:#f3f4f6}
        .card h3{font-size:16px;margin:10px 0 5px}
        .price{color:#16a34a;font-weight:bold;font-size:18px}
        .btn{background:#2563eb;color:white;border:none;padding:9px 12px;border-radius:8px;width:100%;margin-top:10px;cursor:pointer}
        .footer{text-align:center;padding:20px;color:#666}
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🛒 My E-Commerce Shop</h1>
        <p>Best Products • Best Price • Final Year Project</p>
      </div>
      <div class="nav">
        <a href="/admin/">Go to Admin Login</a>
        <a class="green" href="/api/shop/">View Products API</a>
      </div>

      <div class="search">
        <input id="searchBox" onkeyup="filterProducts()" placeholder="🔍 Search products...">
      </div>

      <div id="products"><p style="text-align:center">Loading products...</p></div>
      <div class="footer">Built with Django + Python | Deployed on Render</div>

      <script>
        let allProducts = [];
        async function load(){
          try{
            let res = await fetch('/api/shop/products/');
            let data = await res.json();
            // handle both list and {results: [...]}
            allProducts = Array.isArray(data) ? data : (data.results || data.products || []);
            show(allProducts);
          }catch(e){
            document.getElementById('products').innerHTML = '<p>No products found. Add products in Admin.</p>';
          }
        }
        function show(list){
          if(!list.length){ document.getElementById('products').innerHTML='<p>No products found. Add products in Admin.</p>'; return; }
          document.getElementById('products').innerHTML = list.map(p => `
            <div class="card">
              <img src="${p.image || p.image_url || 'https://via.placeholder.com/200?text=Product'}">
              <h3>${p.name || p.title || 'Product'}</h3>
              <div class="price">₹ ${p.price || '0'}</div>
              <p style="font-size:13px;color:#666">${p.description ? p.description.substring(0,60) : ''}</p>
              <button class="btn">Add to Cart</button>
            </div>
          `).join('');
        }
        function filterProducts(){
          let q = document.getElementById('searchBox').value.toLowerCase();
          show(allProducts.filter(p => (p.name||p.title||'').toLowerCase().includes(q)));
        }
        load();
      </script>
    </body>
    </html>
    """
    return HttpResponse(html)

urlpatterns = [
    path('', home, name='home'),
    path('admin/', admin.site.urls),
    path('api/shop/', include('shop.urls')),
    path('api/accounts/', include('accounts.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)