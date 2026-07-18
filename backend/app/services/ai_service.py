import os

from dotenv import load_dotenv
from groq import Groq


load_dotenv()


client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


MODEL_NAME = os.getenv(
    "MODEL_NAME",
    "llama-3.3-70b-versatile"
)



def generate_summary(notes: str):

    prompt = f"""

You are an AI CRM assistant for healthcare professionals.

Analyze this interaction:

{notes}


Generate:

1. Interaction Summary
2. Key Discussion Points
3. Follow-up Actions
4. Sentiment Analysis


Give a clear professional response.

"""


    response = client.chat.completions.create(

        model=MODEL_NAME,

        messages=[
            {
                "role":"user",
                "content":prompt
            }
        ],

        temperature=0.3

    )


    return response.choices[0].message.content