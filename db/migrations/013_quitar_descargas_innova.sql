-- Migration 013: salen de Descargas los productos de Innova (decisión de Kenny,
-- 2026-12-21). Se borran las filas, no se ocultan.
--
-- Lo que había al borrarlas (para la historia, con su conteo de descargas):
--   id 3  innovalite         InnovaSoft Lite     innovasoftlite.exe   40
--   id 4  innovapro          InnovaSoft Pro      innovasoftpro.exe    53
--   id 5  retails            RetailsPOS          retailspos.exe       52
--   id 6  portal-innovasoft  Portal InnovaSoft   https://plataforma.innovasoftlatam.com/
--
-- Los .exe siguen en api/downloads/ del servidor: sin fila ya no se pueden
-- pedir por /api/downloads/{id}/file, y prooq.com/api/ está cerrado desde
-- 0d87893. Borrarlos del servidor queda para infra, con aprobación de Kenny.
-- Idempotente: si las filas ya no están, no hace nada.

DELETE FROM downloads
WHERE slug IN ('innovalite', 'innovapro', 'retails', 'portal-innovasoft');
