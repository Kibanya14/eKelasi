import click
from flask.cli import with_appcontext
from app import db, create_app
from app.models import User, Role, School
import sys

@click.group()
def cli():
    """Management script for the application."""
    pass

@cli.command('createsuperuser')
@with_appcontext
def createsuperuser():
    """Create a super administrator."""
    full_name = click.prompt('Full Name')
    email = click.prompt('Email')
    phone = click.prompt('Phone')
    password = click.prompt('Password', hide_input=True, confirmation_prompt=True)
    secret_code = click.prompt('System Secret Code', hide_input=True)

    from flask import current_app
    if secret_code != current_app.config.get('SYSTEM_SECRET_CODE'):
        click.echo('Error: Invalid System Secret Code.')
        return

    # Ensure Super Admin role exists
    super_admin_role = Role.query.filter_by(name='SUPER_ADMIN').first()
    if not super_admin_role:
        super_admin_role = Role(name='SUPER_ADMIN')
        db.session.add(super_admin_role)
        db.session.commit()

    # Check if super admin already exists
    if User.query.filter_by(role_id=super_admin_role.id).first():
        click.echo('Error: A Super Admin already exists.')
        return

    user = User(
        full_name=full_name,
        email=email,
        phone=phone,
        role=super_admin_role
    )
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    click.echo('Super Admin created successfully!')

if __name__ == '__main__':
    app = create_app()
    with app.app_context():
        cli()
