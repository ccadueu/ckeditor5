/**
 * Editor de Texto - CKEditor 5
 * Módulo JavaScript para gerenciamento do editor
 */

class TextEditor {
    constructor(elementSelector, options = {}) {
        this.elementSelector = elementSelector;
        this.editor = null;
        this.autoSaveInterval = options.autoSaveInterval || 30000; // 30 segundos
        this.storageKey = options.storageKey || 'editorContent';
        this.language = options.language || 'pt-br';
        this.autoSaveTimer = null;
    }

    /**
     * Inicializa o editor
     */
    async init() {
        try {
            const element = document.querySelector(this.elementSelector);
            if (!element) {
                throw new Error(`Elemento ${this.elementSelector} não encontrado`);
            }

            this.editor = await ClassicEditor.create(element, this.getConfig());

            console.log('✅ Editor inicializado com sucesso!', this.editor);

            // Iniciar salvamento automático
            this.startAutoSave();

            // Restaurar conteúdo salvo
            this.restoreContent();

            return this.editor;
        } catch (error) {
            console.error('❌ Erro ao inicializar o editor:', error);
            throw error;
        }
    }

    /**
     * Retorna a configuração do editor
     */
    getConfig() {
        return {
            toolbar: {
                items: [
                    'heading',
                    '|',
                    'bold',
                    'italic',
                    'underline',
                    'strikethrough',
                    '|',
                    'fontSize',
                    'fontFamily',
                    'fontColor',
                    'fontBackgroundColor',
                    '|',
                    'link',
                    'uploadImage',
                    'insertTable',
                    'blockQuote',
                    'codeBlock',
                    '|',
                    'alignment',
                    '|',
                    'bulletedList',
                    'numberedList',
                    'outdent',
                    'indent',
                    '|',
                    'undo',
                    'redo',
                    '|',
                    'findAndReplace'
                ],
                shouldNotGroupWhenFull: true
            },
            language: this.language,
            image: {
                toolbar: [
                    'imageTextAlternative',
                    'toggleImageCaption',
                    'imageStyle:full',
                    'imageStyle:side'
                ]
            },
            table: {
                contentToolbar: [
                    'tableColumn',
                    'tableRow',
                    'mergeTableCells',
                    'tableCellProperties',
                    'tableProperties'
                ]
            },
            heading: {
                options: [
                    { model: 'paragraph', title: 'Parágrafo', class: 'ck-heading_paragraph' },
                    { model: 'heading1', view: 'h1', title: 'Título 1', class: 'ck-heading_heading1' },
                    { model: 'heading2', view: 'h2', title: 'Título 2', class: 'ck-heading_heading2' },
                    { model: 'heading3', view: 'h3', title: 'Título 3', class: 'ck-heading_heading3' },
                    { model: 'heading4', view: 'h4', title: 'Título 4', class: 'ck-heading_heading4' }
                ]
            },
            fontSize: {
                options: [
                    'tiny',
                    'small',
                    'default',
                    'big',
                    'huge'
                ]
            },
            fontFamily: {
                options: [
                    'default',
                    'Arial, Helvetica, sans-serif',
                    'Courier New, Courier, monospace',
                    'Georgia, serif',
                    'Lucida Sans Unicode, Lucida Grande, sans-serif',
                    'Tahoma, Geneva, sans-serif',
                    'Times New Roman, Times, serif',
                    'Trebuchet MS, Helvetica, sans-serif',
                    'Verdana, Geneva, sans-serif'
                ]
            }
        };
    }

    /**
     * Obtém o conteúdo HTML do editor
     */
    getContent() {
        if (!this.editor) {
            console.warn('⚠️ Editor não inicializado');
            return '';
        }
        return this.editor.getData();
    }

    /**
     * Define o conteúdo do editor
     */
    setContent(content) {
        if (!this.editor) {
            console.warn('⚠️ Editor não inicializado');
            return;
        }
        this.editor.setData(content);
    }

    /**
     * Limpa o conteúdo do editor
     */
    clear() {
        if (!this.editor) {
            console.warn('⚠️ Editor não inicializado');
            return;
        }
        this.editor.setData('');
    }

    /**
     * Salva o conteúdo no localStorage
     */
    save() {
        const content = this.getContent();
        try {
            localStorage.setItem(this.storageKey, content);
            console.log('💾 Conteúdo salvo no localStorage');
            return true;
        } catch (error) {
            console.error('❌ Erro ao salvar no localStorage:', error);
            return false;
        }
    }

    /**
     * Restaura o conteúdo do localStorage
     */
    restoreContent() {
        try {
            const savedContent = localStorage.getItem(this.storageKey);
            if (savedContent && this.editor) {
                const restore = confirm('📄 Conteúdo salvo encontrado! Deseja restaurá-lo?');
                if (restore) {
                    this.setContent(savedContent);
                    console.log('✅ Conteúdo restaurado');
                }
            }
        } catch (error) {
            console.error('❌ Erro ao restaurar conteúdo:', error);
        }
    }

    /**
     * Inicia o salvamento automático
     */
    startAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
        }

        this.autoSaveTimer = setInterval(() => {
            this.save();
            console.log('🔄 Salvamento automático realizado');
        }, this.autoSaveInterval);

        console.log(`⏰ Salvamento automático ativado (${this.autoSaveInterval / 1000}s)`);
    }

    /**
     * Para o salvamento automático
     */
    stopAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
            this.autoSaveTimer = null;
            console.log('⏸️ Salvamento automático desativado');
        }
    }

    /**
     * Exporta o conteúdo como arquivo HTML
     */
    exportAsHTML(filename = 'documento.html') {
        const content = this.getContent();
        const blob = new Blob([this.wrapHTML(content)], { type: 'text/html' });
        this.downloadBlob(blob, filename);
    }

    /**
     * Exporta o conteúdo como arquivo de texto
     */
    exportAsText(filename = 'documento.txt') {
        const content = this.getContent();
        const textContent = this.stripHTML(content);
        const blob = new Blob([textContent], { type: 'text/plain' });
        this.downloadBlob(blob, filename);
    }

    /**
     * Exporta o conteúdo como JSON
     */
    exportAsJSON(filename = 'documento.json') {
        const data = {
            content: this.getContent(),
            metadata: {
                created: new Date().toISOString(),
                wordCount: this.getWordCount(),
                characterCount: this.getCharacterCount()
            }
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        this.downloadBlob(blob, filename);
    }

    /**
     * Envolve o conteúdo em uma estrutura HTML completa
     */
    wrapHTML(content) {
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Documento</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    ${content}
</body>
</html>`;
    }

    /**
     * Remove tags HTML do conteúdo
     */
    stripHTML(html) {
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    }

    /**
     * Faz download de um blob
     */
    downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        console.log(`📥 Arquivo ${filename} baixado`);
    }

    /**
     * Obtém a contagem de palavras
     */
    getWordCount() {
        const text = this.stripHTML(this.getContent());
        return text.trim().split(/\s+/).filter(word => word.length > 0).length;
    }

    /**
     * Obtém a contagem de caracteres
     */
    getCharacterCount() {
        const text = this.stripHTML(this.getContent());
        return text.length;
    }

    /**
     * Obtém estatísticas do documento
     */
    getStats() {
        const content = this.getContent();
        const text = this.stripHTML(content);

        return {
            words: this.getWordCount(),
            characters: text.length,
            charactersWithSpaces: text.length,
            charactersWithoutSpaces: text.replace(/\s/g, '').length,
            paragraphs: content.split('</p>').length - 1,
            sentences: text.split(/[.!?]+/).filter(s => s.trim().length > 0).length
        };
    }

    /**
     * Exibe as estatísticas do documento
     */
    showStats() {
        const stats = this.getStats();
        const message = `
📊 Estatísticas do Documento:

📝 Palavras: ${stats.words}
🔤 Caracteres (com espaços): ${stats.charactersWithSpaces}
🔡 Caracteres (sem espaços): ${stats.charactersWithoutSpaces}
📄 Parágrafos: ${stats.paragraphs}
📋 Sentenças: ${stats.sentences}
        `;
        alert(message);
        return stats;
    }

    /**
     * Destrói o editor
     */
    async destroy() {
        if (this.editor) {
            this.stopAutoSave();
            await this.editor.destroy();
            this.editor = null;
            console.log('🗑️ Editor destruído');
        }
    }
}

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.TextEditor = TextEditor;
}

// Exportar para módulos ES6
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TextEditor;
}
