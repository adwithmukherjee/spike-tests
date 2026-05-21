export interface SmokeUnitContext {
  input: Record<string, unknown>;
  resourceInstances: Array<{
    id: string;
    key?: {
      resourceDefinitionId: string;
      identityKey: string;
    };
  }>;
}

export interface SmokeUnitOutput {
  message: string;
  implementation: "ui" | "fast_forward";
  resourceIds: string[];
}
