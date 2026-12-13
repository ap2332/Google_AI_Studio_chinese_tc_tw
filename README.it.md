# Interfaccia cinese per Google AI Studio

[English / All languages](README.md)

Uno script utente per la versione web di Google AI Studio con cinese tradizionale (Taiwan) e semplificato (Cina). Funziona con [Tampermonkey](https://www.tampermonkey.net/) e [Violentmonkey](https://violentmonkey.github.io/).

## Installazione e cambio di lingua

1. Installa uno dei gestori, apri [Installa lo script](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js) e conferma l’installazione.
2. Apri [Google AI Studio](https://aistudio.google.com/). Dopo la prima installazione, ricarica le schede già aperte.
3. Nel menu dell’estensione del gestore, scegli **繁體中文（台灣）** (tradizionale), **简体中文（中国）** (semplificato) o **原始介面 / 原始界面** (interfaccia originale). L’impostazione iniziale è il cinese tradizionale (Taiwan). La modifica è immediata e viene salvata per la prossima apertura.

## Ambito della traduzione

Copre le etichette comuni di pagina iniziale, navigazione, area di prova e selettore dei modelli, impostazioni di esecuzione, finestra di upgrade, cronologia, pagina di creazione, app, chiavi API e limiti di frequenza. Un dizionario locale traduce l’interfaccia senza modificare prompt, risposte dei modelli, contenuto dell’editor o codice. Il testo degli articoli della documentazione Google e le stringhe assenti dal dizionario rimangono nella lingua originale. Lo script non invia richieste di rete.

Per segnalare traduzioni mancanti o poco chiare, indica in Issues il percorso della pagina e il testo originale dell’interfaccia.

## Autori e licenza

Realizzato da ap2332 con Codex. Il progetto contiene codice e traduzioni generati dall’IA. Dalla v1.0.2 usa Apache 2.0 con il permesso aggiuntivo No Attribution. Il testo completo è in [LICENSE.md](LICENSE.md).
