from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class BudgetBase(BaseModel):
    year: int = Field(..., ge=2000, le=2100)
    month: int = Field(..., ge=1, le=12, description="1 = January, 12 = December")
    amount: float = Field(..., gt=0)


class BudgetCreate(BudgetBase):
    """Naya budget banane ke liye."""
    pass


class BudgetUpdate(BaseModel):
    """Sirf amount badalne ke liye."""
    amount: float = Field(..., gt=0)


class BudgetResponse(BudgetBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


class BudgetStatus(BaseModel):
    """Dashboard ke liye: budget + kitna kharch hua + kitna percent."""

    year: int
    month: int
    budget_amount: Optional[float] = None
    spent: float
    remaining: Optional[float] = None
    percentage_used: Optional[float] = None
    is_over_budget: bool = False
    is_near_limit: bool = False   # 80% ya usse zyada