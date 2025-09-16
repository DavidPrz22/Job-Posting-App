from rest_framework import serializers
from api.models import JobOffer, Company, QualificationsForJobOffer, CompanyReviews


class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = ['name', 'symbol']


class QFOFSerializer(serializers.ModelSerializer):
    class Meta:
        model = QualificationsForJobOffer
        fields = ['optional', 'job_offer', 'qualification']


class CompanyReviewsSerializer(serializers.ModelSerializer):
    class Meta:
        fields = "__all__"
        model = CompanyReviews


class JobOfferSerializer(serializers.ModelSerializer):
    company_details = CompanySerializer(source='company', read_only=True)
    job_qualifications = serializers.SerializerMethodField()
    company_reviews = serializers.SerializerMethodField()

    class Meta:
        model = JobOffer
        fields = [
                    'post_title',
                    'time_availability', 
                    'yearly_salary', 
                    'location', 
                    'description', 
                    'created_at',
                    'company_details',
                    'job_qualifications',
                    'company_reviews'
                ]

    def get_job_qualifications(self, obj):
        qualifications = QualificationsForJobOffer.objects.filter(job_offer=obj)
        job_qualifications = []
        for data in qualifications:
            job_qualifications.append({
                'qualification': data.qualification.qualification, 
                'optional': data.optional
            })
        return job_qualifications
    
    def get_company_reviews(self, obj):
        reviews = CompanyReviews.objects.filter(company=obj.company)
        return [data['review'] for data in CompanyReviewsSerializer(reviews, many=True).data][0:4]


class OfferTitlesSerializer(serializers.ModelSerializer):
    company_details = CompanySerializer(source='company', read_only=True)

    class Meta:
        model = JobOffer
        fields = [
                    'id',
                    'post_title',
                    'company_details',
                ]
