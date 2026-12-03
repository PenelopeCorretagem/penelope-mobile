# Penelope Mobile

## Requisitos

- Node.js e npm
- Expo CLI via `npx` (incluído no fluxo abaixo)
- Backend Spring acessível pela máquina ou dispositivo que executa o app

## Configuração local

1. Instale as dependências:

   ```sh
   npm install
   ```

2. Crie o arquivo local de ambiente a partir do exemplo:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Edite `.env.local` e configure `EXPO_PUBLIC_API_BASE_URL` com a URL do backend,
   incluindo `/api`. No celular, use o IP da máquina na rede local, por exemplo:
   `http://192.168.1.10:8080/api`. Não use `localhost` para acessar o backend do
   dispositivo físico.

4. Inicie o Expo:

   ```sh
   npm start
   ```

   Para abrir diretamente no Android ou na Web, use `npm run android` ou
   `npm run web`. A URL da API é configurada pelo `.env.local`; não há mais um
   script que detecta automaticamente o IP da máquina.

## Firebase e notificações Android

O arquivo `google-services.json` contém a configuração Firebase do aplicativo
Android. Ele não é uma credencial privada de servidor, mas é específico do
projeto e deve ser obtido no Firebase Console para o aplicativo Android com o
package name configurado em `expo.android.package` no `app.json` (atualmente
`com.penelope.mobile`).

1. Baixe o `google-services.json` correspondente ao aplicativo Android no
   Firebase Console.
2. Coloque-o na raiz do projeto, ao lado de `app.json`.
3. Use `google-services.example.json` apenas como referência de formato: seus
   valores são placeholders e não permitem conectar ao Firebase.

O `app.json` aponta para `./google-services.json`, então o arquivo real precisa
estar presente para gerar o app Android. Para testar push remoto no Android,
use um development build: o Expo Go não oferece suporte a push remoto.

## Assinatura Android/EAS

`credentials.json` contém configuração local de assinatura Android, incluindo
senhas. O arquivo `credentials.example.json` é somente um modelo com valores
fictícios; não o use para assinar builds. Para builds que precisem dessa
configuração:

1. Copie o exemplo para `credentials.json`.
2. Informe os dados reais da sua keystore e ajuste `keystorePath` para o caminho
   local correto.
3. Mantenha o JSON real e a keystore dentro da pasta local `credentials/`.

Não envie `credentials.json`, a keystore, senhas ou outras credenciais privadas
ao GitHub. Se esses dados já tiverem sido publicados, trate-os como expostos e
providencie a rotação/substituição adequada.

## Arquivos locais ignorados pelo Git

Os seguintes arquivos e diretórios são locais e estão no `.gitignore`:

- `.env.local`
- `credentials.json`
- `credentials/`
- `google-services.json`

Os arquivos `*.example.json` e `.env.example` não contêm credenciais reais e
podem ser versionados.
