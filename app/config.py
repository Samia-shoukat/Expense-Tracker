import os

from dotenv import load_dotenv

# .env file ko parh kar uski values load karta hai
load_dotenv()


class Settings:
    """App ki settings, .env file se parhi gayi."""

    DATABASE_URL: str = os.getenv("DATABASE_URL")


settings = Settings()

if not settings.DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL nahi mila. Check karo ke .env file project ke top level pe hai."
    )