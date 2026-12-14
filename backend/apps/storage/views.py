import os, uuid
import boto3
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from apps.core.responses import success, failure

ALLOWED_TYPES = {'application/pdf', 'image/png', 'image/jpeg', 'text/plain'}
MAX_BYTES = 10 * 1024 * 1024

class PresignedUploadView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        content_type = str(request.data.get('content_type', ''))
        size = request.data.get('size')
        if content_type not in ALLOWED_TYPES or not isinstance(size, int) or size < 1 or size > MAX_BYTES:
            return failure('Allowed: PDF, PNG, JPG or TXT up to 10 MB.', 'INVALID_FILE')
        required = ['S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY']
        if not all(os.getenv(x) for x in required):
            return failure('Cloud object storage is not configured.', 'STORAGE_NOT_CONFIGURED', status=503)
        try:
            client = boto3.client('s3', endpoint_url=os.getenv('S3_ENDPOINT_URL') or None, region_name=os.getenv('S3_REGION', 'auto'), aws_access_key_id=os.getenv('S3_ACCESS_KEY_ID'), aws_secret_access_key=os.getenv('S3_SECRET_ACCESS_KEY'))
            ext = {'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg', 'text/plain': 'txt'}[content_type]
            key = f"users/{request.user.id}/{uuid.uuid4().hex}.{ext}"
            url = client.generate_presigned_url('put_object', Params={'Bucket': os.getenv('S3_BUCKET'), 'Key': key, 'ContentType': content_type}, ExpiresIn=300)
            return success({'upload_url': url, 'object_key': key, 'expires_in': 300, 'required_headers': {'Content-Type': content_type}}, 'Upload URL created')
        except Exception:
            return failure('Could not create a cloud upload URL. Check storage configuration.', 'STORAGE_PROVIDER_ERROR', status=502)
