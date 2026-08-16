from sqlalchemy import Column, Float, Integer, UniqueConstraint

from app.database import Base


class Budget(Base):
    """Ek mahine ka kharch ka limit."""

    __tablename__ = "budgets"

    id = Column(Integer, primary_key=True, index=True)
    year = Column(Integer, nullable=False)
    month = Column(Integer, nullable=False)   # 1 se 12
    amount = Column(Float, nullable=False)

    # Ek saal-mahine ka sirf ek budget ho sakta hai
    __table_args__ = (
        UniqueConstraint("year", "month", name="uq_budget_year_month"),
    )

    def __repr__(self):
        return f"<Budget {self.month}/{self.year}: {self.amount}>"