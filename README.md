# VSFIT Personal — Landing Page

Landing page estática, premium, dark e mobile-first, em português do Brasil.
Feita em **HTML + CSS + JavaScript vanilla**, sem frameworks, sem build e sem dependências
(além das fontes do Google carregadas via `link` no HTML).

## Estrutura

```
vsfit-landing/
├── index.html    # Conteúdo, SEO, Open Graph e Twitter Card
├── styles.css    # Design system, responsividade e animações
├── main.js       # Links via CONFIG, reveal, scroll suave e FAQ
├── config.js     # Todos os links clicáveis (EDITE AQUI)
├── README.md     # Este arquivo
└── assets/
    ├── logo.png
    ├── icon.png
    └── screenshots/
        ├── alunos-portrait.png
        ├── treinos-portrait.png
        ├── sessoes-portrait.png
        ├── medida-portrait.png
        ├── performance-portrait.png
        └── vsfit_personal_banner_1024x500.png
```

## Como editar os links (`config.js`)

Todos os links clicáveis da página vêm de `CONFIG`. Abra `config.js` e substitua os placeholders:

```js
const CONFIG = {
  pwa: "COLE_AQUI_URL_DO_PWA",
  apk: "COLE_AQUI_URL_DO_APK",
  whatsapp: "https://wa.me/553488039682",
  privacidade: "https://docs.google.com/document/d/1_I6Sz4RJNVPmYSf-XTXEIhHsJ-_ujwnx2O6YoGDLg7E/view",
  email: "vsfitgym@gmail.com"
};
```

- `pwa` — URL pública do app instalável (PWA). Substitua `COLE_AQUI_URL_DO_PWA`.
- `apk` — URL de download do APK Android. Substitua `COLE_AQUI_URL_DO_APK`.
- `whatsapp`, `privacidade` e `email` — já preenchidos; ajuste se necessário.

Enquanto os placeholders não forem trocados, os botões apontam para `#comece` e ficam marcados
como desabilitados (`aria-disabled="true"`). Nenhuma URL é inventada.

> Não há URLs hardcoded no HTML ou no `main.js`. Para adicionar um novo link, use
> `data-link="chave"` no elemento e adicione a chave em `CONFIG`.

## Abrir localmente

Basta abrir o arquivo `index.html` no navegador (duplo clique). Não é necessário servidor,
instalação ou compilação.

Para testar como em produção, você pode servir a pasta com qualquer servidor estático, por exemplo:

```powershell
npx serve .
```

> O `npx serve` é apenas uma opção de teste local — não faz parte da página e não é necessário
> para o deploy.

## Deploy

### Netlify Drop (mais rápido)

1. Acesse **https://app.netlify.com/drop**.
2. Arraste a pasta `vsfit-landing` inteira para a área indicada.
3. O Netlify publica na hora e gera uma URL `*.netlify.app`.
4. Depois de trocar os placeholders em `config.js`, arraste a pasta novamente para atualizar.

Não há build: o Netlify detecta apenas arquivos estáticos e publica direto.

### GitHub Pages

1. Crie um repositório com os arquivos desta pasta.
2. Envie os arquivos para o branch `main`.
3. No repositório, vá em **Settings → Pages**.
4. Em **Source**, selecione **Deploy from a branch** → branch `main` → pasta `/ (root)`.
5. Salve. A URL será `https://<usuario>.github.io/<repositorio>/`.

Se o site ficar em um subdiretório (como `/<repositorio>/`), os caminhos relativos
(`assets/...`, `styles.css`, `main.js`) continuam funcionando porque todos são relativos.

## Observações

- Fontes: Sora (600/700/800) e Inter (400/500/600) via Google Fonts, com `display=swap`.
- Imagens abaixo da dobra usam `loading="lazy"` e têm `width`/`height` para evitar layout shift.
- Respeita `prefers-reduced-motion`: animações e scroll suave são desligados.
- Barra inferior de ações aparece apenas em telas menores que 720px.
- O `<title>` e as meta descriptions seguem a copy do Hero.
