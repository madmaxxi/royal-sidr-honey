from flask import Blueprint, request, jsonify
from datetime import datetime
from src.models.database_schema import db, ContactSubmission

contact_bp = Blueprint('contact', __name__)

@contact_bp.route('/contact', methods=['POST'])
def create_contact_message():
    """Create new contact message"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'email', 'subject', 'message']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Validate email format (basic validation)
        email = data['email']
        if '@' not in email or '.' not in email:
            return jsonify({
                'success': False,
                'error': 'Invalid email format'
            }), 400
        
        # Create contact message
        contact_message = ContactSubmission(
            name=data['name'],
            email=data['email'],
            phone=data.get('phone', ''),
            subject=data['subject'],
            message=data['message'],
            source=data.get('source', 'website')
        )
        
        db.session.add(contact_message)
        db.session.commit()
        
        # TODO: Send email notification to admin
        # TODO: Send confirmation email to customer
        
        return jsonify({
            'success': True,
            'data': contact_message.to_dict(),
            'message': 'Thank you for your message. We will get back to you within 24 hours.'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@contact_bp.route('/contact/info', methods=['GET'])
def get_contact_info():
    """Get contact information"""
    try:
        contact_info = {
            'company': 'Royal Sidr Honey',
            'email': 'royalsidrh@gmail.com',
            'phone': '+92-318-0539694',
            'whatsapp': '+92-318-0539694',
            'address': {
                'country': 'Pakistan',
                'city': 'Karachi',
                'full_address': 'Pakistan'
            },
            'business_hours': {
                'monday_friday': '9:00 AM - 6:00 PM',
                'saturday': '10:00 AM - 4:00 PM',
                'sunday': 'Closed',
                'timezone': 'PKT (Pakistan Standard Time)'
            },
            'social_media': {
                'facebook': 'https://facebook.com/royalsidr',
                'instagram': 'https://instagram.com/royalsidr',
                'twitter': 'https://twitter.com/royalsidr',
                'youtube': 'https://youtube.com/@royalsidr'
            },
            'certifications': [
                'Halal Certified',
                'Organic Certified',
                'ISO 22000',
                'HACCP',
                'Export License'
            ]
        }
        
        return jsonify({
            'success': True,
            'data': contact_info
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@contact_bp.route('/contact/faq', methods=['GET'])
def get_faq():
    """Get frequently asked questions"""
    try:
        faqs = [
            {
                'question': 'What makes Sidr honey different from regular honey?',
                'answer': 'Sidr honey comes from bees that feed exclusively on the nectar of Sidr (Ziziphus) trees. This gives it unique therapeutic properties, a distinctive taste, and higher levels of antioxidants compared to regular honey.',
                'category': 'product'
            },
            {
                'question': 'How can I verify the authenticity of your Sidr honey?',
                'answer': 'Every jar comes with a lab certificate verifying its purity and authenticity. We also provide traceability information showing the exact location and date of harvest.',
                'category': 'quality'
            },
            {
                'question': 'Do you ship internationally?',
                'answer': 'Yes, we ship to over 25 countries worldwide. International orders are carefully packaged to ensure the honey arrives in perfect condition.',
                'category': 'shipping'
            },
            {
                'question': 'What is your return policy?',
                'answer': 'We offer a 30-day money-back guarantee. If you\'re not completely satisfied with your purchase, contact us within 30 days for a full refund.',
                'category': 'policy'
            },
            {
                'question': 'How should I store Sidr honey?',
                'answer': 'Store your Sidr honey in a cool, dry place away from direct sunlight. Keep the lid tightly closed to prevent moisture absorption.',
                'category': 'storage'
            },
            {
                'question': 'What are the health benefits of Sidr honey?',
                'answer': 'Sidr honey offers numerous health benefits including boosting immunity, improving digestive health, supporting heart health, providing natural energy, and having anti-inflammatory properties.',
                'category': 'health'
            }
        ]
        
        return jsonify({
            'success': True,
            'data': faqs
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

