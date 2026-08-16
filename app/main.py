from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models import budget, expense  # noqa: F401
from app.routers import budget as budget_router
from app.routers import expense as expense_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expense_router.router)
app.include_router(budget_router.router)


@app.get("/")
def root():
    return {"message": "Expense Tracker API is running"}