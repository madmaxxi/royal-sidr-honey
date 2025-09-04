from flask import Blueprint, request, jsonify
from src.models.database_schema import db, BlogPost

blog_bp = Blueprint('blog', __name__)

@blog_bp.route('/blog', methods=['GET'])
def get_blog_posts():
    """Get all published blog posts"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        category = request.args.get('category', '')
        
        query = BlogPost.query.filter_by(is_published=True)
        
        if category:
            query = query.filter_by(category=category)
        
        posts = query.order_by(BlogPost.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [post.to_dict() for post in posts.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': posts.total,
                'pages': posts.pages
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@blog_bp.route('/blog/featured', methods=['GET'])
def get_featured_posts():
    """Get featured blog posts"""
    try:
        posts = BlogPost.query.filter_by(
            is_published=True, 
            is_featured=True
        ).order_by(BlogPost.created_at.desc()).limit(3).all()
        
        return jsonify({
            'success': True,
            'data': [post.to_dict() for post in posts]
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@blog_bp.route('/blog/<slug>', methods=['GET'])
def get_blog_post(slug):
    """Get blog post by slug"""
    try:
        post = BlogPost.query.filter_by(slug=slug, is_published=True).first()
        
        if not post:
            return jsonify({
                'success': False,
                'error': 'Blog post not found'
            }), 404
        
        # Increment view count
        post.view_count += 1
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': post.to_dict()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@blog_bp.route('/blog/categories', methods=['GET'])
def get_blog_categories():
    """Get all blog categories"""
    try:
        categories = db.session.query(BlogPost.category).filter(
            BlogPost.is_published == True,
            BlogPost.category != ''
        ).distinct().all()
        
        category_list = [cat[0] for cat in categories if cat[0]]
        
        return jsonify({
            'success': True,
            'data': sorted(category_list)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@blog_bp.route('/blog/search', methods=['GET'])
def search_blog_posts():
    """Search blog posts"""
    try:
        query = request.args.get('q', '')
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        if not query:
            return jsonify({
                'success': False,
                'error': 'Search query is required'
            }), 400
        
        posts = BlogPost.query.filter(
            BlogPost.is_published == True,
            (BlogPost.title.contains(query) | 
             BlogPost.content.contains(query) |
             BlogPost.excerpt.contains(query))
        ).order_by(BlogPost.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [post.to_dict() for post in posts.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': posts.total,
                'pages': posts.pages
            },
            'query': query
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@blog_bp.route('/health-benefits', methods=['GET'])
def get_health_benefits():
    """Get health benefits content"""
    try:
        # Return static health benefits data
        benefits = [
            {
                'title': 'Heart Health',
                'description': 'Rich in antioxidants that support cardiovascular health and help reduce cholesterol levels.',
                'icon': 'heart',
                'details': [
                    'Contains flavonoids that improve heart function',
                    'Helps reduce bad cholesterol (LDL)',
                    'Supports healthy blood pressure',
                    'Rich in potassium for heart rhythm regulation'
                ]
            },
            {
                'title': 'Immune System Boost',
                'description': 'Natural antibacterial and antiviral properties strengthen your immune system naturally.',
                'icon': 'shield',
                'details': [
                    'Contains natural antibiotics',
                    'Rich in vitamin C and antioxidants',
                    'Helps fight infections naturally',
                    'Supports white blood cell production'
                ]
            },
            {
                'title': 'Energy & Vitality',
                'description': 'Natural sugars provide sustained energy without the crash of processed sweeteners.',
                'icon': 'zap',
                'details': [
                    'Natural fructose and glucose for quick energy',
                    'B vitamins support energy metabolism',
                    'No artificial additives or preservatives',
                    'Sustained energy release'
                ]
            },
            {
                'title': 'Digestive Health',
                'description': 'Soothes digestive issues and promotes healthy gut bacteria for better digestion.',
                'icon': 'droplets',
                'details': [
                    'Prebiotic properties support gut health',
                    'Soothes stomach inflammation',
                    'Helps with acid reflux',
                    'Promotes beneficial bacteria growth'
                ]
            },
            {
                'title': 'Anti-Inflammatory',
                'description': 'Natural anti-inflammatory compounds help reduce inflammation throughout the body.',
                'icon': 'leaf',
                'details': [
                    'Contains natural anti-inflammatory compounds',
                    'Helps reduce joint pain and stiffness',
                    'Supports recovery from exercise',
                    'May help with chronic inflammation'
                ]
            },
            {
                'title': 'Mental Clarity',
                'description': 'Supports brain function and cognitive performance with essential nutrients and minerals.',
                'icon': 'brain',
                'details': [
                    'Glucose provides brain fuel',
                    'Antioxidants protect brain cells',
                    'May improve memory and focus',
                    'Supports neurotransmitter production'
                ]
            }
        ]
        
        return jsonify({
            'success': True,
            'data': benefits
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

