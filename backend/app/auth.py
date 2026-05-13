from functools import wraps
from flask import request, jsonify, g
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from app.models import User, School

def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            user = User.query.get(user_id)
            if not user or not user.is_active:
                return jsonify({"msg": "User not found or inactive"}), 401
            g.current_user = user
        except Exception as e:
            return jsonify({"msg": str(e)}), 401
        return f(*args, **kwargs)
    return decorated_function

def school_context_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # Multi-tenancy check: verify user belongs to the school context
        # In a real SaaS, this might also check a X-School-ID header
        school_id = request.headers.get('X-School-ID')
        if not school_id:
            return jsonify({"msg": "Missing school context"}), 400

        if not g.current_user.school_id and g.current_user.role.name != 'SUPER_ADMIN':
            return jsonify({"msg": "User has no school assignment"}), 403

        if g.current_user.role.name != 'SUPER_ADMIN' and str(g.current_user.school_id) != str(school_id):
            return jsonify({"msg": "Access denied to this school"}), 403

        g.school_id = school_id
        return f(*args, **kwargs)
    return decorated_function

def super_admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not g.current_user or g.current_user.role.name != 'SUPER_ADMIN':
            return jsonify({"msg": "Super Admin privileges required"}), 403
        return f(*args, **kwargs)
    return decorated_function
