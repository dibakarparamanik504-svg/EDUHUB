from rest_framework.permissions import BasePermission
class IsActiveUser(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_active)
class RoleRequired(BasePermission):
    def has_permission(self, request, view):
        allowed = getattr(view, 'allowed_roles', [])
        return bool(request.user and request.user.is_authenticated and (not allowed or request.user.role in allowed))
