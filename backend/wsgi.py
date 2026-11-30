"""
WSGI config for backend project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')

application = get_wsgi_application()

# Auto-create admin on startup - fixes Render SQLite issue
try:
    from django.contrib.auth import get_user_model
    User = get_user_model()
    if not User.objects.filter(username='admin3').exists():
        User.objects.create_superuser(
            username='admin3',
            email='admin3@example.com',
            password='Admin99999'
        )
        print("Auto-created superuser admin3")
except Exception as e:
    print(f"Auto-create admin skipped: {e}")
