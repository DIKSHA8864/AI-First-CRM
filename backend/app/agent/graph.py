from typing import TypedDict

from langgraph.graph import StateGraph, END

from app.agent.tools import (
    log_interaction,
    edit_interaction,
    search_hcp,
    suggest_followup,
)

from app.agent.llm import llm

from app.rag.retriever import get_retriever



# ---------------- STATE ----------------

class AgentState(TypedDict):

    user_input: str

    response: str

    context: str





# ---------------- RAG PRODUCT SEARCH ----------------


def rag_product_search(query: str):

    try:

        retriever = get_retriever()


        documents = retriever.invoke(query)


        context = ""


        for doc in documents:

            context += (
                doc.page_content
                + "\n\n"
            )



        prompt = f"""

You are an AI Healthcare CRM Product Recommendation Assistant.


Use the product knowledge below:

--------------------

{context}

--------------------


User Question:

{query}



Provide:

1. Recommended Product

2. Reason for recommendation

3. Supporting product information

4. Suggested next action for HCP follow-up


"""


        result = llm.invoke(prompt)


        return result.content



    except Exception as e:

        return f"RAG Error: {str(e)}"






# ---------------- ROUTER ----------------


def router(state: AgentState):


    prompt = f"""

You are an AI CRM Agent.


Decide which tool should handle this request.


Choose ONLY ONE:


1. log_interaction

2. edit_interaction

3. search_hcp

4. suggest_followup

5. recommend_product



User Request:

{state["user_input"]}



Reply ONLY with tool name.

"""



    tool = (
        llm.invoke(prompt)
        .content
        .strip()
        .lower()
    )



    print(
        "Selected Tool:",
        tool
    )



    # -------- Product Recommendation + RAG --------


    if "recommend_product" in tool:


        response = rag_product_search(

            state["user_input"]

        )



    # -------- Edit Interaction --------


    elif "edit_interaction" in tool:


        response = edit_interaction.invoke(

            {

                "interaction_id": "1",

                "updated_text":
                state["user_input"]

            }

        )



    # -------- Search HCP --------


    elif "search_hcp" in tool:


        response = search_hcp.invoke(

            {

                "name":
                state["user_input"]

            }

        )



    # -------- Follow Up --------


    elif "suggest_followup" in tool:


        response = suggest_followup.invoke(

            {

                "summary":
                state["user_input"]

            }

        )



    # -------- Default Interaction --------


    else:


        response = log_interaction.invoke(

            {

                "interaction":
                state["user_input"]

            }

        )



    return {

        "response": response,

        "context": ""

    }







# ---------------- LANGGRAPH ----------------


graph = StateGraph(AgentState)



graph.add_node(
    "router",
    router
)



graph.set_entry_point(
    "router"
)



graph.add_edge(
    "router",
    END
)



crm_agent = graph.compile()