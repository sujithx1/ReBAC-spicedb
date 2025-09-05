// spicedb.ts
import { v1 } from "@authzed/authzed-node";
import * as grpc from "@grpc/grpc-js";

// 🔑 auth metadata
const metadata = new grpc.Metadata();
metadata.add("authorization", "Bearer devkey");

// gRPC clients
export const client = new v1.PermissionsServiceClient(
  "localhost:50051",
  grpc.credentials.createInsecure()
);


// ✅ check if a user has a permission on a resource
export async function checkPermission(
  resource: string,
  permission: string,
  subject: string,
  recourseType:string
) {
    
const request: v1.CheckPermissionRequest = {
  resource: { objectType: recourseType, objectId: resource },
  permission,
  subject: {
    object: { objectType: "user", objectId: subject },
    optionalRelation: "", 
  },
  withTracing: false, 
};



  return new Promise<boolean>((resolve, reject) => {
    client.checkPermission(
      request,
      metadata,
      (err: grpc.ServiceError | null, resp?: v1.CheckPermissionResponse) => {
        if (err) return reject(err);
        resolve(
          resp?.permissionship ===
            v1.CheckPermissionResponse_Permissionship.HAS_PERMISSION
        );
      }
    );
  });
}


export async function addRelationship(
  resourceType: string,
  resourceId: string,
  relation: string,
  subjectType: string,
  subjectId: string
) {
    const request: v1.WriteRelationshipsRequest = {
    updates: [
      {
        operation: v1.RelationshipUpdate_Operation.CREATE,
        relationship: {
          resource: { objectType: resourceType, objectId: resourceId },
          relation,
          subject: {
            object: { objectType: subjectType, objectId: subjectId },
            optionalRelation: "",   
          },
        },
      },
    ],
    optionalPreconditions:[]
  };


  return new Promise<void>((resolve, reject) => {
    client.writeRelationships(
      request,
      metadata,
      (err: grpc.ServiceError | null) => {
        if (err) return reject(err);
        resolve();
      }
    );
  });
}
