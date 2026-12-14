from rest_framework.response import Response

def success(data=None, message='Request completed', status=200, meta=None):
    return Response({'success': True, 'message': message, 'data': data if data is not None else {}, 'meta': meta or {}}, status=status)

def failure(message='Request failed', code='REQUEST_FAILED', errors=None, status=400):
    return Response({'success': False, 'message': message, 'code': code, 'errors': errors or {}}, status=status)
