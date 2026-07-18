from langchain_community.document_loaders import PyPDFLoader


def load_documents():

    loader = PyPDFLoader(
        "knowledge_base/cardioplus.pdf"
    )

    documents = loader.load()

    return documents