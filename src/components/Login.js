import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    // Login fields
    email: '',
    password: '',
    role: 'patient',
    
    // Registration fields
    name: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    specialization: ''
  });
  const [errors, setErrors] = useState({});
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVariant, setAlertVariant] = useState('danger');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateLoginForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.role) {
      newErrors.role = 'Please select a role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRegistrationForm = () => {
    const newErrors = {};

    // Common fields
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.role) {
      newErrors.role = 'Please select a role';
    }

    // Patient-specific fields
    if (formData.role === 'patient') {
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      }
      if (!formData.address.trim()) {
        newErrors.address = 'Address is required';
      }
      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = 'Date of birth is required';
      }
      if (!formData.gender) {
        newErrors.gender = 'Gender is required';
      }
    }

    // Doctor-specific fields
    if (formData.role === 'doctor') {
      if (!formData.specialization.trim()) {
        newErrors.specialization = 'Specialization is required';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!validateLoginForm()) {
      return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user with matching credentials
    const user = users.find(u => 
      u.email === formData.email && 
      u.password === formData.password && 
      u.role === formData.role
    );

    if (user) {
      // Success - login user
      onLogin(user, user.role);
      setAlertVariant('success');
      setAlertMessage('Login successful! Redirecting...');
      setShowAlert(true);
      
      // Redirect after short delay
      setTimeout(() => {
        navigate(`/${user.role}`);
      }, 1000);
    } else {
      // Failed login
      setAlertVariant('danger');
      setAlertMessage('Invalid credentials. Please check your email, password, and role selection.');
      setShowAlert(true);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (!validateRegistrationForm()) {
      return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find(u => u.email === formData.email);
    
    if (existingUser) {
      setAlertVariant('danger');
      setAlertMessage('User with this email already exists. Please use a different email.');
      setShowAlert(true);
      return;
    }

    // Create new user based on role
    const newUser = {
      id: `USER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      phone: formData.phone
    };

    // Add role-specific fields
    if (formData.role === 'patient') {
      newUser.address = formData.address;
      newUser.dateOfBirth = formData.dateOfBirth;
      newUser.gender = formData.gender;
    } else if (formData.role === 'doctor') {
      newUser.specialization = formData.specialization;
    }

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    onLogin(newUser, formData.role);
    setAlertVariant('success');
    setAlertMessage('Account created and logged in successfully! Redirecting...');
    setShowAlert(true);
    
    setTimeout(() => {
      navigate(`/${formData.role}`);
    }, 1000);
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setFormData({
      email: '',
      password: '',
      role: 'patient',
      name: '',
      phone: '',
      address: '',
      dateOfBirth: '',
      gender: '',
      specialization: ''
    });
    setErrors({});
    setShowAlert(false);
  };

  const renderLoginForm = () => (
    <form onSubmit={handleLogin}>
      <div className="form-group">
        <label className="form-label">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleInputChange}
          className={`form-select-modern ${errors.role ? 'is-invalid' : ''}`}
        >
          <option value="patient">👤 Patient</option>
          <option value="doctor">👨‍⚕️ Doctor</option>
          <option value="admin">⚙️ Admin</option>
        </select>
        {errors.role && (
          <div className="invalid-feedback">
            {errors.role}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          className={`form-control-modern ${errors.email ? 'is-invalid' : ''}`}
        />
        {errors.email && (
          <div className="invalid-feedback">
            {errors.email}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          className={`form-control-modern ${errors.password ? 'is-invalid' : ''}`}
        />
        {errors.password && (
          <div className="invalid-feedback">
            {errors.password}
          </div>
        )}
      </div>

      <div className="form-actions">
        <button 
          type="submit" 
          className="btn-modern btn-login"
        >
          🔑 Sign In
        </button>
      </div>

      <div className="demo-credentials">
        <p className="demo-title">Demo Credentials:</p>
        <div className="credential-item">
          <strong>Admin:</strong> admin@doctorpat.com / admin123
        </div>
        <div className="credential-item">
          <strong>Doctor:</strong> john.smith@doctor.com / password123
        </div>
        <div className="credential-item">
          <strong>Patient:</strong> Use registration form to create account
        </div>
      </div>
    </form>
  );

  const renderRegistrationForm = () => (
    <form onSubmit={handleRegister}>
      <div className="form-group">
        <label className="form-label">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleInputChange}
          className={`form-select-modern ${errors.role ? 'is-invalid' : ''}`}
        >
          <option value="patient">👤 Patient</option>
          <option value="doctor">👨‍⚕️ Doctor</option>
        </select>
        {errors.role && (
          <div className="invalid-feedback">
            {errors.role}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          className={`form-control-modern ${errors.name ? 'is-invalid' : ''}`}
        />
        {errors.name && (
          <div className="invalid-feedback">
            {errors.name}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          className={`form-control-modern ${errors.email ? 'is-invalid' : ''}`}
        />
        {errors.email && (
          <div className="invalid-feedback">
            {errors.email}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          className={`form-control-modern ${errors.password ? 'is-invalid' : ''}`}
        />
        {errors.password && (
          <div className="invalid-feedback">
            {errors.password}
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Enter your phone number"
          className={`form-control-modern ${errors.phone ? 'is-invalid' : ''}`}
        />
        {errors.phone && (
          <div className="invalid-feedback">
            {errors.phone}
          </div>
        )}
      </div>

      {/* Patient-specific fields */}
      {formData.role === 'patient' && (
        <>
          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter your address"
              className={`form-control-modern ${errors.address ? 'is-invalid' : ''}`}
              rows="3"
            />
            {errors.address && (
              <div className="invalid-feedback">
                {errors.address}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              className={`form-control-modern ${errors.dateOfBirth ? 'is-invalid' : ''}`}
            />
            {errors.dateOfBirth && (
              <div className="invalid-feedback">
                {errors.dateOfBirth}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className={`form-select-modern ${errors.gender ? 'is-invalid' : ''}`}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <div className="invalid-feedback">
                {errors.gender}
              </div>
            )}
          </div>
        </>
      )}

      {/* Doctor-specific fields */}
      {formData.role === 'doctor' && (
        <div className="form-group">
          <label className="form-label">Specialization</label>
          <input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleInputChange}
            placeholder="Enter your specialization"
            className={`form-control-modern ${errors.specialization ? 'is-invalid' : ''}`}
          />
          {errors.specialization && (
            <div className="invalid-feedback">
              {errors.specialization}
            </div>
          )}
        </div>
      )}

      <div className="form-actions">
        <button 
          type="submit" 
          className="btn-modern btn-register"
        >
          ✨ Create Account
        </button>
      </div>
    </form>
  );

  return (
    <div className="main-content">
      <div className="login-container">
        <div className="login-wrapper">
          <div className="login-card card-modern">
            <div className="card-body">
              <div className="login-header">
                <div className="login-icon">
                  {isLoginMode ? '🔐' : '📝'}
                </div>
                <h2 className="login-title">
                  {isLoginMode ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="login-subtitle">
                  {isLoginMode ? 'Sign in to your account' : 'Join us today'}
                </p>
              </div>

              {showAlert && (
                <div className={`alert alert-${alertVariant}`} role="alert">
                  {alertMessage}
                  <button 
                    type="button" 
                    className="alert-close" 
                    onClick={() => setShowAlert(false)}
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
              )}

              {isLoginMode ? renderLoginForm() : renderRegistrationForm()}

              <div className="divider"></div>
              
              <div className="mode-toggle">
                <button 
                  type="button"
                  className="btn-modern btn-toggle"
                  onClick={toggleMode}
                >
                  {isLoginMode ? '📝 Need an account? Register' : '🔐 Already have an account? Sign In'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-container {
          padding: 2rem 1rem;
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-wrapper {
          width: 100%;
          max-width: 500px;
        }

        .login-card {
          border-radius: 24px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .card-body {
          padding: 2rem;
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        
        .login-icon {
          font-size: 3rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }
        
        .login-title {
          color: #1e293b;
          font-weight: 700;
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        
        .login-subtitle {
          color: #64748b;
          font-size: 1rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-label {
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          display: block;
        }
        
        .form-control-modern,
        .form-select-modern {
          width: 100%;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px 16px;
          transition: all 0.3s ease;
          background: #ffffff;
          font-size: 1rem;
        }
        
        .form-control-modern:focus,
        .form-select-modern:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
          outline: none;
        }
        
        .form-control-modern.is-invalid,
        .form-select-modern.is-invalid {
          border-color: #fa709a;
        }
        
        .invalid-feedback {
          color: #fa709a;
          font-size: 0.875rem;
          margin-top: 0.25rem;
        }

        .form-actions {
          margin-bottom: 1.5rem;
        }

        .btn-login,
        .btn-register {
          width: 100%;
          padding: 1rem;
          font-size: 1.1rem;
        }

        .demo-credentials {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .demo-title {
          color: #64748b;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .credential-item {
          color: #64748b;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .divider {
          height: 1px;
          background: #e2e8f0;
          margin: 1.5rem 0;
        }

        .mode-toggle {
          text-align: center;
        }

        .btn-toggle {
          background: transparent;
          border: 2px solid #667eea;
          color: #667eea;
          padding: 0.75rem 1.5rem;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .btn-toggle:hover {
          background: #667eea;
          color: white;
        }
        
        .alert {
          border: none;
          border-radius: 12px;
          padding: 16px 20px;
          margin-bottom: 1.5rem;
          position: relative;
        }
        
        .alert-success {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
        }
        
        .alert-danger {
          background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
          color: white;
        }
        
        .alert-close {
          position: absolute;
          top: 8px;
          right: 12px;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 0;
          line-height: 1;
        }

        @media (max-width: 576px) {
          .login-container {
            padding: 1rem;
          }

          .card-body {
            padding: 1.5rem;
          }

          .login-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Login; 