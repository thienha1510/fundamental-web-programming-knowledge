const variants = (item, language) => typeof item === 'string' ? item : item[language];
const indent = (text, width) => text.split('\n').map(line => line ? ' '.repeat(width) + line : '').join('\n');

export const environments = {
  csharp: { name: 'C#', file: 'Program.cs', cli: 'dotnet run', print: 'Console.WriteLine', size: 'Length', kind: 'SDK .NET 10 LTS' },
  cpp: { name: 'C++', file: 'main.cpp', cli: 'g++ -std=c++20 -Wall -Wextra main.cpp -o main.exe\n.\\main.exe', size: 'size()', kind: 'GCC C++20' },
  java: { name: 'Java', file: 'Main.java', cli: 'javac Main.java\njava Main', print: 'System.out.println', size: 'length', kind: 'JDK 25 LTS' },
};

function adapt(code, language) {
  const env = environments[language];
  return code.replaceAll('@insertion', 'for (int i = 1; i < (int) copy.@size; ++i) {\n  int key = copy[i];\n  int j = i - 1;\n  while (j >= 0 && copy[j] > key) {\n    copy[j + 1] = copy[j];\n    --j;\n  }\n  copy[j + 1] = key;\n}\nreturn copy[0];')
    .replaceAll(/@new(Counter|Score|Wallet|Box|Ledger)(?:\(([^)]*)\))?/g,
      (_, name, args) => language === 'cpp' ? name + '{' + (args ?? '') + '}'
        : 'new ' + name + '(' + (args ?? '') + ')')
    .replaceAll('@reportText', language === 'cpp'
      ? '"valid=" + std::to_string(valid) + ", passed=" + std::to_string(passed)'
      : '"valid=" + valid + ", passed=" + passed')
    .replaceAll('@array', language === 'cpp' ? 'const std::vector<int>&' : 'int[]')
    .replaceAll('@size', env.size)
    .replaceAll('@bool', language === 'java' ? 'boolean' : 'bool')
    .replaceAll('@string', { cpp: 'std::string', java: 'String', csharp: 'string' }[language])
    .replaceAll(/@values\(([^)]*)\)/g, (_, values) =>
      language === 'cpp' ? 'std::vector<int>{' + values + '}' : 'new int[]{' + values + '}');
}

function program(language, members, cases) {
  const main = cases.map(([expression, expected]) => {
    const actual = adapt(expression, language);
    const print = value => language === 'cpp' ? 'std::cout << (' + value + ") << '\\n';" :
      environments[language].print + '(' + value + ');';
    return print(actual) + ' // Kỳ vọng: ' + expected;
  }).join('\n');
  if (language === 'cpp') return '#include <algorithm>\n#include <fstream>\n#include <iostream>\n#include <memory>\n#include <queue>\n#include <stdexcept>\n#include <string>\n#include <unordered_map>\n#include <vector>\n\n' +
    members + '\n\nint main() {\n' + indent(main, 2) + '\n}\n';
  const java = language === 'java';
  const imports = java ? 'import java.util.*;\nimport java.nio.file.*;\nimport java.io.*;' : 'using System;\nusing System.Collections.Generic;\nusing System.IO;\nusing System.Linq;';
  return imports + '\n\n' + (java ? 'public class Main' : 'class Program') + ' {\n  ' +
    (java ? 'public static void main(String[] args)' : 'static void Main()') + ' {\n' +
    indent(main, 4) + '\n  }\n\n' + indent(members, 2) + '\n}\n';
}

export function taskFor(language, spec, exam = false) {
  const env = environments[language];
  const { title, instruction, signature, cases, hints } = spec;
  const signatureText = adapt(signature, language);
  const method = (body) => (language === 'cpp' ? '' : 'static ') + signatureText + ' {\n' + indent(body, 2) + '\n}';
  const custom = spec.members && adapt(variants(spec.members, language), language);
  const body = spec.body && adapt(variants(spec.body, language), language);
  const solution = program(language, custom ? custom + '\n\n' + method(body) : method(body), cases);
  const starter = program(language, method('// Điền lời giải của bạn tại đây.\n' + (language === 'cpp' ? 'throw std::logic_error("TODO");'
    : language === 'java' ? 'throw new UnsupportedOperationException("TODO");' : 'throw new NotImplementedException("TODO");')), cases);
  const checks = [[
    'Khai báo hàm ' + signatureText.slice(0, signatureText.indexOf('(')),
    new RegExp('\\b' + signatureText.slice(0, signatureText.indexOf('(')).split(' ').at(-1) + '\\s*\\([^;{}]*\\)\\s*\\{'),
  ], ...spec.checks.map(([label, pattern]) => [label, new RegExp(variants(pattern, language))])];
  return {
    kind: 'structure', format: 'native', title, instruction, filename: env.file, checks,
    starter: { js: starter }, solution: { js: solution }, hints: exam ? [] : hints,
    native: { cli: env.cli,
      prepare: title === 'Đọc điểm từ tệp' ? 'Tạo score.txt chứa số 25. Giữ missing.txt chưa tồn tại.' : undefined,
      expected: cases.map(([, result]) => String(result)).join('\n') },
  };
}
