from rest_framework.routers import DefaultRouter
from .viewsets import JobOfferViewset, QFOFViewset, OfferTitlesViewset

router = DefaultRouter()
router.register(r'offers', JobOfferViewset, basename='offers')
router.register(r'jobs_qualifications', QFOFViewset, basename='jobs_qualifications')
router.register(r'entries', OfferTitlesViewset,  basename='entries')
urlpatterns = router.urls

