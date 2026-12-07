import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import ts from 'typescript';

// Exercise the actual pure recommendation definitions without mounting React.
const source = fs.readFileSync('src/components/PackageFinder.tsx', 'utf8');
const definitions = source.slice(source.indexOf('type Answers'), source.indexOf('const PackageFinder ='));
const js = ts.transpileModule(definitions, { compilerOptions: { target: ts.ScriptTarget.ES2020 } }).outputText;
const context = vm.createContext({});
vm.runInContext(js + '\nglobalThis.qa = {questions, recommendations, getRecommendation};', context);
const {questions, recommendations, getRecommendation} = context.qa;
let count = 0;
const seen = new Set();
for (const industry of questions[0].options) for (const stage of questions[1].options)
for (const goal of questions[2].options) for (const investment of questions[3].options) {
  const answers = {industry: industry.value, stage: stage.value, goal: goal.value, investment: investment.value};
  const expected = stage.value === 'underperforming' ? (goal.value === 'seo' ? 'seo' : 'fixes')
    : investment.value === 'custom-growth' || stage.value === 'scaling' || goal.value === 'growth' ? 'custom-growth'
    : investment.value === 'lead-generation' || ['leads', 'seo'].includes(goal.value) ? 'lead-generation' : 'essentials';
  const actual = getRecommendation(answers);
  assert.equal(actual, expected);
  assert.ok(recommendations[actual].name && recommendations[actual].reasons.length);
  seen.add(actual); count++;
}
assert.equal(seen.size, Object.keys(recommendations).length);
console.log(`Passed ${count} answer combinations covering all ${seen.size} recommendation branches.`);
