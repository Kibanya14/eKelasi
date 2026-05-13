import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY')
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY')
    SYSTEM_SECRET_CODE = os.environ.get('SYSTEM_SECRET_CODE')

    @staticmethod
    def init_app(app):
        # Validate that required configuration variables are set in production
        if not app.debug and not app.testing:
            required_vars = ['SECRET_KEY', 'DATABASE_URL', 'JWT_SECRET_KEY', 'SYSTEM_SECRET_CODE']
            for var in required_vars:
                if not os.environ.get(var):
                    raise RuntimeError(f"Required environment variable {var} is not set.")
