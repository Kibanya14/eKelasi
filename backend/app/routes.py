from flask import Blueprint, jsonify, request
from app import db
from app.models import School, User, Role
from flask_jwt_extended import create_access_token
from slugify import slugify

main_bp = Blueprint('main', __name__)

@main_bp.route('/health')
def health():
    return jsonify({"status": "healthy"})

@main_bp.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if user and user.check_password(password):
        access_token = create_access_token(identity=user.id)
        return jsonify(access_token=access_token), 200

    return jsonify({"msg": "Bad email or password"}), 401

@main_bp.route('/api/register-school', methods=['POST'])
def register_school():
    data = request.get_json()

    # Extract school info
    school_name = data.get('school_name')
    # Extract admin info
    admin_name = data.get('admin_name')
    admin_email = data.get('admin_email')
    admin_password = data.get('admin_password')

    if not all([school_name, admin_name, admin_email, admin_password]):
        return jsonify({"msg": "Missing required fields"}), 400

    if User.query.filter_by(email=admin_email).first():
        return jsonify({"msg": "Email already registered"}), 400

    # Create School
    school = School(
        name=school_name,
        slug=slugify(school_name)
    )
    db.session.add(school)
    db.session.flush() # Get school ID

    # Ensure Admin role exists
    admin_role = Role.query.filter_by(name='SCHOOL_ADMIN').first()
    if not admin_role:
        admin_role = Role(name='SCHOOL_ADMIN')
        db.session.add(admin_role)
        db.session.commit()

    # Create Admin User
    admin_user = User(
        full_name=admin_name,
        email=admin_email,
        school_id=school.id,
        role=admin_role
    )
    admin_user.set_password(admin_password)
    db.session.add(admin_user)

    db.session.commit()

    return jsonify({
        "msg": "School registered successfully",
        "school": {"id": school.id, "name": school.name},
        "admin": {"email": admin_user.email}
    }), 201
