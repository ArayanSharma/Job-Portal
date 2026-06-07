from rest_framework import serializers
from django.contrib.auth.hashers import make_password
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


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
            "role",
            "phone",
            "profile_image",
        ]
        extra_kwargs = {
            "password": {"write_only": True},
        }

    def create(self, validated_data):
        password = validated_data.pop("password", None)
        user = User(**validated_data)
        if password:
            user.password = make_password(password)
        else:
            user.set_unusable_password()
        user.save()
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop("password", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance


class CandidateProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="user",
        write_only=True
    )

    class Meta:
        model = CandidateProfile
        fields = [
            "id",
            "user",
            "user_id",
            "title",
            "bio",
            "location",
            "experience_years",
            "resume",
            "linkedin",
            "github",
            "portfolio",
        ]


class CompanySerializer(serializers.ModelSerializer):
    recruiter = UserSerializer(read_only=True)
    recruiter_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="recruiter",
        write_only=True
    )

    class Meta:
        model = Company
        fields = [
            "id",
            "recruiter",
            "recruiter_id",
            "company_name",
            "logo",
            "website",
            "industry",
            "location",
            "description",
            "created_at",
        ]
        read_only_fields = ["created_at"]


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name"]


class JobSerializer(serializers.ModelSerializer):
    company = CompanySerializer(read_only=True)
    company_id = serializers.PrimaryKeyRelatedField(
        queryset=Company.objects.all(),
        source="company",
        write_only=True
    )

    class Meta:
        model = Job
        fields = [
            "id",
            "company",
            "company_id",
            "title",
            "description",
            "salary_min",
            "salary_max",
            "location",
            "experience_required",
            "job_type",
            "vacancies",
            "created_at",
        ]
        read_only_fields = ["created_at"]


class JobSkillSerializer(serializers.ModelSerializer):
    job = JobSerializer(read_only=True)
    job_id = serializers.PrimaryKeyRelatedField(
        queryset=Job.objects.all(),
        source="job",
        write_only=True
    )

    skill = SkillSerializer(read_only=True)
    skill_id = serializers.PrimaryKeyRelatedField(
        queryset=Skill.objects.all(),
        source="skill",
        write_only=True
    )

    class Meta:
        model = JobSkill
        fields = ["id", "job", "job_id", "skill", "skill_id"]


class CandidateSkillSerializer(serializers.ModelSerializer):
    candidate = CandidateProfileSerializer(read_only=True)
    candidate_id = serializers.PrimaryKeyRelatedField(
        queryset=CandidateProfile.objects.all(),
        source="candidate",
        write_only=True
    )

    skill = SkillSerializer(read_only=True)
    skill_id = serializers.PrimaryKeyRelatedField(
        queryset=Skill.objects.all(),
        source="skill",
        write_only=True
    )

    class Meta:
        model = CandidateSkill
        fields = ["id", "candidate", "candidate_id", "skill", "skill_id"]


class EducationSerializer(serializers.ModelSerializer):
    candidate = CandidateProfileSerializer(read_only=True)
    candidate_id = serializers.PrimaryKeyRelatedField(
        queryset=CandidateProfile.objects.all(),
        source="candidate",
        write_only=True
    )

    class Meta:
        model = Education
        fields = [
            "id",
            "candidate",
            "candidate_id",
            "institute_name",
            "degree",
            "field_of_study",
            "start_year",
            "end_year",
        ]


class ExperienceSerializer(serializers.ModelSerializer):
    candidate = CandidateProfileSerializer(read_only=True)
    candidate_id = serializers.PrimaryKeyRelatedField(
        queryset=CandidateProfile.objects.all(),
        source="candidate",
        write_only=True
    )

    class Meta:
        model = Experience
        fields = [
            "id",
            "candidate",
            "candidate_id",
            "company_name",
            "position",
            "start_date",
            "end_date",
            "description",
        ]


class ApplicationSerializer(serializers.ModelSerializer):
    candidate = UserSerializer(read_only=True)
    candidate_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="candidate",
        write_only=True
    )

    job = JobSerializer(read_only=True)
    job_id = serializers.PrimaryKeyRelatedField(
        queryset=Job.objects.all(),
        source="job",
        write_only=True
    )

    class Meta:
        model = Application
        fields = [
            "id",
            "candidate",
            "candidate_id",
            "job",
            "job_id",
            "resume",
            "cover_letter",
            "status",
            "applied_at",
        ]
        read_only_fields = ["applied_at"]


class SavedJobSerializer(serializers.ModelSerializer):
    candidate = UserSerializer(read_only=True)
    candidate_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="candidate",
        write_only=True
    )

    job = JobSerializer(read_only=True)
    job_id = serializers.PrimaryKeyRelatedField(
        queryset=Job.objects.all(),
        source="job",
        write_only=True
    )

    class Meta:
        model = SavedJob
        fields = ["id", "candidate", "candidate_id", "job", "job_id", "saved_at"]
        read_only_fields = ["saved_at"]


class NotificationSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="user",
        write_only=True
    )

    class Meta:
        model = Notification
        fields = ["id", "user", "user_id", "title", "message", "is_read", "created_at"]
        read_only_fields = ["created_at"]