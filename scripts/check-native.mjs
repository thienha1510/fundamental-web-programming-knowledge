import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { practicesFor } from '../site/practices.js';
import { examFor } from '../site/exams.js';

import { taskFor } from '../site/tracks/native-author.js';
import { insertionDemo } from '../site/tracks/native-tasks.js';

const work = mkdtempSync(join(resolve(tmpdir()), 'wf-native-'));
const write = (name, content) => writeFileSync(join(work, name), content);
const run = (command, ...args) => execFileSync(command, args, {
  cwd: work, encoding: 'utf8', timeout: 90_000,
  env: { ...process.env, DOTNET_NOLOGO: 'true', DOTNET_CLI_TELEMETRY_OPTOUT: '1' },
});
const catalogue = (course) => [
  ...Array.from({ length: 10 }, (_, i) => practicesFor(course, String(i + 1).padStart(2, '0'))).flat(),
  ...['1', '2', '3'].flatMap(level => examFor(course, level).tasks),
  taskFor(course, insertionDemo),
];
function verify(course, invoke) {
  const tasks = catalogue(course);
  const actual = invoke(tasks.map(task => task.solution.js)).trimEnd().split(/\r?\n/);
  let offset = 0;
  for (const task of tasks) {
    const expected = task.native.expected.split('\n');
    assert.deepEqual(actual.slice(offset, offset + expected.length), expected, course + ' · ' + task.title);
    offset += expected.length;
  }
  assert.equal(actual.length, offset, course + ' · không in thêm dòng');
  console.log(course + ': biên dịch và chạy đúng ' + tasks.length + ' chương trình, ' + offset + ' dòng kết quả');
}

try {
  write('score.txt', '25\n');
  const requested = process.argv.slice(2);
  const enabled = id => !requested.length || requested.includes(id);

  if (enabled('cpp')) verify('cpp', programs => {
    const program = programs.map((source, i) => 'namespace case' + i + ' {\n' +
      source.replace(/^#include[^\n]*\n/gm, '').replace('int main()', 'void run()') + '\n}').join('\n');
    const includes = programs[0].match(/^#include.*$/gm).join('\n');
    const calls = programs.map((_, i) => '  case' + i + '::run();').join('\n');
    write('main.cpp', includes + '\n' + program + '\nint main() {\n' + calls + '\n}\n');
    const binary = join(work, process.platform === 'win32' ? 'main.exe' : 'main');
    run('g++', '-std=c++20', '-Wall', '-Wextra', 'main.cpp', '-o', binary);
    return run(binary);
  });

  if (enabled('java')) verify('java', programs => {
    const program = programs.map((source, i) => source.replace(/^import[^\n]*\n/gm, '')
      .replace('public class Main', 'class Case' + i)).join('\n');
    const imports = programs[0].match(/^import.*$/gm).join('\n');
    const calls = programs.map((_, i) => '    Case' + i + '.main(args);').join('\n');
    write('Main.java', imports + '\n' + program + '\npublic class Main {\n  public static void main(String[] args) {\n' + calls + '\n  }\n}\n');
    run('javac', '-encoding', 'UTF-8', 'Main.java');
    return run('java', 'Main');
  });

  if (enabled('csharp')) verify('csharp', programs => {
    const program = programs.map((source, i) => 'namespace Case' + i + ' {\n' +
      source.replace(/^using[^\n]*\n/gm, '').replace('static void Main()', 'public static void Run()') + '\n}').join('\n');
    const imports = programs[0].match(/^using.*$/gm).join('\n');
    const calls = programs.map((_, i) => '    Case' + i + '.Program.Run();').join('\n');
    write('Program.cs', imports + '\n' + program + '\nclass Entry {\n  static void Main() {\n' + calls + '\n  }\n}\n');
    write('Check.csproj', '<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net10.0</TargetFramework></PropertyGroup></Project>');
    run('dotnet', 'build', '--nologo', '-v', 'quiet', '-o', 'out');
    return run('dotnet', join('out', 'Check.dll'));
  });
} finally {
  if (resolve(work).startsWith(resolve(tmpdir()) + sep + 'wf-native-')) rmSync(work, { recursive: true, force: true });
}
