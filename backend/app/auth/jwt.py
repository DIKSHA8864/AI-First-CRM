from jose import jwt
from datetime import datetime, timedelta


SECRET_KEY = "ai_first_crm_secret_key"

ALGORITHM = "HS256"



def create_access_token(data):

    token_data = data.copy()


    expire = datetime.utcnow() + timedelta(
        hours=24
    )


    token_data.update(
        {
            "exp": expire
        }
    )


    return jwt.encode(
        token_data,
        SECRET_KEY,
        algorithm=ALGORITHM
    )