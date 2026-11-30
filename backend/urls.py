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
    <head><title>My E-Commerce Shop</title></head>
    <body style="font-family:Arial; text-align:center; padding:50px;">
        <h1 style="color:#2563eb;">🛒 My E-Commerce Shop</h1>
        <p>Welcome to my Final Year Project</p>
        <br>
        <a href="/admin/" style="background:#2563eb; color:white; padding:12px 20px; text-decoration:none; border-radius:8px;">Go to Admin Login</a>
        <br><br>
        <a href="/api/shop/" style="background:#16a34a; color:white; padding:12px 20px; text-decoration:none; border-radius:8px;">View Products API</a>
        <br><br>
        <p>Built with Django + Python | Deployed on Render</p>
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