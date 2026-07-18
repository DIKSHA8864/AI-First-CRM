from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey
)

from datetime import datetime

from app.database import Base



# =====================================================
# USER MODEL
# =====================================================


class User(Base):

    __tablename__ = "users"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    name = Column(
        String,
        nullable=False
    )


    email = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )


    password_hash = Column(
        String,
        nullable=False
    )


    role = Column(
        String,
        default="medical_rep"
    )


    status = Column(
        String,
        default="active"
    )


    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )





# =====================================================
# HCP INTERACTION MODEL
# =====================================================


class Interaction(Base):

    __tablename__ = "interactions"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )



    # -------------------------
    # HCP Information
    # -------------------------


    hcp_name = Column(
        String,
        nullable=False
    )


    company = Column(
        String
    )



    # -------------------------
    # Interaction Details
    # -------------------------


    interaction_type = Column(
        String
    )


    notes = Column(
        Text
    )



    # -------------------------
    # AI Generated Analysis
    # -------------------------


    ai_summary = Column(
        Text
    )


    sentiment = Column(
        String
    )


    hcp_interest = Column(
        Text
    )


    product_recommendation = Column(
        Text
    )


    follow_up_action = Column(
        Text
    )



    # -------------------------
    # User Ownership
    # -------------------------


    created_by = Column(
        Integer,
        ForeignKey("users.id")
    )



    # -------------------------
    # Timestamp
    # -------------------------


    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )