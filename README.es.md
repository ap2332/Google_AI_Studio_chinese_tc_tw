# Interfaz en chino para Google AI Studio

[English / All languages](README.md)

Un script de usuario para la versión web de Google AI Studio en chino tradicional (Taiwán) y chino simplificado (China). Funciona con [Tampermonkey](https://www.tampermonkey.net/) y [Violentmonkey](https://violentmonkey.github.io/).

## Instalación y cambio de idioma

1. Instala cualquiera de los gestores, abre [Instalar el script](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js) y confirma la instalación.
2. Abre [Google AI Studio](https://aistudio.google.com/). Si ya tienes pestañas abiertas, actualízalas tras la primera instalación.
3. En el menú de la extensión del gestor, selecciona **繁體中文（台灣）** (tradicional), **简体中文（中国）** (simplificado) o **原始介面 / 原始界面** (interfaz original). Al principio se usa el chino tradicional de Taiwán. El cambio es inmediato y se guarda para la próxima vez.

## Qué se traduce

Incluye etiquetas habituales de inicio, navegación, área de pruebas y selector de modelos, ajustes de ejecución, ventana de actualización, historial, página de creación, aplicaciones, claves de API y límites de frecuencia. El diccionario local traduce la interfaz, sin cambiar indicaciones, respuestas del modelo, contenido del editor ni código. El contenido de los artículos de Google y las cadenas ausentes del diccionario conservan el idioma original. El script no realiza peticiones de red.

Si falta una traducción o detectas un problema de redacción, indica en Issues la ruta de la página y el texto original de la interfaz.

## Autoría y licencia

Creado por ap2332 con Codex. Contiene código y traducciones generados por IA. Desde v1.0.2 se aplica Apache 2.0 con el permiso adicional No Attribution. Los términos completos figuran en [LICENSE.md](LICENSE.md).
