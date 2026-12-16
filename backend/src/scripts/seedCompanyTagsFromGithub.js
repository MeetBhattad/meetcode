require('dotenv').config();
const axios = require('axios');
const mongoose = require('mongoose');
const Problem = require('../models/problem');

const REPO = 'liquidslr/leetcode-company-wise-problems';
const BRANCH = 'main';
const TIMEFRAME_FILE = '5. All.csv';      // ← broadest historical dataset
const TIMEFRAME_LABEL = 'all';

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else current += ch;
  }
  result.push(current.trim());
  return result;
}

async function main() {
  await mongoose.connect(process.env.DB_CONNECT_STRING);
  console.log('✅ Connected to MongoDB\n');

  console.log('📥 Fetching company list from GitHub…');
  const { data: contents } = await axios.get(
    `https://api.github.com/repos/${REPO}/contents/`
  );
  const companies = contents.filter((c) => c.type === 'dir').map((c) => c.name);
  console.log(`   Found ${companies.length} companies\n`);

  const companyData = {};   // { problemTitle: [{ name, frequency }] }
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < companies.length; i++) {
    const company = companies[i];
    const url = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${encodeURIComponent(company)}/${encodeURIComponent(TIMEFRAME_FILE)}`;

    try {
      const { data: csv } = await axios.get(url, { timeout: 15000 });
      const lines = csv.split('\n').filter((l) => l.trim());

      for (let j = 1; j < lines.length; j++) {
        const cols = parseCSVLine(lines[j]);
        if (cols.length < 3) continue;

        const title = cols[1];
        const frequency = parseFloat(cols[2]) || 0;
        if (!title || frequency <= 0) continue;

        if (!companyData[title]) companyData[title] = [];
        if (!companyData[title].some((c) => c.name === company)) {
          companyData[title].push({ name: company, frequency });
        }
      }

      successCount++;
      if (i % 25 === 0) console.log(`   [${i + 1}/${companies.length}] ${company}`);
      await new Promise((r) => setTimeout(r, 80));
    } catch (err) {
      failCount++;
      if (err.response?.status !== 404) {
        console.error(`   ⚠️  ${company}: ${err.message}`);
      }
    }
  }

  console.log(`\n📊 Fetched ${successCount} companies (${failCount} skipped)\n`);

  const allProblems = await Problem.find({}).select('_id title companies');
  console.log(`📋 ${allProblems.length} problems in DB\n`);

  let updated = 0;
  let matched = 0;
  const unmatchedTitles = [];

  for (const problem of allProblems) {
    const companiesForProblem = companyData[problem.title];
    if (!companiesForProblem || companiesForProblem.length === 0) {
      unmatchedTitles.push(problem.title);
      continue;
    }
    matched++;

    const existing = (problem.companies || []).filter((c) => c.timeframe !== TIMEFRAME_LABEL);
    const fresh = companiesForProblem.map((c) => ({
      name: c.name,
      frequency: c.frequency,
      timeframe: TIMEFRAME_LABEL,
      acceptanceRate: 0,
    }));

    problem.companies = [...existing, ...fresh];
    await problem.save();
    updated++;

    if (updated % 25 === 0) console.log(`   ✅ Updated ${updated} problems…`);
  }

  console.log('\n' + '─'.repeat(60));
  console.log(`🎉 Done`);
  console.log(`   ✅ Matched:       ${matched}`);
  console.log(`   ✅ Updated:       ${updated}`);
  console.log(`   ⚠️  No company data: ${unmatchedTitles.length}`);

  if (unmatchedTitles.length > 0 && unmatchedTitles.length <= 30) {
    console.log(`\n   Problems still missing company data:`);
    unmatchedTitles.slice(0, 30).forEach(t => console.log(`      - "${t}"`));
  } else if (unmatchedTitles.length > 30) {
    console.log(`\n   (${unmatchedTitles.length} problems missing — likely custom/non-LeetCode)`);
    console.log(`   Sample: ${unmatchedTitles.slice(0, 10).map(t => `"${t}"`).join(', ')}`);
  }

  // Top companies by coverage
  console.log(`\n   Top 15 companies by problem coverage:`);
  const companyCounts = {};
  Object.values(companyData).forEach(arr => {
    arr.forEach(c => { companyCounts[c.name] = (companyCounts[c.name] || 0) + 1; });
  });
  Object.entries(companyCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .forEach(([name, count]) => console.log(`      ${name.padEnd(20)} ${count} problems`));

  process.exit(0);
}

if (require.main === module) {
  main().catch((e) => { console.error(e); process.exit(1); });
}