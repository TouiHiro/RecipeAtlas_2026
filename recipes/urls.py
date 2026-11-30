from django.urls import include, path
from . import views
# import map

app_name = 'recipe'

urlpatterns = [
    
    # 共通部分の呼出し
    path("search_tags/", views.search_tags, name="search_tags"),
    path("insert", views.recipe_form, name='recipe_insert'),
    path('list', views.list_view, name="recipe_list"),
    path('map/', include('map.urls')),
    path("search_ingredients/",views.search_ingredients,name="search_ingredients"),
    path("<int:recipe_id>/", views.recipe_detail, name="recipe_detail"),
]
