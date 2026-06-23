export function formatJson(input: string, space: number = 2): { result: string, error: string | null } {
  try {
    const parsed = JSON.parse(input);
    return { result: JSON.stringify(parsed, null, space), error: null };
  } catch (e: any) {
    return { result: input, error: e.message || "Invalid JSON" };
  }
}

export function minifyJson(input: string): { result: string, error: string | null } {
  try {
    const parsed = JSON.parse(input);
    return { result: JSON.stringify(parsed), error: null };
  } catch (e: any) {
    return { result: input, error: e.message || "Invalid JSON" };
  }
}

export function syntaxHighlight(json: string): string {
  if (!json) return "";
  let highlighted = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return highlighted.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
      let cls = 'text-blue-400'; // number
      if (/^"/.test(match)) {
          if (/:$/.test(match)) {
              cls = 'text-pink-400'; // key
          } else {
              cls = 'text-green-400'; // string
          }
      } else if (/true|false/.test(match)) {
          cls = 'text-yellow-400'; // boolean
      } else if (/null/.test(match)) {
          cls = 'text-red-400'; // null
      }
      return '<span class="' + cls + '">' + match + '</span>';
  });
}
