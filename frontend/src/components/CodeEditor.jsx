// import Editor from "@monaco-editor/react";
// import { useRef } from "react";

// export default function CodeEditor({
//   code,
//   setCode,
//   language,
//   readOnly = false,
//   onCursorChange,
// }) {
//   const editorRef = useRef(null);

//   const handleEditorDidMount = (editor, monaco) => {
//     editorRef.current = editor;

//     // Fix: add TypeScript/JS worker libs so suggestions actually work
//     monaco.languages.typescript.javascriptDefaults.setEagerModelSync(true);

//     monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
//       target: monaco.languages.typescript.ScriptTarget.ES2020,
//       allowNonTsExtensions: true,
//       moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
//       module: monaco.languages.typescript.ModuleKind.CommonJS,
//       noEmit: true,
//       allowJs: true,
//       checkJs: true,
//     });

//     monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
//       noSemanticValidation: false,
//       noSyntaxValidation: false,
//     });

//     // Add browser globals so console.log etc show up
//     monaco.languages.typescript.javascriptDefaults.addExtraLib(`
//       declare var console: {
//         log(...args: any[]): void;
//         error(...args: any[]): void;
//         warn(...args: any[]): void;
//       };
//       declare var window: any;
//       declare var document: any;
//       declare var setTimeout: any;
//       declare var setInterval: any;
//       declare var Math: Math;
//       declare var JSON: JSON;
//       declare var Array: ArrayConstructor;
//       declare var Object: ObjectConstructor;
//       declare var Promise: PromiseConstructor;
//     `, "ts:globals.d.ts");

//     monaco.editor.defineTheme("codecollab-dark", {
//       base: "vs-dark",
//       inherit: true,
//       rules: [
//         { token: "", foreground: "d4d4d4", background: "1e1e1e" },
//         { token: "comment", foreground: "6a9955" },
//         { token: "keyword", foreground: "569cd6" },
//         { token: "string", foreground: "ce9178" },
//         { token: "number", foreground: "b5cea8" },
//       ],
//       colors: {
//         "editor.background": "#1e1e1e",
//         "editor.foreground": "#d4d4d4",
//         "editorSuggestWidget.background": "#252526",
//         "editorSuggestWidget.foreground": "#d4d4d4",
//         "editorSuggestWidget.border": "#6366f1",
//         "editorSuggestWidget.selectedBackground": "#6366f1",
//         "editorSuggestWidget.selectedForeground": "#ffffff",
//         "editorSuggestWidget.highlightForeground": "#a3e635",
//         "editorHoverWidget.background": "#252526",
//         "editorHoverWidget.border": "#6366f1",
//       },
//     });

//     monaco.editor.setTheme("codecollab-dark");

//     editor.onDidChangeCursorPosition((e) => {
//       onCursorChange?.(e.position.lineNumber, e.position.column);
//     });

//     if (readOnly) {
//       editor.updateOptions({ readOnly: true });
//     }
//   };

//   return (
//     <Editor
//       height="100%"
//       language={language}
//       theme="codecollab-dark"
//       value={code}
//       path={`file:///code/main.${language === "javascript" ? "js" : language === "python" ? "py" : language === "java" ? "java" : language}`}
//       onChange={(value) => setCode(value ?? "")}
//       onMount={handleEditorDidMount}
//       options={{
//         fontSize: 14,
//         minimap: { enabled: false },
//         wordWrap: "on",
//         automaticLayout: true,
//         quickSuggestions: {
//           other: true,
//           comments: true,
//           strings: true,
//         },
//         suggestOnTriggerCharacters: true,
//         acceptSuggestionOnEnter: "on",
//         tabSize: 2,
//         readOnly,
//         scrollBeyondLastLine: false,
//         renderLineHighlight: "all",
//         cursorBlinking: "smooth",
//         smoothScrolling: true,
//         fixedOverflowWidgets: true,
//         suggest: {
//           showMethods: true,
//           showFunctions: true,
//           showConstructors: true,
//           showFields: true,
//           showVariables: true,
//           showClasses: true,
//           showKeywords: true,
//           showSnippets: true,
//           filterGraceful: true,
//           localityBonus: true,
//         },
//       }}
//     />
//   );
// }


// FILE: src/components/CodeEditor.jsx
import Editor from "@monaco-editor/react";
import { useRef } from "react";

export default function CodeEditor({ 
  code, 
  setCode, 
  language, 
  readOnly = false, 
  onCursorChange,
  projectId,
  remoteCursors 
}) {
  const editorRef = useRef(null);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;

    // Configure TypeScript/JavaScript
    monaco.languages.typescript.javascriptDefaults.setEagerModelSync(true);
    monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      allowNonTsExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.languages.typescript.ModuleKind.CommonJS,
      noEmit: true,
      allowJs: true,
      checkJs: true,
    });

    // Add browser globals
    monaco.languages.typescript.javascriptDefaults.addExtraLib(
      `declare var console: { log(...args: any[]): void; error(...args: any[]): void; warn(...args: any[]): void; };
      declare var window: any;
      declare var document: any;
      declare var setTimeout: any;
      declare var setInterval: any;
      declare var Math: Math;
      declare var JSON: JSON;
      declare var Array: ArrayConstructor;
      declare var Object: ObjectConstructor;
      declare var Promise: PromiseConstructor;`,
      "ts:globals.d.ts"
    );

    // Define theme
    monaco.editor.defineTheme("codecollab-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "", foreground: "d4d4d4", background: "1e1e1e" },
        { token: "comment", foreground: "6a9955" },
        { token: "keyword", foreground: "569cd6" },
        { token: "string", foreground: "ce9178" },
        { token: "number", foreground: "b5cea8" },
        { token: "function", foreground: "dcdcaa" },
        { token: "variable", foreground: "9cdcfe" },
      ],
      colors: {
        "editor.background": "#1e1e1e",
        "editor.foreground": "#d4d4d4",
        "editorSuggestWidget.background": "#252526",
        "editorSuggestWidget.foreground": "#d4d4d4",
        "editorSuggestWidget.border": "#6366f1",
        "editorSuggestWidget.selectedBackground": "#6366f1",
        "editorSuggestWidget.selectedForeground": "#ffffff",
        "editorSuggestWidget.highlightForeground": "#a3e635",
        "editorHoverWidget.background": "#252526",
        "editorHoverWidget.border": "#6366f1",
      },
    });

    monaco.editor.setTheme("codecollab-dark");

    // Configure languages for better suggestions
    // Python
    monaco.languages.registerCompletionItemProvider("python", {
      provideCompletionItems: () => ({
        suggestions: [
          { label: "print", kind: monaco.languages.CompletionItemKind.Function, insertText: "print($1)", insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: "def", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "def $1($2):\n\t$3" },
          { label: "class", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "class $1:\n\tdef __init__(self, $2):\n\t\t$3" },
          { label: "import", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "import $1" },
          { label: "from", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "from $1 import $2" },
          { label: "if", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "if $1:\n\t$2" },
          { label: "for", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "for $1 in $2:\n\t$3" },
          { label: "while", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "while $1:\n\t$2" },
          { label: "return", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "return $1" },
          { label: "range", kind: monaco.languages.CompletionItemKind.Function, insertText: "range($1)" },
          { label: "len", kind: monaco.languages.CompletionItemKind.Function, insertText: "len($1)" },
        ]
      })
    });

    // Java
    monaco.languages.registerCompletionItemProvider("java", {
      provideCompletionItems: () => ({
        suggestions: [
          { label: "public static void main", kind: monaco.languages.CompletionItemKind.Snippet, insertText: "public static void main(String[] args) {\n\t$1\n}" },
          { label: "System.out.println", kind: monaco.languages.CompletionItemKind.Function, insertText: "System.out.println($1);" },
          { label: "class", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "class $1 {\n\t$2\n}" },
          { label: "interface", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "interface $1 {\n\t$2\n}" },
          { label: "private", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "private $1 $2;" },
          { label: "public", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "public $1 $2($3) {\n\t$4\n}" },
          { label: "String", kind: monaco.languages.CompletionItemKind.Type, insertText: "String $1 = \"$2\";" },
          { label: "int", kind: monaco.languages.CompletionItemKind.Type, insertText: "int $1 = $2;" },
          { label: "if", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "if ($1) {\n\t$2\n}" },
          { label: "for", kind: monaco.languages.CompletionItemKind.Keyword, insertText: "for (int $1 = 0; $1 < $2; $1++) {\n\t$3\n}" },
        ]
      })
    });

    // CSS
    monaco.languages.registerCompletionItemProvider("css", {
      provideCompletionItems: () => ({
        suggestions: [
          { label: "margin", kind: monaco.languages.CompletionItemKind.Property, insertText: "margin: $1;" },
          { label: "padding", kind: monaco.languages.CompletionItemKind.Property, insertText: "padding: $1;" },
          { label: "display", kind: monaco.languages.CompletionItemKind.Property, insertText: "display: $1;" },
          { label: "flex", insertText: "display: flex;\nflex-direction: $1;\njustify-content: $2;\nalign-items: $3;" },
          { label: "grid", insertText: "display: grid;\ngrid-template-columns: $1;\ngap: $2;" },
          { label: "color", kind: monaco.languages.CompletionItemKind.Property, insertText: "color: $1;" },
          { label: "background", kind: monaco.languages.CompletionItemKind.Property, insertText: "background: $1;" },
          { label: "border", kind: monaco.languages.CompletionItemKind.Property, insertText: "border: $1px solid $2;" },
          { label: "border-radius", insertText: "border-radius: $1px;" },
          { label: "@media", insertText: "@media (max-width: $1px) {\n\t$2\n}" },
        ]
      })
    });

    // HTML
    monaco.languages.registerCompletionItemProvider("html", {
      provideCompletionItems: () => ({
        suggestions: [
          { label: "div", insertText: "<div class=\"$1\">\n\t$2\n</div>" },
          { label: "section", insertText: "<section class=\"$1\">\n\t$2\n</section>" },
          { label: "header", insertText: "<header>\n\t$1\n</header>" },
          { label: "footer", insertText: "<footer>\n\t$1\n</footer>" },
          { label: "nav", insertText: "<nav>\n\t$1\n</nav>" },
          { label: "button", insertText: "<button class=\"$1\">$2</button>" },
          { label: "input", insertText: "<input type=\"$1\" placeholder=\"$2\" />" },
          { label: "form", insertText: "<form action=\"$1\" method=\"$2\">\n\t$3\n</form>" },
          { label: "img", insertText: "<img src=\"$1\" alt=\"$2\" />" },
          { label: "a", insertText: "<a href=\"$1\">$2</a>" },
          { label: "ul", insertText: "<ul>\n\t<li>$1</li>\n</ul>" },
          { label: "table", insertText: "<table>\n\t<thead>\n\t\t<tr>\n\t\t\t<th>$1</th>\n\t\t</tr>\n\t</thead>\n\t<tbody>\n\t\t<tr>\n\t\t\t<td>$2</td>\n\t\t</tr>\n\t</tbody>\n</table>" },
        ]
      })
    });

    editor.onDidChangeCursorPosition((e) => {
      onCursorChange?.(e.position.lineNumber, e.position.column);
    });

    if (readOnly) {
      editor.updateOptions({ readOnly: true });
    }
  };

  // Map language to Monaco supported language
  const getMonacoLanguage = (lang) => {
    const map = {
      javascript: "javascript",
      python: "python",
      java: "java",
      css: "css",
      html: "html",
      cpp: "cpp",
      c: "c",
      php: "php"
    };
    return map[lang] || "javascript";
  };

  return (
    <Editor
      height="100%"
      language={getMonacoLanguage(language)}
      theme="codecollab-dark"
      value={code}
      onChange={(value) => setCode(value ?? "")}
      onMount={handleEditorDidMount}
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        wordWrap: "on",
        automaticLayout: true,
        quickSuggestions: { other: true, comments: true, strings: true },
        suggestOnTriggerCharacters: true,
        acceptSuggestionOnEnter: "on",
        tabSize: 2,
        readOnly: readOnly,
        scrollBeyondLastLine: false,
        renderLineHighlight: "all",
        cursorBlinking: "smooth",
        smoothScrolling: true,
        fixedOverflowWidgets: true,
        suggest: {
          showMethods: true,
          showFunctions: true,
          showConstructors: true,
          showFields: true,
          showVariables: true,
          showClasses: true,
          showKeywords: true,
          showSnippets: true,
          filterGraceful: true,
          localityBonus: true,
        },
      }}
    />
  );
}