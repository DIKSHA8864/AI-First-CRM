from fastapi import APIRouter
from pydantic import BaseModel

from app.agent.graph import crm_agent
from app.services.ai_service import generate_summary


router = APIRouter()



# ==========================
# REQUEST MODELS
# ==========================


class AIRequest(BaseModel):

    text: str



class ChatRequest(BaseModel):

    message: str





# ==========================
# AI SUMMARY
# ==========================


@router.post("/ai/summarize")
def summarize(

    request: AIRequest

):


    summary = generate_summary(

        request.text

    )


    return {


        "summary": summary

    }





# ==========================
# AI ASSISTANT CHAT
# ==========================


@router.post("/ai/chat")
def ai_chat(

    request: ChatRequest

):


    result = crm_agent.invoke(

        {

            "user_input": request.message,

            "response": ""

        }

    )


    return {


        "reply":

        result["response"]

    }