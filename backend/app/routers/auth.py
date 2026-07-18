from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session


from app.database import SessionLocal
from app.models import User

from app.auth.security import (
    hash_password,
    verify_password
)

from app.auth.jwt import create_access_token



router = APIRouter()



# =====================================================
# DATABASE DEPENDENCY
# =====================================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()





# =====================================================
# REQUEST MODELS
# =====================================================


class RegisterRequest(BaseModel):

    name: str

    email: str

    password: str

    role: str = "medical_rep"





class LoginRequest(BaseModel):

    email: str

    password: str





# =====================================================
# REGISTER USER
# =====================================================


@router.post("/auth/register")
def register(

    request: RegisterRequest,

    db: Session = Depends(get_db)

):


    existing_user = (

        db.query(User)

        .filter(
            User.email == request.email
        )

        .first()

    )



    if existing_user:


        raise HTTPException(

            status_code=400,

            detail="Email already registered"

        )





    new_user = User(

        name=request.name,

        email=request.email,

        password_hash=hash_password(
            request.password
        ),

        role=request.role,

        status="active"

    )




    db.add(new_user)

    db.commit()

    db.refresh(new_user)




    return {


        "message":
        "User created successfully",


        "user_id":
        new_user.id,


        "email":
        new_user.email,


        "role":
        new_user.role

    }







# =====================================================
# LOGIN USER WITH JWT
# =====================================================


@router.post("/auth/login")
def login(

    request: LoginRequest,

    db: Session = Depends(get_db)

):


    # Find user

    user = (

        db.query(User)

        .filter(

            User.email == request.email

        )

        .first()

    )





    if user is None:


        raise HTTPException(

            status_code=401,

            detail="Invalid email or password"

        )






    # Verify password

    password_valid = verify_password(

        request.password,

        user.password_hash

    )




    if not password_valid:


        raise HTTPException(

            status_code=401,

            detail="Invalid email or password"

        )







    # Create JWT token

    access_token = create_access_token(

        {


            "user_id": user.id,


            "email": user.email,


            "role": user.role

        }

    )







    return {


        "access_token":

        access_token,


        "token_type":

        "bearer",


        "role":

        user.role,


        "user": {


            "id": user.id,


            "name": user.name,


            "email": user.email

        }

    }