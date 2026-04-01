from sqlalchemy import Column, String, DateTime, Numeric, ForeignKey, Table
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from ..database import Base

class TeamPool(Base):
    __tablename__ = "team_pools"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(200), nullable=False)
    cause_id = Column(UUID(as_uuid=True), ForeignKey("causes.id"))
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    target_amount = Column(Numeric(10, 2))
    created_at = Column(DateTime, default=datetime.utcnow)

pool_members = Table(
    "pool_members",
    Base.metadata,
    Column("pool_id", UUID(as_uuid=True), ForeignKey("team_pools.id", ondelete="CASCADE"), primary_key=True),
    Column("user_id", UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("joined_at", DateTime, default=datetime.utcnow),
)
