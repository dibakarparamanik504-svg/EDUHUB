import os
from datetime import datetime, timezone
from bson import ObjectId
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.throttling import UserRateThrottle
from apps.core.db import get_db
from apps.core.responses import success, failure

ALLOWED_TASKS = {'doubt_solver', 'notes_generator', 'pdf_summarizer', 'exam_generator', 'career_guidance', 'learning_path', 'interview_practice', 'research_assistant', 'admission_guidance', 'multilingual_assistant'}
SYSTEM_RULES = "You are EDUHUB, an educational support assistant. Be accurate, age-appropriate and supportive. Do not invent admission deadlines, scholarship eligibility, job-market statistics, citations or official rules. If current official information is needed, say it must be checked against the official source. Explain uncertainty. Do not make medical diagnoses or deterministic dropout predictions."

class AIRequestView(APIView):
    permission_classes = [IsAuthenticated]
    throttle_classes = [UserRateThrottle]
    throttle_scope = 'ai'
    def post(self, request):
        task = str(request.data.get('task', '')).strip()
        prompt = str(request.data.get('prompt', '')).strip()
        language = str(request.data.get('language', 'English'))[:30]
        if task not in ALLOWED_TASKS or not prompt or len(prompt) > 12000:
            return failure('Choose a supported task and provide a prompt under 12,000 characters.', 'VALIDATION_ERROR')
        api_key = os.getenv('GEMINI_API_KEY')
        if not api_key:
            return failure('Gemini is not configured. Add GEMINI_API_KEY to backend environment variables.', 'AI_NOT_CONFIGURED', status=503)
        try:
            from google import genai
            client = genai.Client(api_key=api_key)
            model = os.getenv('GEMINI_MODEL', 'gemini-2.5-flash')
            response = client.models.generate_content(model=model, contents=f'{SYSTEM_RULES}\nRespond in {language}. Task: {task}.\nUser request:\n{prompt}')
            answer = (response.text or '').strip()
            if not answer: return failure('The AI provider returned an empty response.', 'AI_EMPTY_RESPONSE', status=502)
            get_db().ai_history.insert_one({'user_id': ObjectId(request.user.id), 'task': task, 'prompt': prompt[:3000], 'answer': answer[:12000], 'model': model, 'created_at': datetime.now(timezone.utc)})
            return success({'answer': answer, 'task': task, 'model': model, 'disclaimer': 'AI-generated guidance can be incorrect. Verify important information with official sources.'}, 'AI response generated')
        except Exception:
            return failure('The AI service could not complete this request. Check provider configuration and quota.', 'AI_PROVIDER_ERROR', status=502)
