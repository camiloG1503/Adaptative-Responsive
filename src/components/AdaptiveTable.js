import React from "react";
import { View, Text, StyleSheet, useWindowDimensions, ScrollView } from "react-native";
import { getLayoutMode } from "../utils/layout";
import { tableData, tableColumns } from "../data/tableData";

/**
 * ========================================
 * TABLA ADAPTATIVA - DECISIÓN DE DISEÑO
 * ========================================
 * 
 * ¿POR QUÉ DOS LAYOUTS COMPLETAMENTE DIFERENTES?
 * 
 * MÓVIL (Cards apiladas):
 * - Pantalla vertical estrecha: difícil leer tablas con muchas columnas
 * - Cards muestran toda la info de forma jerarquizada
 * - Mejor UX: scroll vertical natural en móviles
 * - Texto grande y legible sin zoom
 * 
 * TABLET (Tabla tradicional):
 * - Espacio horizontal abundante: se aprovecha para mostrar más datos
 * - Vista compacta: se ven más registros sin scroll
 * - Comparación visual rápida entre filas
 * - Header de columnas facilita escaneo de información
 * 
 * TÉCNICA IMPLEMENTADA:
 * - NO usamos media queries CSS (no disponibles en React Native)
 * - Renderizado condicional: if (isTablet) retorna JSX diferente
 * - Mismo componente, estructura completamente distinta
 * - Demuestra diseño ADAPTATIVO real
 * ========================================
 */
export default function AdaptiveTable() {
    const { width } = useWindowDimensions();
    const mode = getLayoutMode(width);
    const isTablet = mode === "tablet";

    // Renderizado para TABLET: Tabla tradicional con columnas
    if (isTablet) {
        return (
            <View style={styles.tableContainer}>
                <Text style={styles.tableTitle}>Equipo de trabajo</Text>
                <Text style={styles.tableSubtitle}>Vista: Tabla ({mode})</Text>

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={styles.table}>
                        {/* Header de la tabla */}
                        <View style={styles.tableHeader}>
                            {tableColumns.map((col) => (
                                <View key={col.key} style={[styles.headerCell, { flex: 1 }]}>
                                    <Text style={styles.headerText}>{col.label}</Text>
                                </View>
                            ))}
                        </View>

                        {/* 
                          ========================================
                          FILAS DE DATOS CON ZEBRA STRIPING
                          ========================================
                          
                          DECISION DE DISEÑO: Filas alternadas con colores
                          
                          POR QUE?
                          - Mejora la legibilidad en tablas con muchas filas
                          - Facilita seguir visualmente una fila horizontalmente
                          - Patron estandar en aplicaciones profesionales (Excel, Google Sheets)
                          
                          IMPLEMENTACION:
                          - index % 2 === 0 -> rowEven (blanco)
                          - index % 2 !== 0 -> rowOdd (gris claro)
                          - Badge de estado con colores semanticos (verde/gris)
                          ========================================
                        */}
                        {tableData.map((item, index) => (
                            <View
                                key={item.id}
                                style={[
                                    styles.tableRow,
                                    index % 2 === 0 ? styles.rowEven : styles.rowOdd
                                ]}
                            >
                                <View style={[styles.cell, { flex: 1 }]}>
                                    <Text style={styles.cellText}>{item.nombre}</Text>
                                </View>
                                <View style={[styles.cell, { flex: 1 }]}>
                                    <Text style={styles.cellText}>{item.rol}</Text>
                                </View>
                                <View style={[styles.cell, { flex: 1 }]}>
                                    <Text style={styles.cellTextCenter}>{item.proyectos}</Text>
                                </View>
                                <View style={[styles.cell, { flex: 1 }]}>
                                    <View style={[
                                        styles.badge,
                                        item.estado === "Activo" ? styles.badgeActive : styles.badgeInactive
                                    ]}>
                                        <Text style={styles.badgeText}>{item.estado}</Text>
                                    </View>
                                </View>
                                <View style={[styles.cell, { flex: 1 }]}>
                                    <Text style={styles.cellTextSmall}>{item.ultimaActividad}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        );
    }

    // ========================================
    // RENDERIZADO PARA MOVIL: Cards apiladas
    // ========================================
    // 
    // DECISI\u00d3N DE DISEÑO: Estructura de card en lugar de tabla
    // 
    // JUSTIFICACION:
    // - Pantalla angosta: no caben 5 columnas legiblemente
    // - Cards permiten jerarquía visual (nombre destacado, detalles secundarios)
    // - Mejor accesibilidad tactil (targets mas grandes)
    // - Scroll vertical es mas natural en movil que horizontal
    // 
    // ESTRUCTURA:
    // - Header: Nombre + badge de estado (info mas importante arriba)
    // - Body: Detalles en formato label-value (facil escaneo)
    // - Separación visual con bordes y backgrounds
    // ========================================
    return (
        <View style={styles.tableContainer}>
            <Text style={styles.tableTitle}>Equipo de trabajo</Text>
            <Text style={styles.tableSubtitle}>Vista: Cards ({mode})</Text>

            <View style={styles.cardsContainer}>
                {tableData.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardName}>{item.nombre}</Text>
                            <View style={[
                                styles.badge,
                                item.estado === "Activo" ? styles.badgeActive : styles.badgeInactive
                            ]}>
                                <Text style={styles.badgeText}>{item.estado}</Text>
                            </View>
                        </View>

                        <View style={styles.cardBody}>
                            <View style={styles.cardRow}>
                                <Text style={styles.cardLabel}>Rol:</Text>
                                <Text style={styles.cardValue}>{item.rol}</Text>
                            </View>

                            <View style={styles.cardRow}>
                                <Text style={styles.cardLabel}>Proyectos:</Text>
                                <Text style={styles.cardValue}>{item.proyectos}</Text>
                            </View>

                            <View style={styles.cardRow}>
                                <Text style={styles.cardLabel}>Última actividad:</Text>
                                <Text style={styles.cardValue}>{item.ultimaActividad}</Text>
                            </View>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    tableContainer: {
        marginTop: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: "#ECECF3",
    },
    tableTitle: {
        fontSize: 18,
        fontWeight: "800",
        marginBottom: 4,
    },
    tableSubtitle: {
        fontSize: 11,
        opacity: 0.6,
        marginBottom: 12,
    },

    // Estilos para TABLA (Tablet)
    table: {
        borderRadius: 12,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#E5E5EA",
    },
    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#F5F5F7",
        borderBottomWidth: 2,
        borderBottomColor: "#D1D1D6",
    },
    headerCell: {
        padding: 12,
        justifyContent: "center",
    },
    headerText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#1C1C1E",
        textTransform: "uppercase",
    },
    tableRow: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#E5E5EA",
    },
    rowEven: {
        backgroundColor: "#FFFFFF",
    },
    rowOdd: {
        backgroundColor: "#FAFAFA",
    },
    cell: {
        padding: 12,
        justifyContent: "center",
    },
    cellText: {
        fontSize: 13,
        color: "#1C1C1E",
    },
    cellTextCenter: {
        fontSize: 13,
        color: "#1C1C1E",
        textAlign: "center",
        fontWeight: "600",
    },
    cellTextSmall: {
        fontSize: 12,
        color: "#8E8E93",
    },

    // Estilos para CARDS (Móvil)
    cardsContainer: {
        gap: 12,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E5E5EA",
        padding: 14,
        gap: 10,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    cardName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1C1C1E",
        flex: 1,
    },
    cardBody: {
        gap: 8,
    },
    cardRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    cardLabel: {
        fontSize: 12,
        color: "#8E8E93",
        fontWeight: "600",
    },
    cardValue: {
        fontSize: 13,
        color: "#1C1C1E",
        fontWeight: "500",
    },

    // Estilos compartidos
    badge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
    },
    badgeActive: {
        backgroundColor: "#34C759",
    },
    badgeInactive: {
        backgroundColor: "#8E8E93",
    },
    badgeText: {
        color: "#FFFFFF",
        fontSize: 10,
        fontWeight: "700",
        textTransform: "uppercase",
    },
});
