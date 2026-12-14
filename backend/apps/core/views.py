from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from apps.core.responses import success, failure
from apps.core.db import get_client, ensure_indexes

class HealthView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    def get(self, request):
        try:
            get_client().admin.command('ping')
            ensure_indexes()
            return success({'api': 'ok', 'database': 'connected'}, 'EDUHUB API is healthy')
        except Exception as exc:
            return failure('API is running but database is unavailable.', 'DATABASE_UNAVAILABLE', {'detail': str(exc) if request.query_params.get('debug') == '1' else 'Check server configuration.'}, 503)
