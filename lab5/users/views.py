from django.shortcuts import render, redirect
from .forms import UserForm
from .models import User
from django.contrib.auth.hashers import make_password

def register(request):
    form = UserForm()
    if request.method == 'POST':
        form = UserForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.password = make_password(user.password)
            user.save()
            return redirect('user_list')
    return render(request, 'register.html', {'form': form})



def user_list(request):
    users = User.objects.all()
    return render(request, 'user_list.html', {'users': users})