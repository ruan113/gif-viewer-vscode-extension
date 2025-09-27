# GIF Viewer Extension

## Descrição

O **GIF Viewer** é uma extensão para o Visual Studio Code que permite visualizar e interagir com GIFs diretamente no editor. Esta extensão foi projetada para facilitar o trabalho com arquivos GIF enquanto você desenvolve.

## Funcionalidades

- Exibe mensagens de boas-vindas ao ativar a extensão.
- Comando personalizado para exibir uma mensagem no editor.

## Comandos Disponíveis

### `gif-viewer.helloWorld`
Exibe uma mensagem de "Hello World" no editor.

## Instalação

1. Empacote a extensão usando o comando:
   ```bash
   vsce package
   ```
2. Instale o arquivo `.vsix` gerado no Visual Studio Code:
   - Abra o Command Palette (`Ctrl+Shift+P`).
   - Escolha `Extensions: Install from VSIX`.
   - Selecione o arquivo `.vsix` gerado.

## Uso

1. Após instalar, ative a extensão.
2. Use o Command Palette (`Ctrl+Shift+P`) e procure pelo comando `gif-viewer: Hello World`.
3. Execute o comando para ver a mensagem de boas-vindas.

## Desenvolvimento

Para desenvolver e testar esta extensão:

1. Execute o comando de observação:
   ```bash
   npm run watch
   ```
2. Inicie a depuração no VS Code.
3. Teste a extensão na janela "Extension Development Host".

## Contribuição

Sinta-se à vontade para contribuir com melhorias ou novas funcionalidades. Abra um pull request ou reporte problemas no repositório.

## Licença

Este projeto está licenciado sob a [MIT License](LICENSE).
