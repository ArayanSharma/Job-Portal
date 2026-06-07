from django.contrib import admin

from .models import (
    User,
    CandidateProfile,
    Company,
    Job,
    Skill,
    JobSkill,
    CandidateSkill,
    Education,
    Experience,
    Application,
    SavedJob,
    Notification,
)


admin.site.register(User)
admin.site.register(CandidateProfile)
admin.site.register(Company)
admin.site.register(Job)
admin.site.register(Skill)
admin.site.register(JobSkill)
admin.site.register(CandidateSkill)
admin.site.register(Education)
admin.site.register(Experience)
admin.site.register(Application)
admin.site.register(SavedJob)
admin.site.register(Notification)