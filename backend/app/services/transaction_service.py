from datetime import datetime, timedelta
from decimal import Decimal
from math import ceil
from sqlalchemy.orm import Session
from .plaid_service import client
from ..models.transaction import Transaction
from ..models.plaid import PlaidConnection
from plaid.model.transactions_get_request import TransactionsGetRequest
from plaid.model.transactions_get_request_options import TransactionsGetRequestOptions

def sync_transactions(db: Session, user_id: str):
    connections = db.query(PlaidConnection).filter(PlaidConnection.user_id == user_id, PlaidConnection.is_active == True).all()
    
    for conn in connections:
        # Fetch last 30 days
        start_date = (datetime.now() - timedelta(days=30)).date()
        end_date = datetime.now().date()
        
        request = TransactionsGetRequest(
            access_token=conn.access_token,
            start_date=start_date,
            end_date=end_date,
            options=TransactionsGetRequestOptions(count=100)
        )
        
        response = client.transactions_get(request)
        transactions = response.to_dict().get("transactions", [])
        
        for tx in transactions:
            # Check if exists
            existing = db.query(Transaction).filter(Transaction.plaid_tx_id == tx["transaction_id"]).first()
            if existing:
                continue
                
            amount = Decimal(str(tx["amount"]))
            # Round up logic: ceil(amount) - amount
            # If amount is 4.32, ceil is 5.00, round_up is 0.68
            # If amount is 5.00, ceil is 5.00, round_up is 0.00
            round_up = Decimal(str(ceil(amount))) - amount
            
            db_tx = Transaction(
                user_id=user_id,
                plaid_tx_id=tx["transaction_id"],
                amount=amount,
                round_up_amount=round_up,
                name=tx.get("name"),
                category=", ".join(tx.get("category", [])),
                merchant_name=tx.get("merchant_name"),
                date=tx["date"]
            )
            db.add(db_tx)
        
        db.commit()
    
    return {"status": "synced"}
