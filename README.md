
# EDUHUB – AI-Powered Education & Career Intelligence Platform

EDUHUB is a cloud-based, AI-powered education and career intelligence platform designed to help students learn, track academic performance, explore career opportunities, prepare for interviews, and manage their educational journey.

The platform combines Artificial Intelligence, Machine Learning, student analytics, and personalized recommendations in one integrated system.

---

## 1. Project Overview

**Project Name:** EDUHUB  
**Project Type:** Full-Stack AI & ML Web Application  
**Architecture:** Cloud-Based Modular Monolith  
**Frontend:** React.js  
**Backend:** Python, Django, Django REST Framework  
**Database:** MongoDB Atlas  
**AI:** Google Gemini API  
**Machine Learning:** Scikit-learn  
**Deployment:** Vercel + Cloud Backend Hosting

### Main Objectives

- Provide personalized learning assistance.
- Analyze student academic performance.
- Predict potential academic risks.
- Recommend courses and career paths.
- Help students prepare resumes and interviews.
- Provide admission and scholarship information.
- Make educational resources accessible through a cloud platform.

---

## 2. Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router
- Axios

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication
- PyMongo

### Database
- MongoDB Atlas

### Artificial Intelligence
- Google Gemini API
- Natural Language Processing
- AI-powered recommendations

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Synthetic Dataset for initial model development
- Model evaluation and prediction

### Cloud Infrastructure
- Vercel – Frontend
- Cloud hosting – Django Backend
- MongoDB Atlas – Database
- Cloud Object Storage – File Storage
- GitHub – Source Code Management

---

## 3. Main Modules

### 3.1 AI Admission Assistant
- Admission guidance
- College and university discovery
- Course recommendations
- Eligibility checker
- Admission deadline tracking
- Document checklist

### 3.2 Smart Student Management
- Student profiles
- Academic records
- Attendance management
- Assignment management
- Examination records
- Student and teacher dashboards

### 3.3 Student Performance Intelligence
- Academic performance analysis
- Performance prediction
- Academic risk detection
- Knowledge gap analysis
- Personalized recovery plans
- Learning progress analytics

### 3.4 AI Learning Lab
- AI notes generator
- PDF summarizer
- Doubt solver
- MCQ generator
- Flashcards
- Adaptive learning
- Personalized study plans
- Multilingual learning assistant

### 3.5 AI Resume & Portfolio
- Resume analyzer
- ATS compatibility analysis
- Skill gap analysis
- Resume improvement suggestions
- Portfolio builder
- Digital skill passport
- Certificate management

### 3.6 AI Career Intelligence
- Career recommendations
- Future skill analysis
- Career path simulator
- Job readiness score
- Job description matching
- Skill assessment
- Project recommendations
- Scholarship and opportunity discovery

### 3.7 AI Interview Lab
- Mock interviews
- Technical interview preparation
- HR interview preparation
- Interview feedback
- Communication assessment

### 3.8 Research & Innovation
- Research paper assistant
- Paper summarization
- Project idea generation
- Research topic recommendations
- Academic resource discovery

### 3.9 Advanced AI Features
- AI voice mentor
- Bengali and multilingual support
- Rural opportunity discovery
- Peer learning recommendations
- Accessibility support
- Student well-being check-ins

---

## 4. User Roles

| Role | Permissions |
|---|---|
| Student | Learning, AI tools, career guidance, academic dashboard |
| Teacher/Mentor | Student guidance, academic monitoring |
| Institution | Student and academic management |
| Super Admin | Platform administration and access control |

Role permissions must be enforced by the backend, not just hidden in the frontend.

---

## 5. Project Architecture

```text
                  STUDENT / TEACHER
                         |
                         v
                 REACT FRONTEND
                    (VERCEL)
                         |
                      HTTPS
                         |
                         v
                DJANGO REST API
                  (CLOUD HOST)
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     MONGODB ATLAS   GEMINI API    ML SERVICES
       Database       AI Engine    Scikit-learn
          |              |              |
          +--------------+--------------+
                         |
                         v
                CLOUD OBJECT STORAGE
```

---

## 6. Machine Learning Dataset

The initial ML development will use synthetically generated student data.

### Dataset Features

- Attendance Percentage
- Assignment Completion Rate
- Study Hours
- Previous Examination Scores
- Learning Progress
- Academic Performance

### Initial ML Tasks

1. Student Performance Classification
2. Academic Risk Detection
3. Performance Prediction
4. Learning Recommendation

**Important:** Synthetic data is for development and demonstration only. It must not be treated as real student evidence or used to claim real-world prediction accuracy.

Before production, models must be trained and validated on appropriate, representative, and lawfully obtained data.

---

## 7. Environment Variables

Never commit API keys, database passwords, or secrets to GitHub.

### Backend `.env`

```env
DJANGO_SECRET_KEY=your_django_secret
DEBUG=False
ALLOWED_HOSTS=your-backend-domain.com

MONGODB_URI=your_mongodb_atlas_uri
MONGODB_DATABASE=eduhub

GEMINI_API_KEY=your_new_gemini_api_key

JWT_SECRET_KEY=your_jwt_secret

CLOUD_STORAGE_ENDPOINT=your_storage_endpoint
CLOUD_STORAGE_BUCKET=your_bucket
CLOUD_STORAGE_ACCESS_KEY=your_access_key
CLOUD_STORAGE_SECRET_KEY=your_secret_key

FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### Frontend `.env`

```env
VITE_API_BASE_URL=https://your-backend-domain.com/api/v1
```

Use the hosting provider's secret manager for production environment variables.

---

## 8. Installation and Development

The production architecture is cloud-based. Local setup is optional for development and testing.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment and install dependencies:

```bash
pip install -r requirements.txt
python manage.py check
python manage.py runserver
```

Configure the required environment variables before starting the backend.

---

## 9. API Endpoints

Base URL:

```text
/api/v1/
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health/` | Health check |
| POST | `/auth/register/` | Registration |
| POST | `/auth/login/` | Login |
| GET | `/auth/me/` | Current user |
| POST | `/auth/logout/` | Logout |
| GET | `/learning/tasks/` | List tasks |
| POST | `/learning/tasks/` | Create task |
| PATCH | `/learning/tasks/{id}/` | Update task |
| DELETE | `/learning/tasks/{id}/` | Delete task |
| POST | `/ai/generate/` | Gemini AI generation |
| POST | `/intelligence/skill-gap/` | Skill gap analysis |
| POST | `/intelligence/performance-insight/` | Performance insights |
| POST | `/intelligence/performance-prediction/` | ML prediction |
| POST | `/storage/presigned-upload/` | Secure file upload URL |

The ML prediction endpoint requires a validated model artifact and production configuration.

---

## 10. Cloud Deployment

### Frontend
Deploy the React application on Vercel.

### Backend
Deploy Django using a cloud application hosting provider.

### Database
Create a MongoDB Atlas cluster and configure network access securely.

### AI
Create a new Gemini API key and configure it as a backend secret.

### Storage
Configure an S3-compatible cloud object storage provider.

### Deployment Checklist

- [ ] GitHub repository created
- [ ] Frontend deployed
- [ ] Backend deployed
- [ ] MongoDB Atlas connected
- [ ] Gemini API connected
- [ ] Cloud storage configured
- [ ] Environment variables configured
- [ ] Authentication tested
- [ ] API integration tested
- [ ] ML model evaluated
- [ ] Security review completed
- [ ] Production monitoring enabled

---

## 11. Security

- JWT authentication
- Role-based access control
- Secure API endpoints
- Environment-based secrets
- Input validation
- File upload validation
- API rate limiting
- Audit logging
- Database backup
- Secure CORS configuration
- Production HTTPS
- AI output validation

Do not expose Gemini API keys in frontend code.

Before handling sensitive student information, complete an independent security review and strengthen token handling, account recovery, access control, and data retention.

---

## 12. Development Roadmap

| Phase | Work |
|---|---|
| Phase 1 | Project foundation and authentication |
| Phase 2 | MongoDB integration |
| Phase 3 | Student and teacher management |
| Phase 4 | AI Learning Lab |
| Phase 5 | ML performance intelligence |
| Phase 6 | Resume and career modules |
| Phase 7 | Admission and scholarship modules |
| Phase 8 | Research and interview modules |
| Phase 9 | Advanced AI features |
| Phase 10 | Testing and production deployment |

---

## 13. Project Status

This repository is a development foundation, not a declaration that every listed module is production-ready.

Implemented foundation:
- React dashboard and navigation
- Basic authentication API
- MongoDB connection layer
- Student task management API
- Centralized Gemini API integration
- Initial intelligence endpoints
- ML training pipeline scaffold
- Cloud storage upload URL scaffold
- Basic CI and deployment configuration

Still requires implementation, configuration, and testing:
- Complete academic management
- Full AI Learning Lab workflows
- Validated ML models
- Resume and career intelligence
- Admission and scholarship data integration
- Interview and research workflows
- Production-grade authentication and security
- Cloud deployment and end-to-end testing

---

## 14. License

Choose and add an appropriate open-source or private project license before public distribution.

---

## EDUHUB

**Learn Better. Discover More. Build Your Future.**
