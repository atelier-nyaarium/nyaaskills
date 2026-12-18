import { z } from "zod";
import { listCycleDefs, loadCycleDef } from "../lib/resolveCycleDef.ts";

const schema = z.object({});

const OutputSchema = z.object({
	cycles: z.array(
		z.object({
			name: z.string(),
			steps: z.array(z.string()).optional(),
			error: z.string().optional(),
		}),
	),
});

export const cycleList = {
	name: "cycleList",
	readOnly: true,
	title: "cycle-list",
	description: `
List the cycle definitions available in the nyaaskills cycles library, with each one's steps.
`.trim(),
	operation: "listing cycle definitions",
	schema,
	async handler(_cwd: string, args: z.infer<typeof schema>) {
		schema.parse(args);
		const cycles = listCycleDefs().map((name) => {
			try {
				const def = loadCycleDef(name);
				return { name, steps: def.steps };
			} catch (error) {
				return { name, error: (error as Error).message };
			}
		});
		return { data: OutputSchema.parse({ cycles }) };
	},
};
