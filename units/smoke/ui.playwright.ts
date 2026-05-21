import { SmokeUnitContext, SmokeUnitOutput } from "./types";

export async function run(context: SmokeUnitContext): Promise<SmokeUnitOutput> {
  const subject = String(context.input.subject ?? "world");

  return {
    message: `ui smoke: ${subject}`,
    implementation: "ui",
    resourceIds: context.resourceInstances.map((resource) => resource.id),
  };
}
