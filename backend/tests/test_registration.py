import unittest
import json
from app import create_app, db
from app.models import School, Role, User
from config import Config

class TestConfig(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SYSTEM_SECRET_CODE = 'test-secret'

class RegistrationTestCase(unittest.TestCase):
    def setUp(self):
        self.app = create_app(TestConfig)
        self.client = self.app.test_client()
        self.app_context = self.app.app_context()
        self.app_context.push()
        db.create_all()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.app_context.pop()

    def test_school_registration(self):
        payload = {
            "school_name": "Test School",
            "sigle": "TS",
            "school_type": "Primaire",
            "province": "Kinshasa",
            "city": "Kinshasa",
            "admin_name": "Admin Test",
            "admin_email": "admin@test.com",
            "admin_password": "password123",
            "admin_phone": "0810000000"
        }
        response = self.client.post('/api/register-school',
                                    data=json.dumps(payload),
                                    content_type='application/json')

        self.assertEqual(response.status_code, 201)
        data = json.loads(response.data)
        self.assertEqual(data['school']['name'], "Test School")
        self.assertEqual(data['school']['slug'], "test-school")

        # Verify DB entry
        school = School.query.filter_by(slug="test-school").first()
        self.assertIsNotNone(school)
        self.assertEqual(school.sigle, "TS")

if __name__ == '__main__':
    unittest.main()
