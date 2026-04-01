from sqlalchemy import Column, String, DateTime, Numeric, Date, ForeignKey, Boolean, Text
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from ..database import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"))
    plaid_tx_id = Column(String(255), unique=True, nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    round_up_amount = Column(Numeric(6, 2), nullable=False)
    name = Column(String(300))
    category = Column(String(100))
    merchant_name = Column(String(200))
    date = Column(Date, nullable=False)
    synced_at = Column(DateTime, default=datetime.utcnow)

class Cause(Base):
    __tablename__ = "causes"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(200), nullable=False)
    description = Column(Text)
    category = Column(String(50), nullable=False)
    organization = Column(String(200))
    impact_metric = Column(String(100))
    icon_url = Column(Text)
    is_verified = Column(Boolean, default=False)
    total_raised = Column(Numeric(12, 2), default=0)
