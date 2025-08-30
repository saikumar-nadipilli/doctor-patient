# 🏥 DoctorPat - Doctor Patient Appointment System

A modern, responsive React application for managing doctor-patient appointments with role-based access control for patients, doctors, and administrators.

## ✨ Features

### 🔐 Authentication & Roles
- **Patient Login**: Book appointments, view medical history, manage wellness
- **Doctor Login**: View appointments, set availability, manage schedule
- **Admin Login**: Monitor all appointments, manage users, system overview

### 📱 Responsive Design
- Mobile-first approach
- Works on all devices (mobile, tablet, laptop, desktop)
- Modern Material Design UI with custom CSS
- Beautiful gradients and glassmorphism effects

### 🎯 Core Functionality
- **Patient Dashboard**: 
  - Browse available doctors
  - Book appointments
  - View appointment history
  - Track wellness progress
- **Doctor Dashboard**:
  - View patient appointments
  - Set availability calendar
  - Manage schedule
- **Admin Dashboard**:
  - System overview with statistics
  - All appointments monitoring
  - User management

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Open your browser**
   - Navigate to: `http://localhost:3000`
   - The app will automatically reload when you make changes

## 📋 Available Scripts

```bash
# Start development server
npm start

## 🔑 Demo Credentials

### Patient Account
- **Username**: `patient1`
- **Password**: `password123`
- **Role**: Patient

### Doctor Account
- **Username**: `doctor1`
- **Password**: `password123`
- **Role**: Doctor

### Admin Account
- **Username**: `admin1`
- **Password**: `password123`
- **Role**: Admin

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── LandingPage.js     # Home page
│   ├── Login.js           # Authentication
│   ├── PatientDashboard.js # Patient interface
│   ├── DoctorDashboard.js  # Doctor interface
│   └── AdminDashboard.js   # Admin interface
├── App.js                 # Main app component
├── index.js              # Entry point
├── index.css             # Global styles
└── App.css               # App-specific styles
```