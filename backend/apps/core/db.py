import os
from functools import lru_cache
from pymongo import MongoClient

@lru_cache(maxsize=1)
def get_client():
    uri = os.getenv('MONGODB_URI')
    if not uri:
        raise RuntimeError('MONGODB_URI is not configured. Add your MongoDB Atlas connection string to backend/.env.')
    return MongoClient(uri, serverSelectionTimeoutMS=8000, appname='EDUHUB')

def get_db():
    name = os.getenv('MONGODB_DATABASE', 'eduhub')
    return get_client()[name]

def ensure_indexes():
    db = get_db()
    db.users.create_index('email', unique=True)
    db.tasks.create_index([('user_id', 1), ('created_at', -1)])
    db.ai_history.create_index([('user_id', 1), ('created_at', -1)])
