import LottieView from "lottie-react-native";
import { useState } from "react";
import {
  Alert, FlatList, KeyboardAvoidingView, Modal, Platform,
  SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View
} from "react-native";
import { Text, XStack, YStack, AnimatePresence } from "tamagui";
import { MotiView } from 'moti';

import { theme } from "@/core/styles/theme";
import { TrabajoTitulacion } from "@/entities/trabajo/model/types";
import { useSession } from "@/features/session/model/useSession";
import { useCreateTrabajo } from "@/features/trabajos/model/useCreateTrabajo";
import { useDeleteTrabajo } from "@/features/trabajos/model/useDeleteTrabajo";
import { useGetTrabajos } from "@/features/trabajos/model/useGetTrabajos";
import { useUpdateTrabajo } from "@/features/trabajos/model/useUpdateTrabajo";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { supabase } from "@/shared/api/supabase";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';


export const HomePage = () => {
  const { user, signOut } = useSession();
  const { data: trabajos = [], isLoading, error } = useGetTrabajos();
  const createTrabajo = useCreateTrabajo();
  const updateTrabajo = useUpdateTrabajo();
  const deleteTrabajo = useDeleteTrabajo();

  // Estados del CRUD
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    titulo: "",
    autor: "",
    carrera: "",
    anio: new Date().getFullYear(),
  });

  // Estados para Cambio de Contraseña
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que deseas salir?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Salir",
          style: "destructive",
          onPress: () => signOut(),
        },
      ]
    );
  };

  const handleChangePassword = async () => {
    if (newPassword.length < 8) {
      Alert.alert("Error", "La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setIsUpdatingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setIsUpdatingPassword(false);

    if (error) {
      Alert.alert("Error", error.message);
    } else {
      Alert.alert("Éxito", "Contraseña actualizada correctamente.");
      setPasswordModalVisible(false);
      setNewPassword("");
    }
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      titulo: "",
      autor: "",
      carrera: "",
      anio: new Date().getFullYear(),
    });
    setModalVisible(true);
  };

  const openEditModal = (trabajo: TrabajoTitulacion) => {
    setEditingId(trabajo.id);
    setFormData({
      titulo: trabajo.titulo,
      autor: trabajo.autor,
      carrera: trabajo.carrera,
      anio: trabajo.anio,
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!formData.titulo || !formData.autor || !formData.carrera) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    try {
      if (editingId) {
        await updateTrabajo.mutateAsync({
          id: editingId,
          titulo: formData.titulo,
          autor: formData.autor,
          carrera: formData.carrera,
          anio: formData.anio,
        });
        Alert.alert("Éxito", "Trabajo actualizado");
      } else {
        await createTrabajo.mutateAsync(formData);
        Alert.alert("Éxito", "Trabajo creado");
      }
      setModalVisible(false);
    } catch (err: any) {
      Alert.alert("Error", err.message || "No se pudo guardar el trabajo");
    }
  };

  const handleDelete = (trabajo: TrabajoTitulacion) => {
    Alert.alert(
      "Eliminar trabajo",
      `¿Eliminar "${trabajo.titulo}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTrabajo.mutateAsync(trabajo.id);
              Alert.alert("Éxito", "Trabajo eliminado");
            } catch (err: any) {
              Alert.alert("Error", err.message || "No se pudo eliminar");
            }
          },
        },
      ]
    );
  };

const renderTrabajoItem = ({ item }: { item: TrabajoTitulacion }) => (
  <MotiView
    from={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}>
    <XStack
      key={item.id}// El key es obligatorio para que AnimatePresence funcione // Tamagui necesita saber qué tipo de animación usar
      enterStyle={{ opacity: 0, scale: 0.10 }} // Cómo entra
      exitStyle={{ opacity: 0, scale: 0.10 }}  // Cómo sale
      backgroundColor={theme.colors.card}
      borderRadius={20}
      padding={16}
      justifyContent="space-between"
      alignItems="center"
      style={theme.shadow.card}
      marginBottom={16}
      borderWidth={1}
      borderColor="rgba(0,0,0,0.03)"
    >
      {/* Columna Izquierda: Información del Trabajo */}
      <YStack flex={1} gap={10} paddingRight={16}>
        <Text fontSize={18} fontWeight="800" color={theme.colors.text} numberOfLines={2}>
          {item.titulo}
        </Text>
        
        <XStack alignItems="center" gap={6}>
          <Text fontSize={14}><Ionicons name="person" size={24} color="black" /></Text>
          <Text fontSize={14} color={theme.colors.textMid} fontWeight="500" numberOfLines={1}>
            {item.autor}
          </Text>
        </XStack>

        {/* Badges (Etiquetas) visuales para Carrera y Año */}
        <XStack gap={8} flexWrap="wrap">
          <XStack backgroundColor="rgba(37, 99, 235, 0.1)" paddingHorizontal={10} paddingVertical={4} borderRadius={12}>
            <Text fontSize={12} color={theme.colors.accent} fontWeight="700">
              <Entypo name="graduation-cap" size={18} color="black" /> {item.carrera}
            </Text>
          </XStack>
          <XStack backgroundColor="rgba(100, 116, 139, 0.1)" paddingHorizontal={10} paddingVertical={4} borderRadius={12}>
            <Text fontSize={12} color={theme.colors.textMuted} fontWeight="700">
              <FontAwesome name="calendar" size={18} color="black" /> {item.anio}
            </Text>
          </XStack>
        </XStack>
      </YStack>

      {/* Columna Derecha: Botones de Acción Interactivos */}
      <YStack gap={10}>
        {/* Botón Editar */}
        <XStack
          backgroundColor="rgba(56, 189, 248, 0.15)"
          width={44}
          height={44}
          borderRadius={22}
          justifyContent="center"
          alignItems="center"
          onPress={() => openEditModal(item)}
          pressStyle={{ scale: 0.9, backgroundColor: "rgba(56, 189, 248, 0.3)" }}
        >
          <Text fontSize={18}><AntDesign name="edit" size={24} color="black" /></Text>
        </XStack>

        {/* Botón Eliminar */}
        <XStack
          backgroundColor="rgba(239, 68, 68, 0.1)"
          width={44}
          height={44}
          borderRadius={22}
          justifyContent="center"
          alignItems="center"
          onPress={() => handleDelete(item)}
          pressStyle={{ scale: 0.9, backgroundColor: "rgba(239, 68, 68, 0.25)" }}
        >
          <Text fontSize={18}><AntDesign name="delete" size={24} color="red" /></Text>
        </XStack>
      </YStack>
    </XStack>
    </MotiView>  
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* --- INICIO DEL DASHBOARD HEADER --- */}
        <YStack
          backgroundColor={theme.colors.primary}
          borderRadius={24}
          padding={20}
          gap={16}
          style={theme.shadow.card}
          marginBottom={10}
        >
          {/* Fila 1: Título y Botones */}
          <XStack justifyContent="space-between" alignItems="center">
            <YStack flex={1}>
              <Text fontSize={26} fontWeight="900" color="#fff" letterSpacing={-0.5}>
                Panel General
              </Text>
              <Text fontSize={13} color="rgba(255,255,255,0.8)" marginTop={2} numberOfLines={1}>
                {user?.email}
              </Text>
            </YStack>

            {/* Botones de acción circulares */}
            <XStack gap={12}>
              <TouchableOpacity onPress={() => setPasswordModalVisible(true)} activeOpacity={0.7}>
                <XStack width={44} height={44} borderRadius={22} backgroundColor="rgba(255,255,255,0.2)" justifyContent="center" alignItems="center">
                  <Text fontSize={18}><Entypo name="key" size={24} color="yellow" /></Text>
                </XStack>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSignOut} activeOpacity={0.7}>
                <XStack width={44} height={44} borderRadius={22} backgroundColor="rgba(239, 68, 68, 0.9)" justifyContent="center" alignItems="center">
                  <Text fontSize={18}><MaterialCommunityIcons name="logout" size={24} color="black" /></Text>
                </XStack>
              </TouchableOpacity>
            </XStack>
          </XStack>

          {/* Línea sutil divisoria */}
          <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.15)" }} />

          {/* Fila 2: Estadísticas */}
          <XStack justifyContent="space-between" alignItems="center">
            <XStack alignItems="center" gap={8}>
              <Text fontSize={20}><Ionicons name="newspaper-sharp" size={24} color="white" /></Text>
              <Text fontSize={15} color="#fff" fontWeight="600">
                Trabajos Registrados
              </Text>
            </XStack>
            
            {/* Medalla (Badge) con el contador real */}
            <YStack backgroundColor="#fff" paddingHorizontal={14} paddingVertical={4} borderRadius={16}>
              <Text fontSize={16} fontWeight="900" color={theme.colors.primary}>
                {trabajos.length}
              </Text>
            </YStack>
          </XStack>
        </YStack>
        {/* --- FIN DEL DASHBOARD HEADER --- */}

        {/* Botón de agregar */}
        <Button onPress={openCreateModal} label="+ Agregar Nuevo Trabajo" />
{/* Loading / Error mejorado */}
        {isLoading && (
          <YStack flex={1} justifyContent="center" alignItems="center">
            <LottieView
              source={{ uri: "https://lottie.host/8013f9c6-1e60-4e04-897f-0b3310068a73/U1w3s6M4pC.json" }}
              autoPlay
              loop
              style={{ width: 120, height: 120 }}
            />
            <Text color={theme.colors.textMuted} marginTop={10}>Cargando repositorio...</Text>
          </YStack>
        )}

        {/* Lista de trabajos o Estado Vacío */}
        {!isLoading && trabajos.length === 0 && (
          <YStack flex={1} justifyContent="center" alignItems="center" gap={16} padding={20}>
            <LottieView
              source={{ uri: "https://lottie.host/ee61b0f3-5b02-429c-8e71-38f01e0b5d1f/K4mlvYvdDw.json" }}
              autoPlay
              loop
              style={{ width: 200, height: 200 }}
            />
            <Text fontSize={18} fontWeight="700" color={theme.colors.text}>
              Repositorio vacío
            </Text>
            <Text fontSize={14} color={theme.colors.textMuted} textAlign="center" lineHeight={20}>
              Aún no tienes trabajos registrados. Presiona el botón de abajo para empezar.
            </Text>
          </YStack>
        )}

        <FlatList
          data={trabajos}
          keyExtractor={(item) => item.id}
          renderItem={renderTrabajoItem}
          scrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>

      {/* ---------------- MODAL DE CRUD ---------------- */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingId ? "Editar Trabajo" : "Nuevo Trabajo"}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm}>
              <Input
                label="Título"
                value={formData.titulo}
                onChangeText={(text) => setFormData({ ...formData, titulo: text })}
                placeholder="Ej: Sistema de gestión de inventario"
              />
              <Input
                label="Autor"
                value={formData.autor}
                onChangeText={(text) => setFormData({ ...formData, autor: text })}
                placeholder="Tu nombre"
              />
              <Input
                label="Carrera"
                value={formData.carrera}
                onChangeText={(text) => setFormData({ ...formData, carrera: text })}
                placeholder="Ej: Desarrollo de Software"
              />
              <Input
                label="Año"
                value={String(formData.anio)}
                onChangeText={(text) =>
                  setFormData({
                    ...formData,
                    anio: parseInt(text) || new Date().getFullYear(),
                  })
                }
                keyboardType="numeric"
                placeholder="2024"
              />
            </ScrollView>

            <View style={styles.modalActions}>
              <Button onPress={() => setModalVisible(false)} label="Cancelar" variant="ghost" />
              <Button
                onPress={handleSave}
                label={createTrabajo.isPending || updateTrabajo.isPending ? "Guardando..." : "Guardar"}
                isLoading={createTrabajo.isPending || updateTrabajo.isPending}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ---------------- MODAL DE CONTRASEÑA ---------------- */}
      <Modal
        animationType="fade"
        transparent
        visible={passwordModalVisible}
        onRequestClose={() => setPasswordModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={[styles.modalContent, { maxHeight: 400 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Cambiar Contraseña</Text>
              <TouchableOpacity onPress={() => setPasswordModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalForm}>
              <Input
                label="Nueva Contraseña"
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Mínimo 8 caracteres"
                secureTextEntry
              />
            </View>

            <View style={styles.modalActions}>
              <Button onPress={() => setPasswordModalVisible(false)} label="Cancelar" variant="ghost" />
              <Button
                onPress={handleChangePassword}
                label={isUpdatingPassword ? "Actualizando..." : "Actualizar Clave"}
                isLoading={isUpdatingPassword}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:              { flex:1, backgroundColor: theme.colors.bg },
  container:         { flex:1, padding:16, gap:16 },
  centerText:        { textAlign:"center", color: theme.colors.textMuted, fontSize:14, marginVertical:24 },
  listContainer:     { gap:12, paddingBottom:120 },
  
  // Trabajo Item
  actionBtn:         { width:40, height:40, borderRadius:8, justifyContent:"center", alignItems:"center" },
  editBtn:           { backgroundColor:"rgba(100, 200, 255, 0.2)" },
  deleteBtn:         { backgroundColor:"rgba(255, 100, 100, 0.2)" },
  actionBtnText:     { fontSize:18 },

  // Empty State Lottie
  lottieEmptyContainer: { width:150, height:150 },
  lottieEmpty:       { width:"100%", height:"100%" },

  // Modal
  modalOverlay:      { flex:1, backgroundColor:"rgba(0,0,0,0.5)", justifyContent:"flex-end" },
  modalContent:      { backgroundColor: theme.colors.bg, borderTopLeftRadius:24, borderTopRightRadius:24,
                       paddingTop:20, paddingHorizontal:20, maxHeight:"90%" },
  modalHeader:       { flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginBottom:16 },
  modalTitle:        { fontSize:20, fontWeight:"800", color: theme.colors.text },
  modalClose:        { fontSize:24, color: theme.colors.textMuted },
  modalForm:         { gap:16, marginBottom:20 },
  modalActions:      { flexDirection:"row", gap:12, marginBottom:20, paddingBottom:20 },
});