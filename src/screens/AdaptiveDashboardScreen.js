import React from "react";
import { View, Text, StyleSheet, useWindowDimensions, FlatList, Pressable, ScrollView } from "react-native";
import StatCard from "../components/StatCard";
import AdaptiveTable from "../components/AdaptiveTable";
import { stats } from "../data/stats";
import { getLayoutMode } from "../utils/layout";
/**
 * ========================================
 * DASHBOARD ADAPTATIVO 
 * ========================================
 * 
 * CAMBIOS ESTRUCTURALES IMPLEMENTADOS:
 * 
 * 1. DETECCIÓN DINÁMICA DE PANTALLA:
 *    - useWindowDimensions() monitorea cambios en tiempo real
 *    - Se recalcula automáticamente al rotar o redimensionar
 * 
 * 2. CAMBIO DE COLUMNAS EN FLATLIST:
 *    - Móvil (<768px): numColumns = 1 (lista vertical)
 *    - Tablet (≥768px): numColumns = 2 (grid de 2 columnas)
 *    - key={numColumns} fuerza re-render completo al cambiar
 * 
 * 3. TABLA ADAPTATIVA:
 *    - Móvil: Cards apiladas (mejor UX en vertical)
 *    - Tablet: Tabla tradicional (aprovecha espacio horizontal)
 * 
 * 4. AJUSTES VISUALES CONDICIONALES:
 *    - maxWidth: 520px (móvil) vs 900px (tablet)
 *    - CTA: 100% ancho (móvil) vs 60% centrado (tablet)
 *    - columnWrapperStyle solo activo en modo tablet
 * 
 * ESTO ES ADAPTATIVO, NO SOLO RESPONSIVE:
 * - No es un simple "flex" que estira contenido
 * - La ESTRUCTURA cambia completamente según el breakpoint
 * - Diferentes componentes renderizados según contexto
 * ========================================
 */
export default function AdaptiveDashboardScreen() {
  const { width, height } = useWindowDimensions();

  // 1) Modo de layout (mobile/tablet) basado en breakpoint de 768px
  const mode = getLayoutMode(width);
  const isTablet = mode === "tablet";

  // 2) Cambio estructural REAL: cantidad de columnas cambia dinámicamente
  const numColumns = isTablet ? 2 : 1;
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={[styles.wrapper, isTablet ? styles.wrapperTablet : styles.wrapperMobile]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Dashboard</Text>
            <Text style={styles.subtitle}>
              Ancho: {Math.round(width)}px | Alto: {Math.round(height)}px | Modo: {mode} | Columnas: {numColumns}
            </Text>
          </View>
          <Pressable style={styles.badge}>
            <Text style={styles.badgeText}>{isTablet ? "Tablet UI" : "Mobile UI"}</Text>
          </Pressable>
        </View>

        {/* 
          ========================================
          FLATLIST ADAPTATIVA - DETALLES TECNICOS
          ========================================
          
          PROPS CLAVE Y SU IMPORTANCIA:
          
          1. numColumns={numColumns}
             - Controla cu\u00e1ntas columnas se renderizan
             - Cambia de 1 a 2 segun breakpoint
          
          2. key={numColumns} **MUY IMPORTANTE**
             - Fuerza a React a recrear el componente completo
             - Sin esto, FlatList NO actualiza el layout al cambiar columnas
             - Es un "truco" necesario para cambios de numColumns dinamicos
          
          3. columnWrapperStyle (solo cuando numColumns > 1)
             - Define gap entre columnas en modo tablet
             - Si se usa con numColumns=1, React lanza warning
             - Por eso es condicional: {isTablet ? styles.columnWrapper : null}
          
          4. scrollEnabled={false}
             - Deshabilitamos scroll interno para que ScrollView padre lo maneje
             - Evita scroll anidado problematico
          ========================================
        */}
        <FlatList
          data={stats}
          key={numColumns}
          numColumns={numColumns}
          keyExtractor={(item) => String(item.id)}
          columnWrapperStyle={isTablet ? styles.columnWrapper : null}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 12 }}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={[styles.cardWrap, isTablet ? styles.cardWrapTablet : styles.cardWrapMobile]}>
              <StatCard label={item.label} value={item.value} hint={item.hint} />
            </View>
          )}
        />

        {/* Tabla adaptativa: Cards en móvil, Tabla en tablet */}
        <AdaptiveTable />

        {/* CTA inferior */}
        <Pressable style={[styles.cta, isTablet ? styles.ctaTablet : styles.ctaMobile]} onPress={() => { }}>
          <Text style={styles.ctaText}>Acción principal</Text>
          <Text style={styles.ctaHint}>TODO: Esto es solo visual, no necesita lógica hoy</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

/**
 * ========================================
 * ESTILOS ADAPTATIVOS - DECISIONES DE DISEÑO
 * ========================================
 * 
 * ESTRATEGIA DE ESTILOS CONDICIONALES:
 * 
 * 1. CONTENCI\u00d3N DE ANCHO (maxWidth):
 *    - wrapperMobile: 520px (lectura comoda en movil)
 *    - wrapperTablet: 900px (aprovecha espacio sin excederse)
 *    - Evita lineas de texto demasiado largas en pantallas grandes
 * 
 * 2. CARDS FLEXIBLES:
 *    - cardWrapMobile: width 100% (ocupa todo el ancho)
 *    - cardWrapTablet: flex 1 (se distribuye en 2 columnas)
 *    - columnWrapper gap: 12px (separacion entre columnas)
 * 
 * 3. CTA RESPONSIVE:
 *    - M\u00f3vil: 100% ancho (facil de tocar en pantalla pequeña)
 *    - Tablet: 60% centrado (mas estatico, sigue siendo clickeable)
 *    - alignSelf: center para centrar en tablet
 * 
 * 4. SEPARACION DE CONCERNS:
 *    - Estilos base comunes para todos
 *    - Modificadores especificos por modo (Mobile/Tablet)
 *    - Aplicados condicionalmente con [style1, condition ? style2 : style3]
 * ========================================
 */
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F7F7FB" },
  pageContent: { padding: 16, alignItems: "center" },
  wrapper: {
    width: "100%",
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECECF3",
    padding: 16,
  },
  wrapperMobile: { maxWidth: 520 },
  wrapperTablet: { maxWidth: 900 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: { fontSize: 24, fontWeight: "900" },
  subtitle: { fontSize: 12, opacity: 0.65, marginTop: 4 },
  badge: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: "#111827" },
  badgeText: { color: "white", fontWeight: "700", fontSize: 12 },
  columnWrapper: { gap: 12 },
  cardWrap: { paddingVertical: 8 },
  cardWrapMobile: { width: "100%" },
  cardWrapTablet: { flex: 1 },
  cta: {
    marginTop: 8,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#111827",
    alignItems: "center",
    gap: 2,
  },
  ctaMobile: { width: "100%" },
  ctaTablet: { width: "60%", alignSelf: "center" },
  ctaText: { color: "white", fontWeight: "800", fontSize: 14 },
  ctaHint: { color: "white", opacity: 0.75, fontSize: 12 },
});