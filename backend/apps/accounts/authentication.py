import os, jwt
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed
from apps.core.db import get_db

class MongoUser:
    is_authenticated = True
    is_anonymous = False
    def __init__(self, document):
        self.id = str(document['_id'])
        self.pk = self.id
        self.email = document['email']
        self.role = document['role']
        self.full_name = document.get('full_name', '')
        self.is_active = document.get('status') == 'active'
        self.document = document

class JWTAuthentication(BaseAuthentication):
    def authenticate(self, request):
        header = request.headers.get('Authorization', '')
        if not header:
            return None
        parts = header.split()
        if len(parts) != 2 or parts[0].lower() != 'bearer':
            raise AuthenticationFailed('Invalid authorization header.')
        try:
            payload = jwt.decode(parts[1], os.getenv('JWT_SECRET', os.getenv('DJANGO_SECRET_KEY')), algorithms=['HS256'], issuer='eduhub')
            from bson import ObjectId
            if get_db().revoked_tokens.find_one({'jti': payload.get('jti')}):
                raise AuthenticationFailed('Session has ended. Sign in again.')
            user = get_db().users.find_one({'_id': ObjectId(payload['sub']), 'status': 'active'})
            if not user:
                raise AuthenticationFailed('Account is unavailable.')
            return (MongoUser(user), parts[1])
        except AuthenticationFailed:
            raise
        except Exception:
            raise AuthenticationFailed('Invalid or expired access token.')
