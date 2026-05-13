import unittest
from flask import Flask
from app.auth import get_tenant_from_host

class TestTenantResolution(unittest.TestCase):
    def setUp(self):
        self.app = Flask(__name__)
        self.app.config['SERVER_NAME'] = 'esperkelasi.com'

    def test_subdomain_extraction(self):
        with self.app.test_request_context(base_url='http://ecole-test.esperkelasi.com'):
            slug = get_tenant_from_host()
            self.assertEqual(slug, 'ecole-test')

    def test_localhost_subdomain(self):
        with self.app.test_request_context(base_url='http://ecole1.localhost:5000'):
            slug = get_tenant_from_host()
            self.assertEqual(slug, 'ecole1')

    def test_no_subdomain(self):
        with self.app.test_request_context(base_url='http://esperkelasi.com'):
            slug = get_tenant_from_host()
            self.assertIsNone(slug)

if __name__ == '__main__':
    unittest.main()
