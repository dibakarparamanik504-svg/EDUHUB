from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from apps.core.responses import success, failure

class SkillGapView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        current = request.data.get('current_skills', [])
        target = request.data.get('target_skills', [])
        if not isinstance(current, list) or not isinstance(target, list):
            return failure('current_skills and target_skills must be arrays.', 'VALIDATION_ERROR')
        have = {str(x).strip().lower() for x in current if str(x).strip()}
        missing = [str(x).strip() for x in target if str(x).strip() and str(x).strip().lower() not in have]
        return success({'matched_skills': [x for x in target if str(x).strip().lower() in have], 'skills_to_develop': missing, 'method': 'transparent set comparison', 'is_trained_ml_prediction': False}, 'Skill gap calculated')

class PerformanceInsightView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        scores = request.data.get('scores', [])
        attendance = request.data.get('attendance_percentage')
        if not isinstance(scores, list) or not scores or not all(isinstance(x, (int, float)) and 0 <= x <= 100 for x in scores):
            return failure('Provide one or more assessment scores from 0 to 100.', 'VALIDATION_ERROR')
        avg = round(sum(scores) / len(scores), 1)
        attendance_valid = isinstance(attendance, (int, float)) and 0 <= attendance <= 100
        tips = ['Review topics associated with lower assessment scores.', 'Set a weekly study goal and reassess after the next assessment.']
        if avg < 50: tips.insert(0, 'Consider asking a teacher or mentor for targeted support.')
        if attendance_valid and attendance < 75: tips.append('Review attendance requirements with your institution.')
        return success({'average_score': avg, 'attendance_percentage': attendance if attendance_valid else None, 'support_suggestions': tips, 'method': 'descriptive calculation and rules', 'is_dropout_prediction': False, 'is_trained_ml_prediction': False, 'notice': 'This is not a validated predictive model or a diagnosis of academic risk.'}, 'Learning insight calculated')

class PerformancePredictionView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        import os, io, boto3, joblib
        from apps.core.responses import success, failure
        required = ['S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY', 'ML_PERFORMANCE_MODEL_KEY']
        if not all(os.getenv(key) for key in required):
            return failure('A trained performance model has not been configured in cloud storage.', 'ML_MODEL_NOT_CONFIGURED', status=503)
        features = ['study_hours', 'attendance_percentage', 'assignment_completion', 'previous_score']
        values = {}
        try:
            for key in features:
                value = float(request.data.get(key))
                upper = 24 if key == 'study_hours' else 100
                if value < 0 or value > upper: raise ValueError(key)
                values[key] = value
        except (TypeError, ValueError):
            return failure('Provide study_hours (0–24) and the other three values (0–100).', 'VALIDATION_ERROR')
        try:
            client = boto3.client('s3', endpoint_url=os.getenv('S3_ENDPOINT_URL') or None, region_name=os.getenv('S3_REGION', 'auto'), aws_access_key_id=os.getenv('S3_ACCESS_KEY_ID'), aws_secret_access_key=os.getenv('S3_SECRET_ACCESS_KEY'))
            obj = client.get_object(Bucket=os.getenv('S3_BUCKET'), Key=os.getenv('ML_PERFORMANCE_MODEL_KEY'))
            artifact = joblib.load(io.BytesIO(obj['Body'].read()))
            import pandas as pd
            prediction = float(artifact['pipeline'].predict(pd.DataFrame([values]))[0])
            return success({'predicted_score': round(max(0, min(100, prediction)), 1), 'model_version': artifact.get('version', 'unknown'), 'evaluation': artifact.get('metrics', {}), 'inputs': values, 'notice': 'An estimate from a trained model, not a guarantee or student diagnosis. Review with a teacher.'}, 'Performance estimate generated')
        except Exception:
            return failure('Model inference failed. Verify the cloud model artifact and runtime dependencies.', 'ML_INFERENCE_ERROR', status=503)
