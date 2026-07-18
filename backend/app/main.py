from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.routers.interaction import router as interaction_router
from app.routers.dashboard import router as dashboard_router
from app.routers.auth import router as auth_router
from app.routers.admin import router as admin_router
from app.routers.ai import router as ai_router



from app.database import Base, engine
from app import models



Base.metadata.create_all(
    bind=engine
)





app = FastAPI(

    title="AI-First CRM API",

    description="""

AI Powered Healthcare CRM Platform


Modules:

- JWT Authentication
- Role Based Access Control
- HCP Interaction Management
- AI Summary Generation
- HCP Memory
- RAG Recommendation
- LangGraph Agent
- PostgreSQL

""",

    version="1.0.0"

)





app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",
        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)





# ---------------- ROUTERS ----------------


app.include_router(
    auth_router
)


app.include_router(
    interaction_router
)


app.include_router(
    dashboard_router
)


app.include_router(
    admin_router
)


app.include_router(
    ai_router
)







@app.get("/")
def home():

    return {


        "message":
        "AI-First CRM Backend Running 🚀",


        "modules":[

            "Authentication",
            "CRM",
            "AI Summary",
            "Dashboard",
            "PostgreSQL"

        ]

    }





@app.get("/health")
def health():

    return {


        "status":"healthy",

        "database":"connected",

        "ai":"enabled"

    }