from flask import Blueprint, request, jsonify
from datetime import datetime
from src.models.database_schema import db, ExportLead

export_leads_bp = Blueprint('export_leads', __name__)

@export_leads_bp.route('/export/inquiry', methods=['POST'])
def create_export_inquiry():
    """Create new export/wholesale inquiry"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['company_name', 'contact_person', 'email', 'phone', 'country']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Create export lead
        export_lead = ExportLead(
            company_name=data['company_name'],
            contact_person=data['contact_person'],
            email=data['email'],
            phone=data['phone'],
            country=data['country'],
            business_type=data.get('business_type', ''),
            annual_volume=data.get('annual_volume', ''),
            products_interested=data.get('products_interested', ''),
            message=data.get('message', ''),
            how_did_you_hear=data.get('how_did_you_hear', '')
        )
        
        db.session.add(export_lead)
        db.session.commit()
        
        # TODO: Send email notification to admin
        # TODO: Send confirmation email to customer
        
        return jsonify({
            'success': True,
            'data': export_lead.to_dict(),
            'message': 'Export inquiry submitted successfully. We will contact you within 24 hours.'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@export_leads_bp.route('/export/countries', methods=['GET'])
def get_export_countries():
    """Get list of countries we export to"""
    try:
        countries = [
            'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman',
            'United Kingdom', 'Germany', 'France', 'Netherlands', 'Italy',
            'United States', 'Canada', 'Australia', 'New Zealand',
            'Malaysia', 'Singapore', 'Hong Kong', 'Japan', 'South Korea',
            'India', 'Bangladesh', 'Sri Lanka', 'Nepal', 'Afghanistan',
            'Turkey', 'Egypt', 'Morocco', 'South Africa'
        ]
        
        return jsonify({
            'success': True,
            'data': sorted(countries)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@export_leads_bp.route('/export/requirements', methods=['GET'])
def get_export_requirements():
    """Get export requirements and certifications"""
    try:
        requirements = {
            'certifications': [
                'Halal Certification',
                'Organic Certification',
                'ISO 22000 Food Safety',
                'HACCP Certification',
                'Export License',
                'Health Certificate'
            ],
            'minimum_order_quantities': {
                'Premium Sidr Honey 500g': '100 units',
                'Royal Sidr Honey 1kg': '50 units',
                'Organic Sidr Honey 250g': '200 units',
                'Custom packaging': 'Negotiable'
            },
            'payment_terms': [
                '30% advance, 70% before shipment',
                'Letter of Credit (L/C)',
                'Wire Transfer (T/T)',
                'PayPal for small orders'
            ],
            'shipping_methods': [
                'Air Freight (3-7 days)',
                'Sea Freight (15-30 days)',
                'Express Courier (2-5 days)'
            ]
        }
        
        return jsonify({
            'success': True,
            'data': requirements
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

