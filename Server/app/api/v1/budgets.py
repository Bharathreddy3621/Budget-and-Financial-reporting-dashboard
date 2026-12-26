from fastapi import APIRouter,Depends,HTTPException
from schemas import Budget
from models import Budget as BudgetModel
from sqlalchemy.orm import Session
from api import get_db


budget_router  = APIRouter()

@budget_router.post("/create")
def create_budget(budget:Budget,db:Session = Depends(get_db)):
    try:
        db.add(BudgetModel(**budget.model_dump()))
        db.commit()
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail={str(e)})   
    return {"message":"Budget created successfully"}

@budget_router.get("/list")
def get_budgets(db:Session = Depends(get_db)):
    budgets = db.query(BudgetModel).all()
    return budgets

@budget_router.get("/{id}")
def get_budget_by_id(id:int,db:Session = Depends(get_db)):
    budget = db.query(BudgetModel).filter(BudgetModel.id == id).first()
    if not budget:
        raise HTTPException(status_code=404,detail="Budget not found")
    return budget

@budget_router.put("/{id}")
def update_budget(id:int,budget:Budget,db:Session = Depends(get_db)):
    existing_budget = db.query(BudgetModel).filter(BudgetModel.id == id).first()
    if not existing_budget:
        raise HTTPException(status_code=404,detail="Budget not found")

    try:
        existing_budget.name = budget.name
        existing_budget.amount = budget.amount
        db.commit()     
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail={str(e)})

    db.commit()
    return {"message":"Budget updated successfully"}

@budget_router.delete("/{id}")
def delete_budget(id:int,db:Session = Depends(get_db)):
    existing_budget = db.query(BudgetModel).filter(BudgetModel.id == id).first()
    if not existing_budget:
        raise HTTPException(status_code=404,detail="Budget not found")

    try:
        db.delete(existing_budget)
        db.commit()     
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail={str(e)})

    return {"message":"Budget deleted successfully"}


