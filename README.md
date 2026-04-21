# Vulk Engenharia

Website institucional da Vulk Engenharia - Especialistas em laudos técnicos NR-13, NR-12, PPCI, PMOC e serviços de engenharia em Campo Grande, MS.

**Live:** https://vulkengenharia.com.br

---

## Stack

- HTML5 semântico
- CSS3 (vanilla, sem frameworks)
- JavaScript ES6+ (vanilla)
- PWA (Progressive Web App)

---

## Features

- **SEO otimizado** - Schema.org, Open Graph, meta tags completas
- **PWA** - Manifest.json, ícones, tema colorido, installable
- **Performance** - Lazy loading, preconnect, CSS/JS minificado
- **UX Premium**
  - Parallax scroll no hero
  - Cards 3D tilt effect
  - Botão WhatsApp flutuante com pulse animation
  - Scroll progress bar
  - Back to top button
  - Modal de serviços com animações
- **100% Responsivo** - Mobile-first, breakpoints otimizados
- **Cross-browser** - Prefixos vendor, fallbacks para IE

---

## Estrutura

```
/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos (36KB)
├── js/
│   └── script.js       # Lógica (16KB)
├── logo.png            # Logo (452KB)
├── manifest.json       # PWA manifest
├── robots.txt          # Diretivas SEO
└── sitemap.xml         # Mapa do site
```

---

## Serviços

| Serviço | Norma/Regulamentação |
|---------|---------------------|
| Laudo Técnico NR-13 | Vasos de pressão, caldeiras, tubulações |
| Laudo Técnico NR-12 | Máquinas e equipamentos |
| Linha de Vida | NR-35 - Trabalho em altura |
| PMOC | Lei 13.589/2018 - Ar-condicionado |
| PPCI | Corpo de Bombeiros - Combate a incêndio |
| Calibração | Manômetros e válvulas PSV |

---

## Contato

- **WhatsApp:** +55 67 98424-0071
- **Email:** marcus@vulkengenharia.com.br
- **Localização:** Campo Grande, MS

---

## Desenvolvimento

```bash
# Clone
git clone https://github.com/gabrielweb7/vulkengenharia.com.br.git

# Acesse
cd vulkengenharia.com.br

# Abra no navegador
open index.html
```

---

## Deploy

### Opção 1: FTP/SFTP Manual
```bash
# Via SCP
scp -r . user@vulkengenharia.com.br:/public_html/
```

### Opção 2: Deploy Automatizado (update.php)

**Requisito:** Configurar SSH no Hostgator

**Passo 1 - Hostgator (Terminal):**
```bash
# Acesse o terminal do Hostgator via cPanel ou SSH
# Gere a chave SSH:
ssh-keygen -t ed25519 -C "deploy@vulk" -f ~/.ssh/id_ed25519

# Veja a chave pública:
cat ~/.ssh/id_ed25519.pub
# Copie o conteúdo (começa com ssh-ed25519...)
```

**Passo 2 - GitHub:**
1. Vá em: `github.com/gabrielweb7/vulkengenharia.com.br` → **Settings**
2. Clique em **Deploy keys** (ou **SSH and GPG keys**)
3. **Add deploy key**
4. Cole a chave pública do Hostgator
5. ✅ Marque **Allow write access** (opcional, mas recomendado)

**Passo 3 - Teste:**
```bash
# No Hostgador, teste a conexão:
ssh -T git@github.com
# Deve retornar: "Hi gabrielweb7! You've successfully authenticated..."
```

**Passo 4 - Update:**
1. Suba o `update.php` para o Hostgator
2. Acesse: `https://vulkengenharia.com.br/update.php`
3. Pronto! O site será atualizado do GitHub automaticamente

---

## Licença

Propriedade da **Vulk Engenharia LTDA**. Todos os direitos reservados.

---

**© 2025 Vulk Engenharia** | Campo Grande, MS - Brasil
