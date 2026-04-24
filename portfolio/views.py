from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from .models import Project, Skill, ContactMessage
from .forms import ContactForm


def index(request):
    projects = Project.objects.all()
    featured_projects = Project.objects.filter(featured=True)[:6]
    all_projects = Project.objects.all()

    skills_by_category = {}
    for skill in Skill.objects.all():
        cat = skill.get_category_display()
        if cat not in skills_by_category:
            skills_by_category[cat] = []
        skills_by_category[cat].append(skill)

    contact_form = ContactForm()

    context = {
        'projects': all_projects,
        'featured_projects': featured_projects,
        'skills': skills_by_category,
        'contact_form': contact_form,
        'owner': {
            'name': 'AJIT BHAUDAS PATIL',
            'title': 'Software Developer',
            'tagline': 'I build clean, performant software.',
            'bio': (
                "I'm a software developer passionate about crafting elegant solutions "
                "to complex problems. With experience across the full stack, I focus on "
                "writing maintainable, scalable code that makes a real impact. "
                "When I'm not coding, I'm exploring new technologies and open-source projects."
            ),
            'email': 'apatil0018@gmail.com',
            'github': 'https://github.com/apatil0018',
            'linkedin': 'https://linkedin.com/in/ajit-patil-6174a124b',
            'twitter': 'https://twitter.com/yourusername',
            'resume_url': '/static/resume.pdf',
        }
    }
    return render(request, 'portfolio/index.html', context)


@require_POST
def contact(request):
    form = ContactForm(request.POST)
    if form.is_valid():
        msg = form.save()
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({'success': True, 'message': 'Message sent successfully!'})
        messages.success(request, 'Your message has been sent!')
        return redirect('index')
    else:
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({'success': False, 'errors': form.errors}, status=400)
        messages.error(request, 'Please correct the errors below.')
        return redirect('index')
