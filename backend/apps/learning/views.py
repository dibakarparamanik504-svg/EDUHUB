from datetime import datetime, timezone
from bson import ObjectId
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from apps.core.db import get_db
from apps.core.responses import success, failure

def serialize(doc):
    doc['id'] = str(doc.pop('_id'))
    doc['user_id'] = str(doc['user_id'])
    return doc

class TaskListCreateView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        docs = [serialize(x) for x in get_db().tasks.find({'user_id': ObjectId(request.user.id)}).sort('created_at', -1).limit(100)]
        return success(docs)
    def post(self, request):
        title = str(request.data.get('title', '')).strip()
        if not title or len(title) > 160:
            return failure('Task title is required and must be under 160 characters.', 'VALIDATION_ERROR')
        doc = {'user_id': ObjectId(request.user.id), 'title': title, 'description': str(request.data.get('description', ''))[:1000], 'completed': False, 'created_at': datetime.now(timezone.utc)}
        result = get_db().tasks.insert_one(doc)
        doc['_id'] = result.inserted_id
        return success(serialize(doc), 'Task created', 201)

class TaskDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def patch(self, request, task_id):
        if not ObjectId.is_valid(task_id): return failure('Task not found.', 'NOT_FOUND', status=404)
        updates = {}
        if 'completed' in request.data: updates['completed'] = bool(request.data['completed'])
        if 'title' in request.data:
            title = str(request.data['title']).strip()
            if not title or len(title) > 160: return failure('Invalid task title.', 'VALIDATION_ERROR')
            updates['title'] = title
        result = get_db().tasks.find_one_and_update({'_id': ObjectId(task_id), 'user_id': ObjectId(request.user.id)}, {'$set': updates}, return_document=True)
        if not result: return failure('Task not found.', 'NOT_FOUND', status=404)
        return success(serialize(result), 'Task updated')
    def delete(self, request, task_id):
        if not ObjectId.is_valid(task_id): return failure('Task not found.', 'NOT_FOUND', status=404)
        result = get_db().tasks.delete_one({'_id': ObjectId(task_id), 'user_id': ObjectId(request.user.id)})
        if not result.deleted_count: return failure('Task not found.', 'NOT_FOUND', status=404)
        return success({}, 'Task deleted')
