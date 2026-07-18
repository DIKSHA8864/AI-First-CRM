from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, date

from app.database import SessionLocal
from app.models import Interaction



router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)





# ---------------- DATABASE ----------------


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()







# =====================================================
# MAIN DASHBOARD STATS
# =====================================================


@router.get("/stats")
def dashboard_stats(
        db: Session = Depends(get_db)
):


    total_interactions = (
        db.query(Interaction)
        .count()
    )



    today_interactions = (

        db.query(Interaction)

        .filter(

            Interaction.created_at >= datetime.combine(

                date.today(),

                datetime.min.time()

            )

        )

        .count()

    )



    total_hcps = (

        db.query(

            Interaction.hcp_name

        )

        .distinct()

        .count()

    )




    pending_followups = (

        db.query(Interaction)

        .filter(

            Interaction.follow_up_action.isnot(None)

        )

        .count()

    )




    return {


        "total_interactions":
            total_interactions,


        "today_interactions":
            today_interactions,


        "total_hcps":
            total_hcps,


        "pending_followups":
            pending_followups

    }









# =====================================================
# INTERACTION TYPE ANALYTICS
# =====================================================


@router.get("/interaction-types")
def interaction_type_chart(

        db: Session = Depends(get_db)

):


    data = (

        db.query(

            Interaction.interaction_type,

            func.count(
                Interaction.id
            )

        )

        .group_by(

            Interaction.interaction_type

        )

        .all()

    )



    return {


        "labels":
        [
            row[0]
            for row in data
        ],


        "values":
        [
            row[1]
            for row in data
        ]

    }









# =====================================================
# MONTHLY TREND CHART
# =====================================================


@router.get("/monthly-trend")
def monthly_trend(

        db: Session = Depends(get_db)

):


    data = (

        db.query(

            func.date_trunc(
                "month",
                Interaction.created_at
            ),

            func.count(
                Interaction.id
            )

        )

        .group_by(

            func.date_trunc(
                "month",
                Interaction.created_at
            )

        )

        .order_by(

            func.date_trunc(
                "month",
                Interaction.created_at
            )

        )

        .all()

    )



    return {


        "months":
        [
            str(row[0].date())
            for row in data
        ],


        "interactions":
        [
            row[1]
            for row in data
        ]

    }









# =====================================================
# TOP HCP ANALYTICS
# =====================================================


@router.get("/top-hcps")
def top_hcps(

        db: Session = Depends(get_db)

):


    data = (

        db.query(

            Interaction.hcp_name,

            func.count(
                Interaction.id
            )

        )

        .group_by(

            Interaction.hcp_name

        )

        .order_by(

            func.count(
                Interaction.id
            )
            .desc()

        )

        .limit(10)

        .all()

    )



    return {


        "hcp_names":
        [
            row[0]
            for row in data
        ],


        "visits":
        [
            row[1]
            for row in data
        ]

    }









# =====================================================
# AI SUMMARY ANALYTICS
# =====================================================


@router.get("/recent-interactions")
def recent_interactions(

        db: Session = Depends(get_db)

):


    interactions = (

        db.query(Interaction)

        .order_by(

            Interaction.created_at.desc()

        )

        .limit(10)

        .all()

    )



    return interactions