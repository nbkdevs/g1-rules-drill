// G1 Rules of the Road Drill for VS Code: opens the topic drill in an editor tab.
const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

let panel;

function html(context, webview) {
  let doc = fs.readFileSync(path.join(context.extensionPath, 'panel.html'), 'utf8');
  const uri = (f) => webview.asWebviewUri(vscode.Uri.file(path.join(context.extensionPath, f)));
  doc = doc.replace('{{cspSource}}', webview.cspSource)
    .replace('href="style.css"', `href="${uri('style.css')}"`)
    .replace('src="bank.js"', `src="${uri('bank.js')}"`)
    .replace('src="app.js"', `src="${uri('app.js')}"`);
  return doc;
}

function open(context) {
  if (panel) { panel.reveal(vscode.ViewColumn.Active); return; }
  panel = vscode.window.createWebviewPanel('g1RulesDrill', 'G1 Rules of the Road Drill', vscode.ViewColumn.Active, {
    enableScripts: true,
    retainContextWhenHidden: true,
    localResourceRoots: [vscode.Uri.file(context.extensionPath)],
  });
  panel.iconPath = vscode.Uri.file(path.join(context.extensionPath, 'icon.png'));
  panel.webview.html = html(context, panel.webview);
  panel.onDidDispose(() => { panel = undefined; });
}

function activate(context) {
  context.subscriptions.push(vscode.commands.registerCommand('g1RulesDrill.open', () => open(context)));
  context.subscriptions.push(vscode.commands.registerCommand('g1RulesDrill.topics', async () => {
    open(context);
  }));
}

function deactivate() {}

module.exports = { activate, deactivate };
