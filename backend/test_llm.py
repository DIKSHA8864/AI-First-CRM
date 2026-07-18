from app.agent.llm import llm

response = llm.invoke(
    "Summarize: Today I met Dr. Sharma. We discussed hypertension medicine. He showed interest in a follow-up meeting next week."
)

print(response.content)