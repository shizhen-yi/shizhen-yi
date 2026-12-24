/* The v0.9.0 checker and both two-row fixtures are copied verbatim from
   shizhen-yi/batch-proof at 8af84ee66b3266c2891881845bc0852b864df3c8.
   See LICENSE.txt. Only the two switches below can change the exercise. */
'use strict';
const cdn = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
let runtime;
async function start() {
  const {loadPyodide}=await import(cdn + 'pyodide.mjs');
  const py = await loadPyodide({indexURL: cdn});
  for (const name of ['compare_arguments.py', 'expected.jsonl', 'candidate.jsonl']) {
    const file = await fetch(new URL(name, self.location.href), {credentials:'omit'});
    if (!file.ok) throw new Error('Missing fixture');
    py.FS.writeFile(name, new Uint8Array(await file.arrayBuffer()));
  }
  py.runPython(`
import io, json, runpy, contextlib
from pathlib import Path
checker = runpy.run_path("compare_arguments.py", run_name="batch_check")["main"]
def exercise(reverse, remove):
    rows = [json.loads(line) for line in Path('candidate.jsonl').read_text().splitlines()]
    if not remove:
        rows[1]['arguments']['gen_args_0']['arg_1'] = ' B'
    if not reverse:
        rows.reverse()
    Path('run.jsonl').write_text(''.join(json.dumps(row) + '\\n' for row in rows))
    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        code = checker(['expected.jsonl', 'run.jsonl'])
    return json.dumps({'code': code, 'report': json.loads(output.getvalue())})
`);
  return py;
}
self.onmessage = async ({data}) => {
  try {
    runtime = runtime || start();
    const py = await runtime;
    py.globals.set('reverse_rows', data.reverse === true);
    py.globals.set('drop_space', data.drop === true);
    const result = JSON.parse(py.runPython('exercise(reverse_rows, drop_space)'));
    self.postMessage({...result, version:py.version});
  } catch (err) {
    console.error('Batch Proof sample did not run', err);
    self.postMessage({failed:true});
  }
};
