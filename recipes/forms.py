from django import forms
from .models import Recipe, Process, Tag, Ingredients
from django.forms import inlineformset_factory


class RecipeForm(forms.ModelForm):
    def __init__(self, *args, **kwargs):
        self.user = kwargs.pop("user", None)
        super().__init__(*args, **kwargs)
    class Meta:
        model = Recipe
        
        # モデルのカラムと同じ名前で
        fields = [
            'user',
            'recipe_title',
            'recipe_img',
            'recipe_detail',
            'region',
            'tag'
        ]

        # id: name: でタグの属性を設定
        widgets = {
            'tag': forms.TextInput(attrs={
                'name' : 'tag[]',
                }),
            'recipe_title' : forms.TextInput(attrs={
                'name' : 'recipe_title',
                'required': True
                }),
            'recipe_detail' : forms.Textarea(attrs={
                'id' : 'detail',
                'name' : 'recipe_detail'
            }),
            
            'recipe_img': forms.FileInput(attrs={
                'id': 'file_input',
                'name': 'recipe_img'
            })
        }


class ProcessForm(forms.ModelForm):
    class Meta:
        model = Process
        fields = [
            'process_num',
            'process_detail',
            'process_img'
        ]
        widgets = {
            'process_img' : forms.FileInput(attrs={
                'class' : 'process_img_input',
                'accept' : 'image/*'
            })
        }


RecipeProcessFormSet = inlineformset_factory(
    Recipe,
    Process,
    form=ProcessForm,
    extra=3,
    can_delete=True
)
