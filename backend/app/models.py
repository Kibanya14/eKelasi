from datetime import datetime
from app import db
from werkzeug.security import generate_password_hash, check_password_hash

class School(db.Model):
    __tablename__ = 'schools'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(128), nullable=False)
    sigle = db.Column(db.String(32))
    slug = db.Column(db.String(64), unique=True, index=True)
    license_number = db.Column(db.String(64))
    school_type = db.Column(db.String(64))
    province = db.Column(db.String(64))
    city = db.Column(db.String(64))
    commune = db.Column(db.String(64))
    address = db.Column(db.Text)
    gps_coordinates = db.Column(db.String(128))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(120))
    website = db.Column(db.String(128))
    logo_url = db.Column(db.String(256))
    description = db.Column(db.Text)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    users = db.relationship('User', backref='school', lazy='dynamic')
    academic_years = db.relationship('AcademicYear', backref='school', lazy='dynamic')
    sections = db.relationship('Section', backref='school', lazy='dynamic')
    fee_types = db.relationship('FeeType', backref='school', lazy='dynamic')

    def __repr__(self):
        return f'<School {self.name}>'

class Role(db.Model):
    __tablename__ = 'roles'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(64), unique=True)
    users = db.relationship('User', backref='role', lazy='dynamic')

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(128), nullable=False)
    email = db.Column(db.String(120), unique=True, index=True, nullable=False)
    phone = db.Column(db.String(20), unique=True, index=True)
    password_hash = db.Column(db.String(128))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    school_id = db.Column(db.Integer, db.ForeignKey('schools.id'), nullable=True)
    role_id = db.Column(db.Integer, db.ForeignKey('roles.id'), nullable=False)

    student_profile = db.relationship('Student', backref='user', uselist=False)
    parent_profile = db.relationship('Parent', backref='user', uselist=False)
    staff_profile = db.relationship('StaffProfile', backref='user', uselist=False)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class AcademicYear(db.Model):
    __tablename__ = 'academic_years'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(32), nullable=False)
    is_current = db.Column(db.Boolean, default=False)
    school_id = db.Column(db.Integer, db.ForeignKey('schools.id'), nullable=False)

class Section(db.Model):
    __tablename__ = 'sections'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(64), nullable=False)
    school_id = db.Column(db.Integer, db.ForeignKey('schools.id'), nullable=False)
    options = db.relationship('Option', backref='section', lazy='dynamic')

class Option(db.Model):
    __tablename__ = 'options'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(64), nullable=False)
    section_id = db.Column(db.Integer, db.ForeignKey('sections.id'), nullable=False)
    levels = db.relationship('Level', backref='option', lazy='dynamic')

class Level(db.Model):
    __tablename__ = 'levels'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(32), nullable=False)
    option_id = db.Column(db.Integer, db.ForeignKey('options.id'), nullable=False)
    classrooms = db.relationship('ClassRoom', backref='level', lazy='dynamic')

class ClassRoom(db.Model):
    __tablename__ = 'classrooms'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(32), nullable=False)
    level_id = db.Column(db.Integer, db.ForeignKey('levels.id'), nullable=False)
    students = db.relationship('Student', backref='classroom', lazy='dynamic')

class Student(db.Model):
    __tablename__ = 'students'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    matricule = db.Column(db.String(64), unique=True)
    gender = db.Column(db.String(10))
    classroom_id = db.Column(db.Integer, db.ForeignKey('classrooms.id'))
    parent_id = db.Column(db.Integer, db.ForeignKey('parents.id'))
    payments = db.relationship('Payment', backref='student', lazy='dynamic')

class Parent(db.Model):
    __tablename__ = 'parents'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    students = db.relationship('Student', backref='parent', lazy='dynamic')

class StaffProfile(db.Model):
    __tablename__ = 'staff_profiles'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    job_title = db.Column(db.String(128))
    salary = db.Column(db.Float)

# FINANCIAL MODULE MODELS
class FeeType(db.Model):
    __tablename__ = 'fee_types'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(64), nullable=False) # e.g., Frais Scolaires, Inscription, Examens
    amount = db.Column(db.Float, nullable=False)
    currency = db.Column(db.String(10), default='USD')
    school_id = db.Column(db.Integer, db.ForeignKey('schools.id'), nullable=False)
    payments = db.relationship('Payment', backref='fee_type', lazy='dynamic')

class Payment(db.Model):
    __tablename__ = 'payments'
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('students.id'), nullable=False)
    fee_type_id = db.Column(db.Integer, db.ForeignKey('fee_types.id'), nullable=False)
    amount_paid = db.Column(db.Float, nullable=False)
    date_paid = db.Column(db.DateTime, default=datetime.utcnow)
    payment_method = db.Column(db.String(32)) # Cash, M-Pesa, Airtel Money, Orange Money
    reference_number = db.Column(db.String(128), unique=True)
    received_by_id = db.Column(db.Integer, db.ForeignKey('users.id')) # Cashier/Comptable

    received_by = db.relationship('User', foreign_keys=[received_by_id])
