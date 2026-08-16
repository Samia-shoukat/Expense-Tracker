from calendar import monthrange
from datetime import date as date_type

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.budget import Budget
from app.models.expense import Expense
from app.schemas.budget import (
    BudgetCreate,
    BudgetResponse,
    BudgetStatus,
    BudgetUpdate,
)

router = APIRouter(prefix="/api/budgets", tags=["Budgets"])


@router.get("/", response_model=list[BudgetResponse])
def get_budgets(db: Session = Depends(get_db)):
    """Saare budgets, naye pehle."""
    return db.query(Budget).order_by(Budget.year.desc(), Budget.month.desc()).all()


@router.post("/", response_model=BudgetResponse, status_code=status.HTTP_201_CREATED)
def create_budget(payload: BudgetCreate, db: Session = Depends(get_db)):
    """Naya monthly budget set karta hai."""
    existing = (
        db.query(Budget)
        .filter(Budget.year == payload.year, Budget.month == payload.month)
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"A budget for {payload.month}/{payload.year} already exists",        )

    budget = Budget(**payload.model_dump())
    db.add(budget)
    db.commit()
    db.refresh(budget)
    return budget


@router.put("/{budget_id}", response_model=BudgetResponse)
def update_budget(
    budget_id: int, payload: BudgetUpdate, db: Session = Depends(get_db)
):
    """Budget amount update ."""
    budget = db.query(Budget).filter(Budget.id == budget_id).first()

    if not budget:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Budget id {budget_id} not found",
        )


    budget.amount = payload.amount
    db.commit()
    db.refresh(budget)
    return budget


@router.delete("/{budget_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_budget(budget_id: int, db: Session = Depends(get_db)):
    """Budget delete karta hai."""
    budget = db.query(Budget).filter(Budget.id == budget_id).first()

    if not budget:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Budget id {budget_id} not found",
        )

    db.delete(budget)
    db.commit()
    return None


@router.get("/status/{year}/{month}", response_model=BudgetStatus)
def get_budget_status(year: int, month: int, db: Session = Depends(get_db)):
    """Progress bar ke liye: budget, kharch, aur percentage."""
    if month < 1 or month > 12:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Month must be between 1 and 12",
        )

    # Us mahine ka pehla aur aakhri din
    first_day = date_type(year, month, 1)
    last_day = date_type(year, month, monthrange(year, month)[1])

    # Us mahine ka total kharch — database khud jama karega
    spent = (
        db.query(func.coalesce(func.sum(Expense.amount), 0.0))
        .filter(Expense.date >= first_day, Expense.date <= last_day)
        .scalar()
    )

    budget = (
        db.query(Budget)
        .filter(Budget.year == year, Budget.month == month)
        .first()
    )

    # Budget set hi nahi hai
    if not budget:
        return BudgetStatus(year=year, month=month, spent=spent)

    percentage = (spent / budget.amount) * 100

    return BudgetStatus(
        year=year,
        month=month,
        budget_amount=budget.amount,
        spent=spent,
        remaining=budget.amount - spent,
        percentage_used=round(percentage, 2),
        is_over_budget=percentage > 100,
        is_near_limit=percentage >= 80,
    )