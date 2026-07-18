from app.rag.retriever import get_retriever


retriever = get_retriever()


results = retriever.invoke(
    "What is CardioPlus used for?"
)


for doc in results:

    print("----------------")

    print(doc.page_content)