from sqlalchemy import Column, String, DateTime, Numeric, ForeignKey, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from ..database import Base

class Donation(Base):
    __tablename__ = "donations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"))
    cause_id = Column(UUID(as_uuid=True), ForeignKey("causes.id"))
    amount = Column(Numeric(8, 2), nullable=False)
    status = Column(String(20), default="completed")
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class ImpactReport(Base):
    __tablename__ = "impact_reports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"))
    cause_id = Column(UUID(as_uuid=True), ForeignKey("causes.id"))
    period = Column(String(20))
    summary = Column(Text, nullable=False)
    metrics = Column(JSON)
    generated_at = Column(DateTime, default=datetime.utcnow)
