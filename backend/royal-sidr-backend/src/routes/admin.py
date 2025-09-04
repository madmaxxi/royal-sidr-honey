from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, create_access_token, get_jwt_identity
from werkzeug.security import check_password_hash, generate_password_hash
from datetime import datetime
from src.models.database_schema import db, User, Product, Order, ExportLead, BlogPost, ContactSubmission

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/login', methods=['POST'])
def admin_login():
    """Admin login"""
    try:
        data = request.get_json()
        
        if not data.get('username') or not data.get('password'):
            return jsonify({
                'success': False,
                'error': 'Username and password are required'
            }), 400
        
        admin = User.query.filter_by(email=data['username'], is_active=True).first()
        
        if not admin or not admin.check_password(data['password']):
            return jsonify({
                'success': False,
                'error': 'Invalid credentials'
            }), 401
        
        # Update last login
        admin.last_login = datetime.utcnow()
        db.session.commit()
        
        # Create access token
        access_token = create_access_token(identity=admin.id)
        
        return jsonify({
            'success': True,
            'data': {
                'access_token': access_token,
                'admin': admin.to_dict()
            },
            'message': 'Login successful'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@admin_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def admin_dashboard():
    """Get admin dashboard statistics"""
    try:
        # Get statistics
        total_products = Product.query.count()
        active_products = Product.query.filter_by(is_active=True).count()
        total_orders = Order.query.count()
        pending_orders = Order.query.filter_by(status='pending').count()
        total_export_leads = ExportLead.query.count()
        unread_messages = ContactSubmission.query.filter_by(is_read=False).count()
        total_blog_posts = BlogPost.query.count()
        published_posts = BlogPost.query.filter_by(is_published=True).count()
        
        # Recent orders
        recent_orders = Order.query.order_by(Order.created_at.desc()).limit(5).all()
        
        # Recent export leads
        recent_leads = ExportLead.query.order_by(ExportLead.created_at.desc()).limit(5).all()
        
        # Recent messages
        recent_messages = ContactSubmission.query.order_by(ContactSubmission.created_at.desc()).limit(5).all()
        
        dashboard_data = {
            'statistics': {
                'products': {
                    'total': total_products,
                    'active': active_products,
                    'inactive': total_products - active_products
                },
                'orders': {
                    'total': total_orders,
                    'pending': pending_orders,
                    'completed': Order.query.filter_by(status='completed').count(),
                    'cancelled': Order.query.filter_by(status='cancelled').count()
                },
                'export_leads': {
                    'total': total_export_leads,
                    'new': ExportLead.query.filter_by(status='new').count(),
                    'contacted': ExportLead.query.filter_by(status='contacted').count()
                },
                'messages': {
                    'total': ContactSubmission.query.count(),
                    'unread': unread_messages,
                    'read': ContactSubmission.query.filter_by(is_read=True).count()
                },
                'blog': {
                    'total': total_blog_posts,
                    'published': published_posts,
                    'draft': total_blog_posts - published_posts
                }
            },
            'recent_activity': {
                'orders': [order.to_dict() for order in recent_orders],
                'export_leads': [lead.to_dict() for lead in recent_leads],
                'messages': [message.to_dict() for message in recent_messages]
            }
        }
        
        return jsonify({
            'success': True,
            'data': dashboard_data
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# Product Management
@admin_bp.route('/products', methods=['GET'])
@jwt_required()
def admin_get_products():
    """Get all products for admin"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        products = Product.query.order_by(Product.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [product.to_dict() for product in products.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': products.total,
                'pages': products.pages
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@admin_bp.route('/products', methods=['POST'])
@jwt_required()
def admin_create_product():
    """Create new product"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['title', 'price', 'description']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Generate slug from title
        import re
        slug = re.sub(r'[^a-zA-Z0-9\s]', '', data['title'].lower())
        slug = re.sub(r'\s+', '-', slug.strip())
        
        # Check if slug exists
        existing_product = Product.query.filter_by(slug=slug).first()
        if existing_product:
            slug = f"{slug}-{datetime.now().strftime('%Y%m%d%H%M%S')}"
        
        product = Product(
            title=data['title'],
            slug=slug,
            description=data['description'],
            price=data['price'],
            compare_price=data.get('compare_price', 0),
            stock_quantity=data.get('stock_quantity', 0),
            sku=data.get('sku', ''),
            weight=data.get('weight', ''),
            dimensions=data.get('dimensions', ''),
            images=data.get('images', []),
            is_featured=data.get('is_featured', False),
            is_active=data.get('is_active', True),
            meta_title=data.get('meta_title', data['title']),
            meta_description=data.get('meta_description', data['description'][:160])
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': product.to_dict(),
            'message': 'Product created successfully'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# Order Management
@admin_bp.route('/orders', methods=['GET'])
@jwt_required()
def admin_get_orders():
    """Get all orders for admin"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        status = request.args.get('status', '')
        
        query = Order.query
        if status:
            query = query.filter_by(status=status)
        
        orders = query.order_by(Order.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [order.to_dict() for order in orders.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': orders.total,
                'pages': orders.pages
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@admin_bp.route('/orders/<int:order_id>/status', methods=['PUT'])
@jwt_required()
def admin_update_order_status(order_id):
    """Update order status"""
    try:
        data = request.get_json()
        
        if 'status' not in data:
            return jsonify({
                'success': False,
                'error': 'Status is required'
            }), 400
        
        order = Order.query.get(order_id)
        if not order:
            return jsonify({
                'success': False,
                'error': 'Order not found'
            }), 404
        
        order.status = data['status']
        order.updated_at = datetime.utcnow()
        
        if 'tracking_number' in data:
            order.tracking_number = data['tracking_number']
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': order.to_dict(),
            'message': 'Order status updated successfully'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# Export Leads Management
@admin_bp.route('/export-leads', methods=['GET'])
@jwt_required()
def admin_get_export_leads():
    """Get all export leads for admin"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        leads = ExportLead.query.order_by(ExportLead.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [lead.to_dict() for lead in leads.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': leads.total,
                'pages': leads.pages
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

