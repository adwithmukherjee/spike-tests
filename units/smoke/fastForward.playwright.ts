import { SmokeUnitContext, SmokeUnitOutput } from "./types";

export async function run(context: SmokeUnitContext): Promise<SmokeUnitOutput> {
  const subject = String(context.input.subject ?? "world");

  return {
    message: `fast-forward smoke: ${subject}`,
    implementation: "fast_forward",
    resourceIds: context.resourceInstances.map((resource) => resource.id),
  };
}
