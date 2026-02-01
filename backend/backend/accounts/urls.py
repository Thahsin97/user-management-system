from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, current_user
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import MyTokenObtainPairSerializer

router = DefaultRouter()
router.register("users", UserViewSet)

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

urlpatterns = [
    path('token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),  # JWT login
    path('users/me/', current_user),  # current logged-in user
    path('', include(router.urls)),   # all user CRUD routes
]