/**
 * ========================================
 * DECISIÓN DE DISEÑO: BREAKPOINT
 * ========================================
 * 
 * BREAKPOINT ELEGIDO: 768px
 * 
 * ¿POR QUÉ 768px?
 * - Es el estándar de la industria para diferenciar móvil de tablet
 * - iPad en portrait tiene 768px de ancho
 * - Coincide con Bootstrap y otros frameworks CSS
 * - Proporciona suficiente espacio para layout de 2 columnas
 * 
 * ALTERNATIVAS CONSIDERADAS:
 * - 600px: Muy pequeño, no hay suficiente espacio para 2 columnas cómodas
 * - 1024px: Muy grande, desperdiciaríamos espacio en tablets
 * 
 * Esta función centraliza la lógica del breakpoint para mantener
 * consistencia en toda la aplicación.
 * ========================================
 */
export function getLayoutMode(width) {
  return width >= 768 ? "tablet" : "mobile";
}