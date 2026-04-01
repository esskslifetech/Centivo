from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..utils.deps import get_current_user
from ..models.user import User
from ..models.plaid import PlaidConnection
from ..services import plaid_service

router = APIRouter(prefix="/plaid", tags=["plaid"])

@router.post("/link/token")
def get_link_token(current_user: User = Depends(get_current_user)):
    try:
        return plaid_service.create_link_token(str(current_user.id))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/exchange")
def exchange_token(
    public_token: str, 
    institution_name: str,
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    try:
        res = plaid_service.exchange_public_token(public_token)
        connection = PlaidConnection(
            user_id=current_user.id,
            access_token=res["access_token"],
            item_id=res["item_id"],
            institution_name=institution_name
        )
        db.add(connection)
        db.commit()
        return {"status": "success"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
