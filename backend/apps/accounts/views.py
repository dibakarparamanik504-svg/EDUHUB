import os, re, jwt, uuid
from datetime import datetime, timedelta, timezone
from bson import ObjectId
from django.contrib.auth.hashers import make_password, check_password
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.throttling import AnonRateThrottle
from apps.core.db import get_db
from apps.core.responses import success, failure

EMAIL_RE = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')

def issue_token(user):
    now = datetime.now(timezone.utc)
    secret = os.getenv('JWT_SECRET', os.getenv('DJANGO_SECRET_KEY'))
    return jwt.encode({'sub': str(user['_id']), 'role': user['role'], 'iat': now, 'exp': now + timedelta(minutes=int(os.getenv('JWT_ACCESS_MINUTES', '30'))), 'iss': 'eduhub', 'jti': str(uuid.uuid4())}, secret, algorithm='HS256')

def public_user(user):
    return {'id': str(user['_id']), 'full_name': user.get('full_name'), 'email': user['email'], 'role': user['role'], 'status': user.get('status', 'active')}

class RegisterView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [AnonRateThrottle]
    def post(self, request):
        data = request.data
        name = str(data.get('full_name', '')).strip()
        email = str(data.get('email', '')).strip().lower()
        password = str(data.get('password', ''))
        role = str(data.get('role', 'STUDENT')).upper()
        if len(name) < 2 or not EMAIL_RE.match(email) or len(password) < 10:
            return failure('Please provide a valid name, email and password (at least 10 characters).', 'VALIDATION_ERROR')
        if role not in ['STUDENT', 'TEACHER']:
            return failure('Public registration is available only for Student and Teacher accounts.', 'ROLE_NOT_ALLOWED', status=403)
        db = get_db()
        if db.users.find_one({'email': email}):
            return failure('Unable to create this account with the supplied details.', 'REGISTRATION_CONFLICT', status=409)
        user = {'full_name': name, 'email': email, 'mobile': str(data.get('mobile', '')).strip(), 'password_hash': make_password(password), 'role': role, 'status': 'active', 'email_verified': False, 'created_at': datetime.now(timezone.utc), 'profile': {'education_level': data.get('education_level', ''), 'institution': data.get('institution', ''), 'course': data.get('course', ''), 'designation': data.get('designation', ''), 'expertise': data.get('expertise', '')}}
        result = db.users.insert_one(user)
        user['_id'] = result.inserted_id
        return success({'user': public_user(user), 'access_token': issue_token(user), 'token_type': 'Bearer'}, 'Account created. Email verification must be configured separately.', 201)

class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [AnonRateThrottle]
    def post(self, request):
        email = str(request.data.get('email', '')).strip().lower()
        password = str(request.data.get('password', ''))
        user = get_db().users.find_one({'email': email}) if email else None
        if not user or user.get('status') != 'active' or not check_password(password, user.get('password_hash', '')):
            return failure('Invalid email or password.', 'INVALID_CREDENTIALS', status=401)
        get_db().users.update_one({'_id': user['_id']}, {'$set': {'last_login_at': datetime.now(timezone.utc)}})
        return success({'user': public_user(user), 'access_token': issue_token(user), 'token_type': 'Bearer'}, 'Signed in successfully')

class MeView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return success(public_user(request.user.document), 'Current account')

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        try:
            payload = jwt.decode(request.auth, os.getenv('JWT_SECRET', os.getenv('DJANGO_SECRET_KEY')), algorithms=['HS256'], issuer='eduhub', options={'verify_exp': False})
            get_db().revoked_tokens.update_one({'jti': payload['jti']}, {'$set': {'jti': payload['jti'], 'expires_at': datetime.fromtimestamp(payload['exp'], timezone.utc)}}, upsert=True)
            return success({}, 'Signed out')
        except Exception:
            return failure('Could not end this session.', 'LOGOUT_FAILED', status=400)
