

// index.ts
import { Hono } from "hono";
import { checkPermission, addRelationship } from "./spicedb";

const app = new Hono();

// health check
app.get("/", (c) => c.text("✅ SpiceDB + Hono running!"));

// create a relationship
app.post("/relationship", async (c) => {
  const body = await c.req.json<{
    resourceType: string;
    resourceId: string;
    relation: string;
    subjectType: string;
    subjectId: string;
  }>();

  try {
    await addRelationship(
      body.resourceType,
      body.resourceId,
      body.relation,
      body.subjectType,
      body.subjectId
    );
    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// check permission
app.post("/check", async (c) => {
  const body = await c.req.json<{
    resource: string;
    permission: string;
    subject: string;
    resourceType:string;
  }>();

  try {
    const allowed = await checkPermission(
      body.resource,
      body.permission,
      body.subject,
      body.resourceType
    );
    return c.json({ allowed });
  } catch (err: any) {
    return c.json({ error: err.message }, 500);
  }
});

// start server
export default {
  port: 3000,
  fetch: app.fetch,
};
