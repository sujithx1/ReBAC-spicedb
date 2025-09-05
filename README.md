# 🚀 SpiceDB + Node.js (Bun + Hono) + Postgres Example

This project shows how to integrate **[SpiceDB](https://authzed.com/)** (for ReBAC authorization) with a **Node.js (Bun + Hono)** backend and a **Postgres** datastore.

---

## 📦 Requirements

- [Docker & Docker Compose](https://docs.docker.com/get-docker/)  
- [Bun](https://bun.sh/) (or Node.js if you prefer)  
- [Postman](https://www.postman.com/) (for testing APIs)  

---

## ⚡ Setup

### 1. Clone the repo
```bash
git clone https://github.com/sujithx1/ReBAC-spicedb.git
cd <your-repo>






2 : Start services (Postgres + SpiceDB)

docker compose up -d

This will:

Start Postgres on 5432

Start SpiceDB on 50051




3. Initialize schema

Create a schema.zed file (already included in repo):


definition user {}

definition team {
  relation member: user
}

definition document {
  relation owner: user | team#member
  relation editor: user | team#member
  relation viewer: user | team#member

  permission read = owner + editor + viewer
  permission write = owner + editor
  permission share = owner
}





Load it into SpiceDB:
zed schema write schema.zed \
  --endpoint localhost:50051 \
  --insecure \
  --token devkey




zed schema read \
  --endpoint localhost:50051 \
  --insecure \
  --token devkey




🖥️ Backend (Bun + Hono)

Install deps:

bun install


Run server:
bun dev


📡 API Endpoints



➕ Add Relationship

POST /relationship
Content-Type: application/json

{
  "resourceType": "document",
  "resourceId": "firstdoc",
  "relation": "viewer",
  "subjectType": "user",
  "subjectId": "alice"
}



🔍 Check Permission

GET /check?resource=document:firstdoc&permission=read&subject=user:alice

Response:

{
  "allowed": true
}


🛠️ Scripts (package.json)

{
  "scripts": {
    "dev": "bun --watch index.ts",
    "start": "bun index.ts",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down"
              }

}



📖 References

SpiceDB Docs

Authzed Node SDK

Hono Framework

Bun