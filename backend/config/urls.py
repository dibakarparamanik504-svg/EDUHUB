from django.urls import path
from apps.core.views import HealthView
from apps.accounts.views import RegisterView, LoginView, MeView, LogoutView
from apps.learning.views import TaskListCreateView, TaskDetailView
from apps.ai_services.views import AIRequestView
from apps.intelligence.views import SkillGapView, PerformanceInsightView, PerformancePredictionView
from apps.storage.views import PresignedUploadView
urlpatterns = [
    path('api/v1/health/', HealthView.as_view()),
    path('api/v1/auth/register/', RegisterView.as_view()),
    path('api/v1/auth/login/', LoginView.as_view()),
    path('api/v1/auth/me/', MeView.as_view()),
    path('api/v1/auth/logout/', LogoutView.as_view()),
    path('api/v1/learning/tasks/', TaskListCreateView.as_view()),
    path('api/v1/learning/tasks/<str:task_id>/', TaskDetailView.as_view()),
    path('api/v1/ai/generate/', AIRequestView.as_view()),
    path('api/v1/intelligence/skill-gap/', SkillGapView.as_view()),
    path('api/v1/intelligence/performance-insight/', PerformanceInsightView.as_view()),
    path('api/v1/intelligence/performance-prediction/', PerformancePredictionView.as_view()),
    path('api/v1/storage/presigned-upload/', PresignedUploadView.as_view()),
]
