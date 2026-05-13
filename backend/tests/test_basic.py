import unittest
from app import create_app, db
from app.models import User, Role, School
from config import Config

class TestConfig(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'sqlite://'

class BaseTestCase(unittest.TestCase):
    def setUp(self):
        self.app = create_app(TestConfig)
        self.app_context = self.app.app_context()
        self.app_context.push()
        db.create_all()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.app_context.pop()

class ModelTestCase(BaseTestCase):
    def test_password_hashing(self):
        u = User(full_name='Test User', email='test@example.com', role_id=1)
        u.set_password('cat')
        self.assertFalse(u.check_password('dog'))
        self.assertTrue(u.check_password('cat'))

    def test_school_creation(self):
        s = School(name='Test School', slug='test-school')
        db.session.add(s)
        db.session.commit()
        self.assertEqual(School.query.count(), 1)

class AuthTestCase(BaseTestCase):
    def test_registration(self):
        # Create Roles first
        role = Role(name='SCHOOL_ADMIN')
        db.session.add(role)
        db.session.commit()

        response = self.app.test_client().post('/api/register-school', json={
            'school_name': 'My School',
            'admin_name': 'Admin User',
            'admin_email': 'admin@myschool.com',
            'admin_password': 'password123'
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(School.query.count(), 1)
        self.assertEqual(User.query.filter_by(email='admin@myschool.com').count(), 1)

if __name__ == '__main__':
    unittest.main()
