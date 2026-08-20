import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "猫龄换算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cat_age",
    description: "猫龄换算：按参数精确计算，返回详细结果。",
    parameters: {"cat_years":{"type":"number","required":true,"description":"猫咪年龄（岁）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const y = Number(a.cat_years);
  let human;
  if (y <= 1) human = y * 15;
  else if (y <= 2) human = 15 + (y - 1) * 9;
  else human = 24 + (y - 2) * 4;
  return { output: { cat_years: y, human_years: r2(human), note: "猫龄换算：1岁≈15人岁、2岁≈24人岁、之后每年≈4人岁。猫7岁起进入中老年。" } };
})(args),
  }));
}

export { apply, inject, name };
