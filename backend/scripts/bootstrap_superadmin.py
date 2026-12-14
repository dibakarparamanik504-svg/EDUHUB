"""One-time operator script. Never expose this as a public API endpoint.
Run in a trusted cloud shell after configuring backend/.env.
"""
import os
import django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()
from datetime import datetime, timezone
from django.contrib.auth.hashers import make_password
from apps.core.db import get_db

email = os.getenv('BOOTSTRAP_ADMIN_EMAIL', '').strip().lower()
name = os.getenv('BOOTSTRAP_ADMIN_NAME', '').strip()
password = os.getenv('BOOTSTRAP_ADMIN_PASSWORD', '')
if not email or not name or len(password) < 16:
    raise SystemExit('Set BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_NAME and a 16+ character BOOTSTRAP_ADMIN_PASSWORD.')
db = get_db()
if db.users.find_one({'role': 'SUPER_ADMIN'}):
    raise SystemExit('A Super Admin already exists. Refusing to create another with this bootstrap script.')
if db.users.find_one({'email': email}):
    raise SystemExit('This email already exists. Resolve it through a controlled operator process.')
db.users.insert_one({'full_name': name, 'email': email, 'password_hash': make_password(password), 'role': 'SUPER_ADMIN', 'status': 'active', 'email_verified': True, 'created_at': datetime.now(timezone.utc), 'provisioned_by': 'one-time-bootstrap'})
print('Super Admin created. Remove the bootstrap environment variables now.')
