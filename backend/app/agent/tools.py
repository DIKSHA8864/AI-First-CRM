from langchain_core.tools import tool
from app.agent.llm import llm


@tool
def log_interaction(interaction: str) -> str:
    """
    Summarize an HCP interaction and extract CRM details using AI.
    """
    prompt = f"""
You are an AI assistant for a Pharmaceutical CRM.

Analyze the following interaction between a Medical Representative and a Healthcare Professional.

Return ONLY in this format:

Summary:
Doctor:
Hospital:
Products Discussed:
Sentiment:
Follow-up Action:

Interaction:
{interaction}
"""

    response = llm.invoke(prompt)
    return response.content


@tool
def edit_interaction(interaction_id: str, updated_text: str) -> str:
    """
    Edit an existing interaction.
    """
    return f"Interaction {interaction_id} updated successfully."


@tool
def search_hcp(name: str) -> str:
    """
    Search for a Healthcare Professional.
    """
    return f"Showing Healthcare Professional details for {name}."


@tool
def suggest_followup(summary: str) -> str:
    """
    Suggest the next follow-up activity.
    """
    return llm.invoke(
        f"Suggest the next follow-up activity for this CRM interaction:\n\n{summary}"
    ).content


@tool
def recommend_product(symptoms: str) -> str:
    """
    Recommend suitable pharmaceutical products.
    """
    return llm.invoke(
        f"""
You are a pharmaceutical assistant.

Recommend suitable medicines or product categories for:

{symptoms}

Keep the answer professional.
"""
    ).content