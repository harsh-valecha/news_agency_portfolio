import os
import django

# Set the Django settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'news_agency_portfolio.settings')
django.setup()

from core.models import Category, NewsArticle

def seed_data():
    # Clear existing data
    NewsArticle.objects.all().delete()
    Category.objects.all().delete()

    # Create Categories
    politics = Category.objects.create(name="Politics", slug="politics")
    technology = Category.objects.create(name="Technology", slug="technology")
    culture = Category.objects.create(name="Culture", slug="culture")

    # Create Articles
    articles = [
        {
            "title": "The Silent Shift in Urban Architecture",
            "slug": "silent-shift-urban-architecture",
            "content": "Exploring the evolution of cityscapes and the invisible forces shaping our modern urban environments.",
            "image": "https://images.unsplash.com/photo-1486406141763-47e9864f5f87?q=80&w=1000&auto=format&fit=crop",
            "category": culture,
            "is_featured": True,
        },
        {
            "title": "The Quantum Leap: Computing's New Era",
            "slug": "quantum-leap-computing",
            "content": "How quantum computing is poised to revolutionize everything from cryptography to drug discovery.",
            "image": "https://images.unsplash.com/photo-1518770660438-b8e1290a65a6?q=80&w=1000&auto=format&fit=crop",
            "category": technology,
            "is_featured": True,
        },
        {
            "title": "Diplomacy in the Age of Algorithms",
            "slug": "diplomacy-algorithms",
            "content": "The intersection of artificial intelligence and international relations in an increasingly digital world.",
            "image": "https://images.unsplash.com/photo-1529107730131-59777577378b?q=80&w=1000&auto=format&fit=crop",
            "category": politics,
            "is_featured": True,
        },
        {
            "title": "The Lost Art of Slow Journalism",
            "slug": "lost-art-slow-journalism",
            "content": "In an era of 24-hour news cycles, the depth of long-form journalism is more critical than ever.",
            "image": "https://images.unsplash.com/photo-1495020689067-69e7fa4b4341?q=80&w=1000&auto=format&fit=crop",
            "category": culture,
            "is_featured": False,
        },
    ]

    for art in articles:
        NewsArticle.objects.create(**art)

    print("Database seeded successfully with working image links!")

if __name__ == "__main__":
    seed_data()
