from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from ..core.config import settings
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.sg = SendGridAPIClient(api_key=settings.sendgrid_api_key) if settings.sendgrid_api_key else None
    
    async def send_password_reset_email(self, email: str, reset_token: str):
        """Send password reset email"""
        if not self.sg or not settings.sendgrid_api_key:
            logger.warning("SendGrid not configured, skipping email send")
            return
        
        reset_url = f"{settings.cors_origins[0]}/auth/reset-password?token={reset_token}"
        
        message = Mail(
            from_email=settings.from_email,
            to_emails=email,
            subject="Password Reset - SaaS Starter Kit",
            html_content=f"""
            <h2>Password Reset Request</h2>
            <p>You requested a password reset for your SaaS Starter Kit account.</p>
            <p>Click the link below to reset your password:</p>
            <a href="{reset_url}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
                Reset Password
            </a>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request this, please ignore this email.</p>
            """
        )
        
        try:
            response = self.sg.send(message)
            logger.info(f"Password reset email sent to {email}")
            return response
        except Exception as e:
            logger.error(f"Failed to send password reset email: {e}")
            raise
    
    async def send_welcome_email(self, email: str, username: str):
        """Send welcome email to new user"""
        if not self.sg or not settings.sendgrid_api_key:
            logger.warning("SendGrid not configured, skipping email send")
            return
        
        message = Mail(
            from_email=settings.from_email,
            to_emails=email,
            subject="Welcome to SaaS Starter Kit!",
            html_content=f"""
            <h2>Welcome to SaaS Starter Kit, {username}!</h2>
            <p>Thank you for signing up. You're now ready to start building your SaaS application.</p>
            <p>Here's what you can do next:</p>
            <ul>
                <li>Complete your profile setup</li>
                <li>Create your first team</li>
                <li>Explore our features</li>
                <li>Set up billing</li>
            </ul>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Happy building!</p>
            """
        )
        
        try:
            response = self.sg.send(message)
            logger.info(f"Welcome email sent to {email}")
            return response
        except Exception as e:
            logger.error(f"Failed to send welcome email: {e}")
            raise

email_service = EmailService()
