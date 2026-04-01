from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..utils.deps import get_current_user
from ..models.user import User
from ..models.transaction import Transaction
from ..services import transaction_service

router = APIRouter(prefix="/transactions", tags=["transactions"])

@router.post("/sync")
def sync(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return transaction_service.sync_transactions(db, current_user.id)

@router.get("/")
def get_transactions(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Transaction).filter(Transaction.user_id == current_user.id).order_by(Transaction.date.desc()).all()

@router.get("/round-ups")
def get_round_ups(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    transactions = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    total_round_up = sum(tx.round_up_amount for tx in transactions)
    return {"total_round_up": total_round_up}
