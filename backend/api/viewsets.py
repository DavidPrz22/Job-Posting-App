from api.models import JobOffer, QualificationsForJobOffer
from api.serializers import JobOfferSerializer, QFOFSerializer, OfferTitlesSerializer
from rest_framework import viewsets

# Create your views here.
class JobOfferViewset(viewsets.ModelViewSet):
    queryset = JobOffer.objects.all()
    serializer_class = JobOfferSerializer

class CompanyViewset(viewsets.ModelViewSet):
    queryset = JobOffer.objects.all()
    serializer_class = JobOfferSerializer

class QFOFViewset(viewsets.ModelViewSet):
    queryset = QualificationsForJobOffer.objects.all()
    serializer_class = QFOFSerializer

class OfferTitlesViewset(viewsets.ModelViewSet):
    serializer_class = OfferTitlesSerializer

    def get_queryset(self):
        queryset = JobOffer.objects.all()
        search_term = self.request.query_params.get('search', None)

        if search_term:
            queryset = queryset.filter(post_title__icontains=search_term)

        return queryset