from app.rag.retriever import get_retriever
from app.agent.llm import llm


def generate_recommendation(
        hcp_name,
        history,
        query
):


    # -------- RAG SEARCH --------

    retriever = get_retriever()


    docs = retriever.invoke(query)


    product_context = ""


    for doc in docs:

        product_context += (
            doc.page_content
            + "\n\n"
        )



    # -------- AI PROMPT --------


    prompt = f"""

You are an AI Healthcare CRM Decision Engine.


HCP Name:

{hcp_name}



Previous HCP Interaction History:

{history}



Relevant Product Knowledge:

{product_context}



User Request:

{query}



Generate:


1. HCP Interest Analysis

2. Recommended Product

3. Reason

4. Follow-up Action



"""


    response = llm.invoke(prompt)


    return response.content