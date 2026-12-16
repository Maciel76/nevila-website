# Nevila Chat • site público

Este diretório é um projeto Next.js autônomo. O destino é **https://nevilachat.com**. Requer Node.js 22 e npm. Não precisa de variáveis de ambiente, acesso ao banco, credenciais, API ou código do aplicativo.

- `npm ci` instala as dependências a partir do lockfile.
- `npm run dev` abre o ambiente local na porta 3010.
- `npm run check` verifica o TypeScript.
- `npm run build` gera os arquivos estáticos em `out/`. Publique apenas o conteúdo de `out/` na raiz do domínio, respeitando os diretórios e seus index.html. Use 404.html para caminhos inexistentes.
- `npm start` serve o resultado na porta 3010. Com esse servidor rodando, execute `npx playwright install chromium` e `npm test`. BASE e CHROME podem indicar outro servidor local e o executável do Chromium.

Os links para **https://nevila.app** ficam em components/links.ts. O cadastro, a entrada, o checkout, os termos completos e os dados da conta pertencem ao aplicativo existente. A demonstração guarda os textos apenas em memória. Não há cookies de autenticação compartilhados.

## Conteúdo

Os preços em components/Plans.tsx exemplificam a configuração inicial do sistema. Confira as ofertas comerciais antes de divulgar. A página de termos é um resumo com link para a versão integral do aplicativo. Verifique os dados de identificação da empresa e o canal de privacidade antes da publicação.

Os arquivos da identidade visual e as ilustrações são cópias locais de materiais da própria Nevila. As fotos dos contatos fictícios vêm de [Random User](https://randomuser.me/photos). Inter está hospedada localmente com a licença em public/inter-license.txt. O arquivo public/gsap.min.js vem de gsap/dist e serve exclusivamente à composição local do HyperFrames.
