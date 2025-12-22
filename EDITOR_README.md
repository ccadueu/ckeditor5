# 📝 Editor de Texto - CKEditor 5

Editor de texto rico e profissional construído com CKEditor 5, incluindo versão standalone e modular.

## 📁 Arquivos Criados

### 1. `editor.html`
Editor de texto standalone completo e pronto para uso.

**Recursos:**
- Interface moderna e responsiva
- Editor CKEditor 5 totalmente configurado
- Salvamento automático a cada 30 segundos
- Salvamento no localStorage
- Exportação para arquivo HTML
- Visualização do código HTML
- Design gradient moderno

**Como usar:**
```bash
# Abrir diretamente no navegador
open editor.html
# ou
xdg-open editor.html
```

### 2. `editor.js`
Módulo JavaScript orientado a objetos para gerenciar o editor.

**Classe:** `TextEditor`

**Métodos principais:**
- `init()` - Inicializa o editor
- `getContent()` - Retorna o conteúdo HTML
- `setContent(content)` - Define o conteúdo
- `clear()` - Limpa o editor
- `save()` - Salva no localStorage
- `exportAsHTML(filename)` - Exporta como HTML
- `exportAsText(filename)` - Exporta como texto
- `exportAsJSON(filename)` - Exporta como JSON
- `getStats()` - Retorna estatísticas do documento
- `showStats()` - Exibe estatísticas em alert
- `destroy()` - Destrói o editor

**Exemplo de uso:**
```javascript
// Criar instância
const myEditor = new TextEditor('#editor', {
    autoSaveInterval: 30000,
    storageKey: 'myContent',
    language: 'pt-br'
});

// Inicializar
await myEditor.init();

// Usar métodos
const content = myEditor.getContent();
myEditor.setContent('<p>Novo conteúdo</p>');
myEditor.save();
myEditor.exportAsHTML('meu-documento.html');
const stats = myEditor.getStats();
```

### 3. `editor-modular.html`
Exemplo completo usando o módulo `editor.js`.

**Recursos:**
- Arquitetura modular
- Painel de controles
- Estatísticas em tempo real
- Múltiplos formatos de exportação (HTML, TXT, JSON)
- Interface profissional
- Salvamento manual e automático

**Como usar:**
```bash
# Abrir diretamente no navegador
open editor-modular.html
# ou
xdg-open editor-modular.html
```

## 🚀 Funcionalidades

### Editor Standalone (`editor.html`)
✅ Formatação rica de texto (negrito, itálico, sublinhado, etc.)
✅ Títulos e subtítulos (H1-H4)
✅ Listas numeradas e com marcadores
✅ Links e imagens
✅ Tabelas
✅ Blocos de código
✅ Citações (blockquote)
✅ Cores de fonte e fundo
✅ Alinhamento de texto
✅ Desfazer/Refazer
✅ Buscar e substituir
✅ Salvamento automático
✅ Exportação HTML

### Editor Modular (`editor-modular.html`)
Inclui todos os recursos acima, mais:
✅ Exportação em múltiplos formatos (HTML, TXT, JSON)
✅ Estatísticas do documento:
   - Contagem de palavras
   - Contagem de caracteres
   - Contagem de parágrafos
   - Contagem de sentenças
✅ API programática via classe TextEditor
✅ Arquitetura modular e extensível

## 🎨 Características Visuais

- Design moderno com gradiente roxo/azul
- Interface responsiva
- Animações suaves nos botões
- Modais para visualização de conteúdo
- Painel de estatísticas em tempo real
- Tema claro e limpo

## 💾 Salvamento

### Automático
- Salva no localStorage a cada 30 segundos
- Salva antes de fechar a página
- Restaura conteúdo ao reabrir

### Manual
- Botão "Salvar" para salvamento manual
- Exportação para arquivos HTML, TXT ou JSON

## 📊 Estatísticas

O editor modular fornece estatísticas em tempo real:
- **Palavras**: Contagem total de palavras
- **Caracteres**: Com e sem espaços
- **Parágrafos**: Número de parágrafos
- **Sentenças**: Número de sentenças

## 🔧 Configuração

### Personalizar o Editor

Para personalizar a configuração do CKEditor, edite o método `getConfig()` em `editor.js`:

```javascript
getConfig() {
    return {
        toolbar: {
            items: [
                // Adicione ou remova itens da toolbar
                'heading',
                'bold',
                'italic',
                // ...
            ]
        },
        language: 'pt-br', // Altere o idioma
        // Outras configurações...
    };
}
```

### Alterar Intervalo de Salvamento

```javascript
const myEditor = new TextEditor('#editor', {
    autoSaveInterval: 60000, // 60 segundos
});
```

## 🌐 CDN Utilizado

```html
<script src="https://cdn.ckeditor.com/ckeditor5/38.1.1/classic/ckeditor.js"></script>
```

## 📖 Documentação CKEditor 5

Para mais informações sobre o CKEditor 5:
- [Documentação Oficial](https://ckeditor.com/docs/ckeditor5/latest/)
- [API Reference](https://ckeditor.com/docs/ckeditor5/latest/api/)
- [Guias](https://ckeditor.com/docs/ckeditor5/latest/installation/index.html)

## 🎯 Casos de Uso

1. **Blog ou CMS**: Use como editor para criar posts
2. **Aplicações Web**: Integre em formulários que precisam de texto rico
3. **Documentação**: Crie e edite documentos formatados
4. **Emails**: Componha emails com formatação HTML
5. **Notas**: Sistema de anotações com formatação

## 🔒 Armazenamento

Os dados são salvos no **localStorage** do navegador:
- Chave padrão: `editorContent` (editor.html)
- Chave configurável: definida via opções (editor-modular.html)
- Persiste entre sessões
- Específico por domínio

## ⚙️ Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- Conexão com internet (para carregar CKEditor via CDN)

## 🚀 Início Rápido

1. **Editor Simples:**
   ```bash
   # Abra o arquivo no navegador
   open editor.html
   ```

2. **Editor Modular:**
   ```bash
   # Certifique-se de que editor.js está no mesmo diretório
   open editor-modular.html
   ```

3. **Integração em Projeto:**
   ```html
   <!-- Inclua os scripts -->
   <script src="https://cdn.ckeditor.com/ckeditor5/38.1.1/classic/ckeditor.js"></script>
   <script src="editor.js"></script>

   <!-- Use o editor -->
   <div id="meu-editor"></div>

   <script>
       const editor = new TextEditor('#meu-editor');
       editor.init();
   </script>
   ```

## 📝 Exemplos de Código

### Exemplo 1: Editor Básico
```javascript
const editor = new TextEditor('#editor');
await editor.init();
```

### Exemplo 2: Com Configurações
```javascript
const editor = new TextEditor('#editor', {
    autoSaveInterval: 60000,
    storageKey: 'meuConteudo',
    language: 'pt-br'
});
await editor.init();
```

### Exemplo 3: Manipulação de Conteúdo
```javascript
// Definir conteúdo
editor.setContent('<h1>Meu Título</h1><p>Meu conteúdo</p>');

// Obter conteúdo
const html = editor.getContent();

// Obter estatísticas
const stats = editor.getStats();
console.log(`Palavras: ${stats.words}`);

// Exportar
editor.exportAsHTML('documento.html');
editor.exportAsText('documento.txt');
editor.exportAsJSON('documento.json');
```

### Exemplo 4: Eventos
```javascript
// Após inicializar, você pode acessar o editor CKEditor diretamente
await editor.init();

// Escutar mudanças
editor.editor.model.document.on('change:data', () => {
    console.log('Conteúdo alterado!');
    const stats = editor.getStats();
    console.log(`${stats.words} palavras`);
});
```

## 🎨 Personalização Visual

Para personalizar o visual, edite os estilos CSS nos arquivos HTML ou crie seu próprio arquivo CSS.

### Alterar Cores do Tema
```css
/* Gradient de fundo */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cor primária dos botões */
.btn-primary {
    background: #667eea;
}
```

## 🐛 Solução de Problemas

### Editor não carrega
- Verifique a conexão com internet
- Verifique o console do navegador para erros
- Certifique-se de que o CDN está acessível

### Conteúdo não salva
- Verifique se localStorage está habilitado
- Verifique o espaço disponível no localStorage
- Verifique permissões do navegador

### Estatísticas incorretas
- As estatísticas são calculadas do texto puro (sem HTML)
- Atualize manualmente clicando no botão "Estatísticas"

## 📄 Licença

Este projeto usa CKEditor 5, que é licenciado sob GPL 2.0 ou posterior.
Para uso comercial, consulte: https://ckeditor.com/legal/ckeditor-oss-license

## 🤝 Contribuindo

Sinta-se livre para melhorar e adaptar este editor às suas necessidades!

## 📞 Suporte

Para questões sobre CKEditor 5:
- [Documentação](https://ckeditor.com/docs/ckeditor5/latest/)
- [Forum](https://github.com/ckeditor/ckeditor5/discussions)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/ckeditor5)

---

**Desenvolvido com ❤️ usando CKEditor 5**
