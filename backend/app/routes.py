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
        return jsonify({
            "access_token": access_token,
            "user": {
                "id": user.id,
                "email": user.email,
                "role": user.role.name,
                "school_id": user.school_id
            }
        }), 200

    return jsonify({"msg": "Bad email or password"}), 401

@main_bp.route('/api/register-school', methods=['POST'])
def register_school():
    data = request.get_json()

    # School Info
    school_name = data.get('school_name')
    sigle = data.get('sigle')
    school_type = data.get('school_type')
    province = data.get('province')
    city = data.get('city')

    # Admin Info
    admin_name = data.get('admin_name')
    admin_email = data.get('admin_email')
    admin_password = data.get('admin_password')
    admin_phone = data.get('admin_phone')

    if not all([school_name, admin_name, admin_email, admin_password]):
        return jsonify({"msg": "Missing required fields"}), 400

    if User.query.filter_by(email=admin_email).first():
        return jsonify({"msg": "Email already registered"}), 400

    # Create School
    slug = slugify(school_name)
    # Check if slug exists, if so append something
    original_slug = slug
    counter = 1
    while School.query.filter_by(slug=slug).first():
        slug = f"{original_slug}-{counter}"
        counter += 1

    school = School(
        name=school_name,
        sigle=sigle,
        slug=slug,
        school_type=school_type,
        province=province,
        city=city
    )
    db.session.add(school)
    db.session.flush()

    # Roles
    admin_role = Role.query.filter_by(name='SCHOOL_ADMIN').first()
    if not admin_role:
        admin_role = Role(name='SCHOOL_ADMIN')
        db.session.add(admin_role)

    # Pre-create other common roles if they don't exist
    for rname in ['TEACHER', 'STUDENT', 'PARENT', 'COMPTABLE', 'CAISSIER']:
        if not Role.query.filter_by(name=rname).first():
            db.session.add(Role(name=rname))

    db.session.flush()

    # Create Admin User
    admin_user = User(
        full_name=admin_name,
        email=admin_email,
        phone=admin_phone,
        school_id=school.id,
        role=admin_role
    )
    admin_user.set_password(admin_password)
    db.session.add(admin_user)

    db.session.commit()

    return jsonify({
        "msg": "School registered successfully",
        "school": {
            "id": school.id,
            "name": school.name,
            "slug": school.slug,
            "subdomain": f"{school.slug}.esperkelasi.com"
        },
        "admin": {"email": admin_user.email}
    }), 201
