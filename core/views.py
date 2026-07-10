from django.shortcuts import render, get_object_or_404
from .models import NewsArticle, Category

def home(request):
    featured = NewsArticle.objects.filter(is_featured=True)[:3]
    return render(request, 'core/home.html', {'featured': featured})

def about(request):
    return render(request, 'core/about.html')

def portfolio(request):
    articles = NewsArticle.objects.all()
    categories = Category.objects.all()
    return render(request, 'core/portfolio.html', {'articles': articles, 'categories': categories})

def article_detail(request, slug):
    article = get_object_or_404(NewsArticle, slug=slug)
    return render(request, 'core/article_detail.html', {'article': article})

def contact(request):
    return render(request, 'core/contact.html')
