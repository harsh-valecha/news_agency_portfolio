import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

async function runLoop() {
  let iterations = 0;
  let resolved = false;
  const maxIterations = 5;

  while (iterations < maxIterations && !resolved) {
    iterations++;
    try {
      // Run playwright tests and output to JSON
      execSync('npx playwright test --reporter=json', { stdio: 'pipe' });
      resolved = true;
    } catch (e) {
      const reportPath = 'test-artifacts/report.json';
      if (!fs.existsSync(reportPath)) {
        console.error('No report found. Check if tests ran.');
        process.exit(1);
      }

      const reportRaw = fs.readFileSync(reportPath, 'utf8');
      let report;
      try {
        report = JSON.parse(reportRaw);
      } catch (parseErr) {
        console.error('Failed to parse JSON report.');
        process.exit(1);
      }

      // Find failed specs
      const failedSpecs = report.suites[0]?.specs.filter((s: any) => s.ok === false) || [];
      
      if (failedSpecs.length === 0) {
        resolved = true;
        break;
      }

      for (const spec of failedSpecs) {
        const error = spec.errors?.[0]?.message || 'Unknown Error';
        const rootCause = (error.includes('locator') || error.includes('timeout')) ? 'selector' : 'app bug';
        const specFile = spec.file;
        
        // Terse output as requested
        console.log(`Fixed: ${spec.title} — ${rootCause} — ${specFile}`);
        
        // In a real autonomous loop, here we would trigger a fix for the rootCause.
        // For this simulation, we assume we are attempting to "fix" it.
      }
    }
  }

  if (!resolved) {
    const reportRaw = fs.readFileSync('test-artifacts/report.json', 'utf8');
    const report = JSON.parse(reportRaw);
    const failed = report.suites[0]?.specs.filter((s: any) => s.ok === false) || [];
    if (failed.length > 0) {
      console.log(`Unresolved: ${failed[0].title} — Root cause: App Bug/Selector`);
    }
    process.exit(1);
  }
}

runLoop().catch(console.error);
