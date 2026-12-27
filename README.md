# RED CORPORATION — Night City Database

Projeto web estático, responsivo, com identidade visual inspirada em interfaces de RPG cyberpunk.

## O que já funciona
- Navegação entre Dashboard, Personagens, Campanhas, Biblioteca, Arsenal, Cyberware, Veículos e Dados.
- CRUD local (criar, editar, excluir) dos registros e persistência no `localStorage`.
- Pesquisa e filtro de armas e Cyberware.
- Rolagem configurável de dados e teste contra DT.
- Tela de autenticação pronta para conectar ao Supabase; em modo demonstração, permite entrar localmente sem conta.
- SQL inicial com tabelas e políticas RLS para separar dados por usuário.

## Publicar no GitHub Pages
1. Crie um repositório novo.
2. Envie todos os arquivos e pastas mantendo a estrutura.
3. Em **Settings → Pages**, escolha `Deploy from a branch`, branch `main` e pasta `/ (root)`.
4. Salve e aguarde a publicação.

## Configurar Supabase
1. No Supabase, copie Project URL e Publishable key.
2. Abra `app.js` e substitua:
   - `COLE_AQUI_SUA_PROJECT_URL`
   - `COLE_AQUI_SUA_PUBLISHABLE_KEY`
3. No SQL Editor do Supabase, execute `supabase/schema.sql`.
4. Em Authentication → URL Configuration, adicione a URL do GitHub Pages em Site URL e Redirect URLs.
5. O cadastro/login passam a usar Supabase Auth.

**Segurança:** nunca coloque Secret key ou service_role no navegador. Use somente Publishable key. RLS deve permanecer habilitado.

## Limitação importante desta edição
Esta é uma base funcional completa de interface e CRUD local, mas ainda não inclui sincronização em nuvem do CRUD nem os catálogos históricos completos de 193 armas e 90 implantes do projeto anterior. Esses dados não estavam anexados a esta conversa, então não foram inventados. Para preservar exatamente o catálogo original, importe os arquivos originais ou envie o ZIP anterior. A autenticação Supabase funciona após configuração; sincronização multiusuário dos registros precisa ser ligada ao schema antes de uso público.

## Estrutura
- `index.html` — interface e módulos.
- `style.css` — tema responsivo.
- `app.js` — navegação, CRUD local, autenticação, ferramentas.
- `supabase/schema.sql` — banco e políticas RLS.
