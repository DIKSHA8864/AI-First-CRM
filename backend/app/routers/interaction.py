from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.agent.graph import crm_agent
from app.database import SessionLocal
from app.models import Interaction


router = APIRouter()



# ==========================
# DATABASE
# ==========================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()





# ==========================
# REQUEST MODELS
# ==========================


class ChatRequest(BaseModel):

    message: str





class InteractionRequest(BaseModel):

    hcp_name: str

    company: str

    interaction_type: str

    notes: str





# ==========================
# AI CHAT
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

        "reply": result["response"]

    }





# ==========================
# SAVE INTERACTION
# ==========================


@router.post("/interaction/log")
def log_interaction(

    request: InteractionRequest,

    db: Session = Depends(get_db)

):


    # Previous HCP memory

    previous = (

        db.query(Interaction)

        .filter(
            Interaction.hcp_name == request.hcp_name
        )

        .order_by(
            Interaction.created_at.desc()
        )

        .all()

    )



    history = ""



    for item in previous:


        history += f"""

Previous Interaction

Date:
{item.created_at}

Notes:
{item.notes}

Summary:
{item.ai_summary}

---------------------

"""



    if history == "":

        history = "No previous interaction history."





    # AI Prompt


    prompt = f"""


You are an AI Healthcare CRM Assistant.


Analyze this doctor interaction.


Doctor:

{request.hcp_name}


Hospital:

{request.company}



Previous History:

{history}



Current Interaction:


Interaction Type:

{request.interaction_type}



Notes:

{request.notes}



Generate:


1. Interaction Summary

2. Doctor Interest

3. Sentiment Analysis

4. Follow-up Action


"""




    # AI Generate


    result = crm_agent.invoke(

        {

            "user_input": prompt,

            "response": ""

        }

    )



    ai_summary = result["response"]





    follow_up = f"""

Follow up with {request.hcp_name}


Actions:

- Share required medical information

- Schedule next meeting

- Monitor doctor engagement


"""






    # Save database


    interaction = Interaction(

        hcp_name=request.hcp_name,

        company=request.company,

        interaction_type=request.interaction_type,

        notes=request.notes,

        ai_summary=ai_summary,

        follow_up_action=follow_up

    )



    db.add(interaction)

    db.commit()

    db.refresh(interaction)





    return {


        "message":

        "Interaction saved successfully",


        "id":

        interaction.id,


        "hcp_name":

        interaction.hcp_name,


        "company":

        interaction.company,


        "interaction_type":

        interaction.interaction_type,


        "notes":

        interaction.notes,


        "ai_summary":

        interaction.ai_summary,


        "follow_up_action":

        interaction.follow_up_action


    }







# ==========================
# GET ALL INTERACTIONS
# ==========================


@router.get("/interaction/list")
def get_interactions(

    db: Session = Depends(get_db)

):


    interactions = (

        db.query(Interaction)

        .order_by(

            Interaction.created_at.desc()

        )

        .all()

    )


    result = []



    for item in interactions:


        result.append({

            "id": item.id,

            "hcp_name": item.hcp_name,

            "company": item.company,

            "interaction_type": item.interaction_type,

            "notes": item.notes,

            "ai_summary": item.ai_summary,

            "follow_up_action": item.follow_up_action,

            "created_at": item.created_at

        })



    return result








# ==========================
# HCP HISTORY
# ==========================


@router.get("/interaction/hcp/{hcp_name}")
def get_hcp_history(

    hcp_name:str,

    db:Session = Depends(get_db)

):


    interactions = (

        db.query(Interaction)

        .filter(

            Interaction.hcp_name == hcp_name

        )

        .order_by(

            Interaction.created_at.desc()

        )

        .all()

    )



    history=[]



    for item in interactions:


        history.append({

            "id":item.id,

            "hcp_name":item.hcp_name,

            "company":item.company,

            "interaction_type":item.interaction_type,

            "notes":item.notes,

            "ai_summary":item.ai_summary,

            "created_at":item.created_at

        })





    return {


        "hcp_name":hcp_name,


        "total":len(history),


        "history":history


    }