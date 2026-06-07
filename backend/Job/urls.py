from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet,
    CandidateProfileViewSet,
    CompanyViewSet,
    JobViewSet,
    SkillViewSet,
    JobSkillViewSet,
    CandidateSkillViewSet,
    EducationViewSet,
    ExperienceViewSet,
    ApplicationViewSet,
    SavedJobViewSet,
    NotificationViewSet,
)

router = DefaultRouter()

router.register('users', UserViewSet)
router.register('candidate-profiles', CandidateProfileViewSet)
router.register('companies', CompanyViewSet)
router.register('jobs', JobViewSet)
router.register('skills', SkillViewSet)
router.register('job-skills', JobSkillViewSet)
router.register('candidate-skills', CandidateSkillViewSet)
router.register('educations', EducationViewSet)
router.register('experiences', ExperienceViewSet)
router.register('applications', ApplicationViewSet)
router.register('saved-jobs', SavedJobViewSet)
router.register('notifications', NotificationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]