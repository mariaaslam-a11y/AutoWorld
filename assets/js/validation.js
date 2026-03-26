/**
 * AutoWorld Form Validation System
 * Comprehensive form validation for all AutoWorld pages
 */

window.AutoWorldValidation = (function() {
    'use strict';

    // Validation rules
    const validationRules = {
        required: {
            validate: (value) => value && value.trim() !== '',
            message: 'This field is required'
        },
        email: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value);
            },
            message: 'Please enter a valid email address'
        },
        phone: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                // Pakistani phone number validation
                const phoneRegex = /^(\+92|0092|0)?(3[0-9]{2}[0-9]{7})$/;
                const cleanPhone = value.replace(/[\s-]/g, '');
                return phoneRegex.test(cleanPhone);
            },
            message: 'Please enter a valid Pakistani phone number (e.g., 03001234567)'
        },
        cnic: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                // Pakistani CNIC validation (XXXXX-XXXXXXX-X)
                const cnicRegex = /^[0-9]{5}-[0-9]{7}-[0-9]$/;
                const cleanCnic = value.replace(/[\s-]/g, '');
                if (cleanCnic.length === 13) {
                    const formatted = cleanCnic.substring(0, 5) + '-' + cleanCnic.substring(5, 12) + '-' + cleanCnic.substring(12);
                    return cnicRegex.test(formatted);
                }
                return false;
            },
            message: 'Please enter a valid CNIC (XXXXX-XXXXXXX-X)'
        },
        name: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                return value.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(value);
            },
            message: 'Please enter a valid name (at least 2 characters, letters only)'
        },
        address: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                return value.trim().length >= 10;
            },
            message: 'Please enter a complete address (at least 10 characters)'
        },
        password: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                return value.length >= 8;
            },
            message: 'Password must be at least 8 characters long'
        },
        confirmPassword: {
            validate: (value, fieldName, formData) => {
                if (!value) return true; // Optional unless required
                return value === formData.password;
            },
            message: 'Passwords do not match'
        },
        number: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                return !isNaN(value) && parseFloat(value) > 0;
            },
            message: 'Please enter a valid positive number'
        },
        positiveInteger: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const num = parseInt(value);
                return !isNaN(num) && num > 0 && Number.isInteger(num);
            },
            message: 'Please enter a valid positive integer'
        },
        url: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                try {
                    new URL(value);
                    return true;
                } catch {
                    return false;
                }
            },
            message: 'Please enter a valid URL'
        },
        date: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const date = new Date(value);
                return !isNaN(date.getTime());
            },
            message: 'Please enter a valid date'
        },
        futureDate: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const inputDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return inputDate >= today;
            },
            message: 'Please select a future date'
        },
        cardNumber: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const cleanNumber = value.replace(/[\s-]/g, '');
                return /^\d{13,19}$/.test(cleanNumber);
            },
            message: 'Please enter a valid card number (13-19 digits)'
        },
        cardExpiry: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
                if (!expiryRegex.test(value)) return false;
                
                const [month, year] = value.split('/');
                const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
                const now = new Date();
                return expiry > now;
            },
            message: 'Please enter a valid future expiry date (MM/YY)'
        },
        cardCvv: {
            validate: (value) => {
                if (!value) return true; // Optional unless required
                return /^\d{3,4}$/.test(value);
            },
            message: 'Please enter a valid CVV (3-4 digits)'
        }
    };

    // Field configuration for different forms
    const fieldConfigs = {
        booking: {
            customerName: ['required', 'name'],
            customerPhone: ['required', 'phone'],
            customerEmail: ['required', 'email'],
            customerCity: ['required'],
            customerCnic: ['required', 'cnic'],
            customerAddress: ['required', 'address'],
            preferredDate: ['required', 'futureDate'],
            preferredTime: ['required'],
            specialRequirements: [],
            cardNumber: ['cardNumber'],
            cardExpiry: ['cardExpiry'],
            cardCvv: ['cardCvv'],
            cardHolder: ['name'],
            bankName: [],
            bankRef: [],
            downPayment: ['number'],
            loanDuration: ['positiveInteger']
        },
        contact: {
            name: ['required', 'name'],
            email: ['required', 'email'],
            phone: ['phone'],
            subject: ['required'],
            message: ['required']
        },
        login: {
            email: ['required', 'email'],
            password: ['required', 'password']
        },
        register: {
            name: ['required', 'name'],
            email: ['required', 'email'],
            phone: ['required', 'phone'],
            password: ['required', 'password'],
            confirmPassword: ['required', 'confirmPassword']
        },
        finance: {
            car: ['required'],
            bank: ['required'],
            tenure: ['required'],
            insurance: ['number'],
            processingFee: ['number']
        },
        tracking: {
            bookingId: ['required']
        },
        search: {
            query: ['required']
        }
    };

    // Utility functions
    function byId(id) {
        return document.getElementById(id);
    }

    function bySelector(selector) {
        return document.querySelector(selector);
    }

    function bySelectorAll(selector) {
        return document.querySelectorAll(selector);
    }

    // Show validation feedback
    function showFieldError(field, message) {
        removeFieldError(field);
        
        field.classList.add('is-invalid');
        
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        feedback.textContent = message;
        
        field.parentNode.appendChild(feedback);
    }

    function removeFieldError(field) {
        field.classList.remove('is-invalid', 'is-valid');
        const feedback = field.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.remove();
        }
    }

    function showFieldSuccess(field) {
        removeFieldError(field);
        field.classList.add('is-valid');
    }

    // Validate a single field
    function validateField(field, formData = {}) {
        const fieldName = field.name || field.id;
        const value = field.value;
        const formType = field.closest('form')?.dataset?.formType || 'default';
        const rules = fieldConfigs[formType]?.[fieldName] || [];

        // Check if field has custom validation rules
        const customRules = field.dataset.validationRules?.split('|') || [];
        const allRules = [...rules, ...customRules];

        for (const rule of allRules) {
            if (validationRules[rule]) {
                const result = validationRules[rule].validate(value, fieldName, formData);
                if (!result) {
                    showFieldError(field, validationRules[rule].message);
                    return false;
                }
            }
        }

        showFieldSuccess(field);
        return true;
    }

    // Validate entire form
    function validateForm(form) {
        const formType = form.dataset.formType || 'default';
        const fields = form.querySelectorAll('input, select, textarea');
        const formData = {};
        let isValid = true;

        // Collect form data
        fields.forEach(field => {
            if (field.name || field.id) {
                formData[field.name || field.id] = field.value;
            }
        });

        // Validate each field
        fields.forEach(field => {
            if (field.hasAttribute('required') || 
                fieldConfigs[formType]?.[field.name || field.id]?.includes('required')) {
                if (!validateField(field, formData)) {
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    // Format input values
    function formatInput(field) {
        const formatType = field.dataset.format;
        let value = field.value;

        switch (formatType) {
            case 'phone':
                value = value.replace(/[^\d]/g, '');
                if (value.length > 0) {
                    if (value.startsWith('92')) {
                        value = '0' + value.substring(2);
                    }
                    value = value.substring(0, 11);
                }
                break;

            case 'cnic':
                value = value.replace(/[^\d]/g, '');
                if (value.length > 13) {
                    value = value.substring(0, 13);
                }
                if (value.length >= 5) {
                    let formatted = value.substring(0, 5);
                    if (value.length > 5) {
                        formatted += '-' + value.substring(5, 12);
                        if (value.length > 12) {
                            formatted += '-' + value.substring(12);
                        }
                    }
                    value = formatted;
                }
                break;

            case 'cardNumber':
                value = value.replace(/\D/g, '');
                value = value.replace(/(\d{4})/g, '$1 ').trim();
                value = value.substring(0, 19);
                break;

            case 'cardExpiry':
                value = value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
                break;

            case 'cvv':
                value = value.replace(/\D/g, '');
                value = value.substring(0, 4);
                break;

            case 'number':
                value = value.replace(/[^\d.]/g, '');
                break;
        }

        field.value = value;
    }

    // Add real-time validation to form
    function addFormValidation(form) {
        const fields = form.querySelectorAll('input, select, textarea');

        fields.forEach(field => {
            // Real-time validation on blur
            field.addEventListener('blur', function() {
                if (this.value.trim() !== '') {
                    validateField(this);
                }
            });

            // Real-time formatting on input
            field.addEventListener('input', function() {
                formatInput(this);
            });

            // Remove error on focus
            field.addEventListener('focus', function() {
                removeFieldError(this);
            });
        });

        // Form submission validation
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                
                // Scroll to first error
                const firstError = this.querySelector('.is-invalid');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }

                // Show general error message
                showFormError(this, 'Please correct the errors below and try again.');
            }
        });
    }

    // Show form-level messages
    function showFormError(form, message) {
        removeFormMessages(form);
        
        const alert = document.createElement('div');
        alert.className = 'alert alert-danger alert-dismissible fade show';
        alert.innerHTML = `
            <i class="bi bi-exclamation-triangle me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        form.insertBefore(alert, form.firstChild);
        
        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }

    function showFormSuccess(form, message) {
        removeFormMessages(form);
        
        const alert = document.createElement('div');
        alert.className = 'alert alert-success alert-dismissible fade show';
        alert.innerHTML = `
            <i class="bi bi-check-circle me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        form.insertBefore(alert, form.firstChild);
    }

    function removeFormMessages(form) {
        const alerts = form.querySelectorAll('.alert');
        alerts.forEach(alert => alert.remove());
    }

    // Initialize all forms on page
    function init() {
        const forms = document.querySelectorAll('form[data-validation="true"], .needs-validation');
        
        forms.forEach(form => {
            // Add form type if not specified
            if (!form.dataset.formType) {
                // Auto-detect form type based on page or form ID
                const pageName = document.body.dataset.page || window.location.pathname.split('/').pop().replace('.html', '');
                const formId = form.id;
                
                if (formId === 'bookingForm') form.dataset.formType = 'booking';
                else if (formId === 'contactForm') form.dataset.formType = 'contact';
                else if (formId === 'loginForm') form.dataset.formType = 'login';
                else if (formId === 'registerForm') form.dataset.formType = 'register';
                else if (formId === 'trackForm') form.dataset.formType = 'tracking';
                else if (formId === 'searchForm') form.dataset.formType = 'search';
                else if (pageName === 'booking') form.dataset.formType = 'booking';
                else if (pageName === 'contact') form.dataset.formType = 'contact';
                else if (pageName === 'tracking') form.dataset.formType = 'tracking';
                else if (pageName === 'finance') form.dataset.formType = 'finance';
                else form.dataset.formType = 'default';
            }
            
            addFormValidation(form);
        });

        // Add validation attributes to common fields
        addCommonValidationAttributes();
    }

    // Add validation attributes to common fields
    function addCommonValidationAttributes() {
        // Email fields
        document.querySelectorAll('input[type="email"], input[name*="email"]').forEach(field => {
            if (!field.dataset.validationRules) {
                field.dataset.validationRules = 'email';
            }
        });

        // Phone fields
        document.querySelectorAll('input[name*="phone"], input[name*="mobile"], input[type="tel"]').forEach(field => {
            if (!field.dataset.validationRules) {
                field.dataset.validationRules = 'phone';
                field.dataset.format = 'phone';
            }
        });

        // CNIC fields
        document.querySelectorAll('input[name*="cnic"], input[name*="nic"]').forEach(field => {
            if (!field.dataset.validationRules) {
                field.dataset.validationRules = 'cnic';
                field.dataset.format = 'cnic';
            }
        });

        // Card fields
        document.querySelectorAll('input[name*="cardNumber"], input[name*="card"]').forEach(field => {
            field.dataset.format = 'cardNumber';
        });

        document.querySelectorAll('input[name*="expiry"], input[name*="cardExpiry"]').forEach(field => {
            field.dataset.format = 'cardExpiry';
        });

        document.querySelectorAll('input[name*="cvv"], input[name*="cvc"]').forEach(field => {
            field.dataset.format = 'cvv';
        });
    }

    // Public API
    return {
        init: init,
        validateForm: validateForm,
        validateField: validateField,
        showFormError: showFormError,
        showFormSuccess: showFormSuccess,
        addFormValidation: addFormValidation
    };
})();

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.AutoWorldValidation.init();
});
