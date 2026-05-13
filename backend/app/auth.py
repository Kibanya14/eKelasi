from functools import wraps
from flask import request, jsonify, g, current_app
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from app.models import User, School

def get_tenant_from_host():
    """Extracts school slug from subdomain."""
    host = request.host.split(':')[0] # Remove port if present
    parts = host.split('.')

    # Logic: <slug>.esperkelasi.com or <slug>.localhost
    # If it's just esperkelasi.com or localhost, return None
    if len(parts) > 1:
        # Assuming the main domain has at least 2 parts (esperkelasi.com)
        # and subdomain adds one more.
        # For development on localhost, it might be school.localhost
        if parts[-1] == 'localhost':
            if len(parts) > 1:
                return parts[0]
        else:
            # For production: school.esperkelasi.com
            # parts would be ['school', 'esperkelasi', 'com']
            if len(parts) >= 3:
                return parts[0]
    return None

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
        slug = get_tenant_from_host()
        school = None

        if slug:
            school = School.query.filter_by(slug=slug).first()

        # Fallback to header for API testing/flexibility
        if not school:
            school_id = request.headers.get('X-School-ID')
            if school_id:
                school = School.query.get(school_id)

        if not school:
            return jsonify({"msg": "School context not found"}), 404

        g.current_school = school

        # RBAC Check
        if g.current_user.role.name != 'SUPER_ADMIN':
            if not g.current_user.school_id or g.current_user.school_id != school.id:
                return jsonify({"msg": "Access denied to this school"}), 403

        return f(*args, **kwargs)
    return decorated_function

def super_admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not g.current_user or g.current_user.role.name != 'SUPER_ADMIN':
            return jsonify({"msg": "Super Admin privileges required"}), 403
        return f(*args, **kwargs)
    return decorated_function
