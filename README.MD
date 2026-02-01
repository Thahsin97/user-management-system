# User Management System

A Full Stack User Management System built with React and Django REST Framework.

## Features

- JWT Login Authentication
- Admin and User roles
- Admin can add, edit and delete users
- Search users
- Pagination

## Tech Stack

Frontend:
- React
- Axios

Backend:
- Django
- Django REST Framework
- JWT Authentication

## How to Run

### Backend

cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

### Frontend

cd frontend
npm install
npm start
