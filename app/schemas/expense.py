from datetime import date as date_type
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ExpenseBase(BaseModel):
    """Wo fields jo create aur update dono mein common hain."""

    title: str = Field(..., min_length=1, max_length=100)
    amount: float = Field(..., gt=0, description="Zero se barha hona chahiye")
    category: str = Field(..., min_length=1, max_length=50)
    date: Optional[date_type] = None


class ExpenseCreate(ExpenseBase):
    """Naya expense banate waqt jo data aana chahiye."""
    pass


class ExpenseUpdate(BaseModel):
    """Update ke liye — har field optional hai, sirf jo badalna ho wohi bhejo."""

    title: Optional[str] = Field(None, min_length=1, max_length=100)
    amount: Optional[float] = Field(None, gt=0)
    category: Optional[str] = Field(None, min_length=1, max_length=50)
    date: Optional[date_type] = None


class ExpenseResponse(ExpenseBase):
    """Jo data API wapas bhejegi — isme id bhi hai."""

    id: int

    # SQLAlchemy object ko seedha parhne ki ijazat deta hai
    model_config = ConfigDict(from_attributes=True)