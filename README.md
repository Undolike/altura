# Altura — cursos de matemáticas gratis

Sitio estático (HTML + JavaScript, sin servidor ni base de datos) con 34 cursos de matemáticas.

- Sin cuentas, sin formularios, sin cookies de seguimiento. El progreso se guarda solo en el navegador de cada persona (`localStorage`).
- Fórmulas con [KaTeX](https://katex.org/) (cargado desde cdnjs con comprobación de integridad).
- Videos de YouTube mediante `youtube-nocookie.com`.

## Seguridad
Es un sitio estático: no hay servidor, login, API ni datos privados que atacar. Además:
- Política de seguridad de contenido (CSP) estricta: solo se ejecuta JavaScript propio y KaTeX.
- KaTeX con SRI (si el archivo cambiara, el navegador lo bloquea).
- Sin scripts en línea, sin formularios, sin llamadas a servidores externos (`connect-src 'none'`).
- Enlaces externos con `noopener noreferrer`.

## Licencia
Todos los derechos reservados. Ver [LICENSE](LICENSE).

## Créditos
Temario basado en el «Atlas de las Matemáticas» del autor. Las explicaciones citan sus fuentes (principalmente Wikipedia, MacTutor, Britannica, MIT, UC Berkeley y Clay Mathematics Institute).
