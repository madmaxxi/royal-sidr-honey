from flask import Blueprint, request, jsonify
from datetime import datetime
import uuid
from src.models.database_schema import db, Order, OrderItem, Product

orders_bp = Blueprint('orders', __name__)

def generate_order_number():
    """Generate unique order number"""
    timestamp = datetime.now().strftime('%Y%m%d')
    unique_id = str(uuid.uuid4())[:8].upper()
    return f"RSH-{timestamp}-{unique_id}"

@orders_bp.route('/orders', methods=['POST'])
def create_order():
    """Create new order"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['customer_name', 'customer_email', 'customer_phone', 
                          'shipping_address', 'city', 'items']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Validate items
        if not data['items'] or len(data['items']) == 0:
            return jsonify({
                'success': False,
                'error': 'Order must contain at least one item'
            }), 400
        
        # Calculate total amount and validate products
        total_amount = 0
        order_items = []
        
        for item in data['items']:
            if 'product_id' not in item or 'quantity' not in item:
                return jsonify({
                    'success': False,
                    'error': 'Each item must have product_id and quantity'
                }), 400
            
            product = Product.query.get(item['product_id'])
            if not product or not product.is_active:
                return jsonify({
                    'success': False,
                    'error': f'Product with ID {item["product_id"]} not found'
                }), 404
            
            # Check stock
            if product.stock_quantity < item['quantity']:
                return jsonify({
                    'success': False,
                    'error': f'Insufficient stock for {product.title}'
                }), 400
            
            item_total = product.price * item['quantity']
            total_amount += item_total
            
            order_items.append({
                'product_id': product.id,
                'quantity': item['quantity'],
                'price': product.price
            })
        
        # Create order
        order = Order(
            order_number=generate_order_number(),
            customer_name=data['customer_name'],
            customer_email=data['customer_email'],
            customer_phone=data['customer_phone'],
            shipping_address=data['shipping_address'],
            city=data['city'],
            postal_code=data.get('postal_code', ''),
            total_amount=total_amount,
            payment_method=data.get('payment_method', 'cod'),
            notes=data.get('notes', '')
        )
        
        db.session.add(order)
        db.session.flush()  # Get order ID
        
        # Create order items
        for item_data in order_items:
            order_item = OrderItem(
                order_id=order.id,
                product_id=item_data['product_id'],
                quantity=item_data['quantity'],
                price=item_data['price']
            )
            db.session.add(order_item)
            
            # Update product stock
            product = Product.query.get(item_data['product_id'])
            product.stock_quantity -= item_data['quantity']
        
        db.session.commit()
        
        # TODO: Send email notification
        # TODO: Send SMS notification
        
        return jsonify({
            'success': True,
            'data': order.to_dict(),
            'message': 'Order created successfully'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@orders_bp.route('/orders/<order_number>', methods=['GET'])
def get_order(order_number):
    """Get order by order number"""
    try:
        order = Order.query.filter_by(order_number=order_number).first()
        
        if not order:
            return jsonify({
                'success': False,
                'error': 'Order not found'
            }), 404
        
        return jsonify({
            'success': True,
            'data': order.to_dict()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@orders_bp.route('/orders/<order_number>/status', methods=['GET'])
def get_order_status(order_number):
    """Get order status"""
    try:
        order = Order.query.filter_by(order_number=order_number).first()
        
        if not order:
            return jsonify({
                'success': False,
                'error': 'Order not found'
            }), 404
        
        return jsonify({
            'success': True,
            'data': {
                'order_number': order.order_number,
                'status': order.status,
                'payment_status': order.payment_status,
                'created_at': order.created_at.isoformat() if order.created_at else None,
                'updated_at': order.updated_at.isoformat() if order.updated_at else None
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

