import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const provider = new GifViewProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      GifViewProvider.viewType,
      provider
    )
  );
}

class GifViewProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = 'gifView';
  private _view?: vscode.WebviewView;

  constructor(private readonly _extensionUri: vscode.Uri) {}

  resolveWebviewView(webviewView: vscode.WebviewView) {
    this._view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    webviewView.webview.html = this.getHtml();
  }

  private getHtml(): string {
    return /* html */ `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: #1e1e1e;
          }
          img {
            max-width: 100%;
            max-height: 100%;
          }
        </style>
      </head>
      <body>
        <img src="https://media1.tenor.com/m/P-bmt667a_oAAAAd/stick-bug-stick-bugged.gif" alt="gif"/>
      </body>
      </html>`;
  }
}
