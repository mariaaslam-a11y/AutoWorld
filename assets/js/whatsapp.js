/**
 * AutoWorld WhatsApp Integration
 * Provides WhatsApp contact functionality for AutoWorld website
 */

window.AutoWorldWhatsApp = (function() {
    'use strict';

    // WhatsApp API base URL
    const WHATSAPP_API_URL = 'https://wa.me/';

    // Company WhatsApp number from data
    let companyWhatsApp = '+923001234567';

    // Initialize WhatsApp integration
    function init() {
        // Load company WhatsApp number from data
        if (window.AutoWorldData && window.AutoWorldData.companyContact) {
            companyWhatsApp = window.AutoWorldData.companyContact.whatsapp;
        }

        // Create WhatsApp widget
        createWhatsAppWidget();

        // Add WhatsApp buttons to relevant sections
        addWhatsAppButtons();
    }

    // Create floating WhatsApp widget
    function createWhatsAppWidget() {
        // Check if widget already exists
        if (document.getElementById('whatsapp-widget')) {
            return;
        }

        const widget = document.createElement('div');
        widget.id = 'whatsapp-widget';
        widget.innerHTML = `
            <div class="whatsapp-widget">
                <a href="${getWhatsAppURL(companyWhatsApp, 'Hello! I need help with AutoWorld services.')}" 
                   target="_blank" 
                   class="whatsapp-float-btn" 
                   title="Chat with us on WhatsApp">
                    <i class="bi bi-whatsapp"></i>
                </a>
                <div class="whatsapp-tooltip">
                    Chat with us on WhatsApp
                </div>
            </div>
        `;

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .whatsapp-widget {
                position: fixed;
                bottom: 30px;
                right: 30px;
                z-index: 1000;
            }

            .whatsapp-float-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 60px;
                height: 60px;
                background: #25D366;
                color: white;
                border-radius: 50%;
                text-decoration: none;
                box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
                transition: all 0.3s ease;
                font-size: 28px;
            }

            .whatsapp-float-btn:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 30px rgba(37, 211, 102, 0.4);
                color: white;
                text-decoration: none;
            }

            .whatsapp-float-btn i {
                animation: whatsapp-pulse 2s infinite;
            }

            @keyframes whatsapp-pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }

            .whatsapp-tooltip {
                position: absolute;
                bottom: 70px;
                right: 0;
                background: #333;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                white-space: nowrap;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }

            .whatsapp-tooltip::after {
                content: '';
                position: absolute;
                top: 100%;
                right: 20px;
                border: 6px solid transparent;
                border-top-color: #333;
            }

            .whatsapp-widget:hover .whatsapp-tooltip {
                opacity: 1;
                visibility: visible;
            }

            @media (max-width: 768px) {
                .whatsapp-widget {
                    bottom: 20px;
                    right: 20px;
                }

                .whatsapp-float-btn {
                    width: 50px;
                    height: 50px;
                    font-size: 24px;
                }

                .whatsapp-tooltip {
                    display: none;
                }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(widget);
    }

    // Add WhatsApp buttons to relevant sections
    function addWhatsAppButtons() {
        // Add to car detail pages
        addCarWhatsAppButtons();

        // Add to contact page
        addContactWhatsAppButtons();

        // Add to service centers
        addServiceCenterWhatsAppButtons();

        // Add to finance page
        addFinanceWhatsAppButtons();

        // Add to booking confirmation
        addBookingWhatsAppButtons();
    }

    // Add WhatsApp buttons to car detail pages
    function addCarWhatsAppButtons() {
        const carActions = document.querySelector('.car-actions, .vehicle-actions');
        if (!carActions) return;

        // Get current car ID from URL or page
        const carId = getCurrentCarId();
        if (!carId) return;

        const car = window.AutoWorldData.cars.find(c => c.id === carId);
        if (!car || !car.whatsapp) return;

        const whatsappBtn = document.createElement('a');
        whatsappBtn.href = getWhatsAppURL(car.whatsapp, getCarInquiryMessage(car));
        whatsappBtn.target = '_blank';
        whatsappBtn.className = 'btn btn-success whatsapp-btn';
        whatsappBtn.innerHTML = '<i class="bi bi-whatsapp me-2"></i>WhatsApp Dealer';

        carActions.appendChild(whatsappBtn);
    }

    // Add WhatsApp buttons to contact page
    function addContactWhatsAppButtons() {
        const contactSection = document.querySelector('.contact-info, .office-info');
        if (!contactSection) return;

        const whatsappBtn = document.createElement('a');
        whatsappBtn.href = getWhatsAppURL(companyWhatsApp, 'Hello! I have a question about AutoWorld services.');
        whatsappBtn.target = '_blank';
        whatsappBtn.className = 'btn btn-success btn-lg w-100 mb-3 whatsapp-contact-btn';
        whatsappBtn.innerHTML = '<i class="bi bi-whatsapp me-2"></i>Chat on WhatsApp';

        contactSection.appendChild(whatsappBtn);
    }

    // Add WhatsApp buttons to service centers
    function addServiceCenterWhatsAppButtons() {
        const serviceCards = document.querySelectorAll('.service-card, .centre-card');
        serviceCards.forEach((card, index) => {
            const phone = card.querySelector('[data-phone], .phone');
            if (!phone) return;

            const phoneNumber = phone.textContent.trim();
            const whatsappBtn = document.createElement('a');
            whatsappBtn.href = getWhatsAppURL(phoneNumber, 'Hello! I need information about your service center.');
            whatsappBtn.target = '_blank';
            whatsappBtn.className = 'btn btn-success btn-sm whatsapp-service-btn';
            whatsappBtn.innerHTML = '<i class="bi bi-whatsapp me-1"></i>WhatsApp';

            const actions = card.querySelector('.card-actions, .contact-actions');
            if (actions) {
                actions.appendChild(whatsappBtn);
            } else {
                card.appendChild(whatsappBtn);
            }
        });
    }

    // Add WhatsApp buttons to finance page
    function addFinanceWhatsAppButtons() {
        const financeSection = document.querySelector('.finance-calculator, .emi-section');
        if (!financeSection) return;

        const whatsappBtn = document.createElement('a');
        whatsappBtn.href = getWhatsAppURL(companyWhatsApp, 'Hello! I need help with car financing options.');
        whatsappBtn.target = '_blank';
        whatsappBtn.className = 'btn btn-success whatsapp-finance-btn';
        whatsappBtn.innerHTML = '<i class="bi bi-whatsapp me-2"></i>Finance Assistance on WhatsApp';

        financeSection.appendChild(whatsappBtn);
    }

    // Add WhatsApp buttons to booking confirmation
    function addBookingWhatsAppButtons() {
        const bookingSection = document.querySelector('.booking-confirmation, .success-message');
        if (!bookingSection) return;

        const whatsappBtn = document.createElement('a');
        whatsappBtn.href = getWhatsAppURL(companyWhatsApp, 'Hello! I have just made a booking and need assistance.');
        whatsappBtn.target = '_blank';
        whatsappBtn.className = 'btn btn-success whatsapp-booking-btn';
        whatsappBtn.innerHTML = '<i class="bi bi-whatsapp me-2"></i>Get Updates on WhatsApp';

        bookingSection.appendChild(whatsappBtn);
    }

    // Get current car ID from URL or page
    function getCurrentCarId() {
        // Try to get from URL
        const urlPath = window.location.pathname;
        const urlCarId = urlPath.match(/\/(\w+)(?:\.html|\/)?$/);
        if (urlCarId) {
            const carId = urlCarId[1];
            if (window.AutoWorldData.cars.find(c => c.id === carId)) {
                return carId;
            }
        }

        // Try to get from page content
        const carTitle = document.querySelector('h1, .car-title, .vehicle-title');
        if (carTitle) {
            const title = carTitle.textContent.toLowerCase();
            const car = window.AutoWorldData.cars.find(c => 
                title.includes(c.name.toLowerCase())
            );
            if (car) return car.id;
        }

        return null;
    }

    // Generate WhatsApp URL
    function getWhatsAppURL(phone, message) {
        const encodedPhone = phone.replace(/[^\d]/g, '');
        const encodedMessage = encodeURIComponent(message);
        return `${WHATSAPP_API_URL}${encodedPhone}?text=${encodedMessage}`;
    }

    // Generate car inquiry message
    function getCarInquiryMessage(car) {
        return `Hello! I'm interested in the ${car.name} (${car.brand}).\n\nPrice: PKR ${car.price.toLocaleString()}\n\nCould you please provide more information about this vehicle?`;
    }

    // Public API
    return {
        init: init,
        getWhatsAppURL: getWhatsAppURL,
        createWhatsAppWidget: createWhatsAppWidget
    };
})();

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Wait for AutoWorldData to be available
    if (window.AutoWorldData) {
        window.AutoWorldWhatsApp.init();
    } else {
        // If data is not loaded yet, wait a bit and try again
        setTimeout(function() {
            if (window.AutoWorldData) {
                window.AutoWorldWhatsApp.init();
            }
        }, 1000);
    }
});
