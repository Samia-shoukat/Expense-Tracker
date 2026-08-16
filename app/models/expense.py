from datetime import date as date_type

from sqlalchemy import Column, Date, Float, Integer, String

from app.database import Base


class Expense(Base):
    """Ek expense record. Ye class hi database ka table ban jayegi."""

    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    amount = Column(Float, nullable=False)
    category = Column(String(50), nullable=False, index=True)
    date = Column(Date, nullable=False, default=date_type.today)

    def __repr__(self):
        return f"<Expense {self.id}: {self.title} - {self.amount}>"