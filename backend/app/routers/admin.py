from fastapi import APIRouter, Depends, HTTPException

from app.auth.dependencies import get_current_user


router = APIRouter()



@router.get("/admin/dashboard")
def admin_dashboard(
    user=Depends(get_current_user)
):

    if user["role"] != "admin":

        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )


    return {

        "message": "Welcome Admin",

        "user_id": user["user_id"],

        "role": user["role"]

    }