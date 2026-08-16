from datetime import date as date_type
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.expense import Expense
from app.schemas.expense import ExpenseCreate, ExpenseResponse, ExpenseUpdate

# Router = FastAPI ka Blueprint. Yahi routes ka group hai.
router = APIRouter(prefix="/api/expenses", tags=["Expenses"])


@router.get("/", response_model=List[ExpenseResponse])
def get_expenses(
    db: Session = Depends(get_db),
    category: Optional[str] = Query(None, description="Category se filter"),
    start_date: Optional[date_type] = Query(None, description="Is date se"),
    end_date: Optional[date_type] = Query(None, description="Is date tak"),
):
    """Saare expenses laata hai, optional filters ke saath."""
    query = db.query(Expense)

    if category:
        query = query.filter(Expense.category == category)
    if start_date:
        query = query.filter(Expense.date >= start_date)
    if end_date:
        query = query.filter(Expense.date <= end_date)

    return query.order_by(Expense.date.desc(), Expense.id.desc()).all()


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_expense(expense_id: int, db: Session = Depends(get_db)):
    """Ek expense id se laata hai."""
    expense = db.query(Expense).filter(Expense.id == expense_id).first()

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Expense id {expense_id} nahi mila",
        )
    return expense


@router.post("/", response_model=ExpenseResponse, status_code=status.HTTP_201_CREATED)
def create_expense(payload: ExpenseCreate, db: Session = Depends(get_db)):
    """Naya expense banata hai."""
    data = payload.model_dump()

    # Agar date nahi bheji, aaj ki date lagao
    if data.get("date") is None:
        data["date"] = date_type.today()

    expense = Expense(**data)

    db.add(expense)
    db.commit()
    db.refresh(expense)   # database se id wapas parhta hai

    return expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense(
    expense_id: int, payload: ExpenseUpdate, db: Session = Depends(get_db)
):
    """Maujooda expense update karta hai. Sirf wo fields badalti hain jo bheji gayi hon."""
    expense = db.query(Expense).filter(Expense.id == expense_id).first()

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Expense id {expense_id} nahi mila",
        )

    # exclude_unset=True: sirf wohi fields jo user ne asal mein bheji
    updates = payload.model_dump(exclude_unset=True)

    for field, value in updates.items():
        setattr(expense, field, value)

    db.commit()
    db.refresh(expense)

    return expense


@router.delete("/{expense_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_expense(expense_id: int, db: Session = Depends(get_db)):
    """Expense delete karta hai."""
    expense = db.query(Expense).filter(Expense.id == expense_id).first()

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Expense id {expense_id} nahi mila",
        )

    db.delete(expense)
    db.commit()
    return None