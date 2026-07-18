from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings

from app.rag.loader import load_documents


def create_vectorstore():

    docs = load_documents()


    embeddings = HuggingFaceEmbeddings(
        model_name=
        "sentence-transformers/all-MiniLM-L6-v2"
    )


    vectorstore = FAISS.from_documents(
        docs,
        embeddings
    )


    vectorstore.save_local(
        "vector_db"
    )


    return vectorstore