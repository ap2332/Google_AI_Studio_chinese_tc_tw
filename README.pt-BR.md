# Interface em chinês para o Google AI Studio

[English / All languages](README.md)

Um script de usuário para a versão web do Google AI Studio com chinês tradicional (Taiwan) e chinês simplificado (China). Funciona com [Tampermonkey](https://www.tampermonkey.net/) e [Violentmonkey](https://violentmonkey.github.io/).

## Instalação e troca de idioma

1. Instale um dos gerenciadores, abra [Instalar o script](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js) e confirme a instalação.
2. Abra o [Google AI Studio](https://aistudio.google.com/). Atualize as abas que já estavam abertas após a primeira instalação.
3. No menu da extensão do gerenciador, selecione **繁體中文（台灣）** (tradicional), **简体中文（中国）** (simplificado) ou **原始介面 / 原始界面** (interface original). O idioma inicial é o chinês tradicional (Taiwan). A mudança é imediata e fica salva para o próximo acesso.

## Escopo da tradução

O script abrange rótulos comuns da página inicial, navegação, área de testes e seletor de modelos, configurações de execução, janela de upgrade, histórico, página de criação, apps, chaves de API e limites de taxa. Um dicionário local traduz a interface sem alterar prompts, respostas de modelos, conteúdo do editor ou código. O conteúdo dos artigos da documentação do Google e os textos fora do dicionário permanecem no idioma original. O script não faz solicitações de rede.

Para comunicar uma tradução ausente ou inadequada, informe em Issues o caminho da página e o texto original da interface.

## Autoria e licença

Criado por ap2332 com Codex. O projeto inclui código e traduções gerados por IA. Desde a v1.0.2, adota Apache 2.0 com a permissão adicional No Attribution. Leia o texto completo em [LICENSE.md](LICENSE.md).
