import { View, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Typography } from '../../src/components/ui/Typography';
import { Input } from '../../src/components/ui/Input';
import { Button } from '../../src/components/ui/Button';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Gig } from '../../src/types';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEditarGig } from '../../src/hooks/gigs/useEditarGig';
import { Popup } from '../../src/components/ui/Popup';

const editarGigSchema = z.object({
  nombre: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  categoriaId: z.string().min(1, 'Debes seleccionar una categoría'),
  multimediaUrl: z.string().url('Debe ser una URL válida').or(z.literal('')),
  paqueteNombre: z.string().min(1, 'El nombre del paquete es requerido'),
  paqueteDescripcion: z.string().min(1, 'La descripción del paquete es requerida'),
  paquetePrecio: z.coerce.number().min(1, 'El precio debe ser mayor a 0'),
  paqueteDias: z.coerce.number().min(1, 'Debe ser al menos 1 día'),
});

type EditarGigForm = z.infer<typeof editarGigSchema>;

export default function EditarGigScreen() {
  const router = useRouter();
  const { id, gig: gigString } = useLocalSearchParams();
  
  let gig: Gig | null = null;
  try {
    if (gigString) {
      gig = JSON.parse(gigString as string);
    }
  } catch (e) {
    console.error("Error parsing gig", e);
  }

  const { categorias, loadingCats, submitting, actualizarGig } = useEditarGig(gig);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [formData, setFormData] = useState<EditarGigForm | null>(null);

  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm<EditarGigForm>({
    resolver: zodResolver(editarGigSchema),
    defaultValues: {
      nombre: gig?.nombre || '',
      descripcion: gig?.descripcion || '',
      categoriaId: gig?.categoria?.id || '',
      multimediaUrl: gig?.multimedia?.[0] || '',
      paqueteNombre: 'Básico', 
      paqueteDescripcion: 'Descripción del paquete', 
      paquetePrecio: gig?.precioDesde || 0,
      paqueteDias: 1
    }
  });

  const selectedCategoria = watch('categoriaId');

  if (!gig) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <Typography variant="h3">No se pudo cargar el Gig</Typography>
        <Button onPress={() => router.back()} className="mt-4">Volver</Button>
      </View>
    );
  }

  const onPreSubmit = (data: EditarGigForm) => {
    console.log("Form valid. onPreSubmit called with data:", data);
    setFormData(data);
    setShowConfirmPopup(true);
  };

  const handleConfirm = async () => {
    if (!formData) return;
    try {
      await actualizarGig(formData, () => {
        try { Alert.alert('¡Éxito!', 'Tu Gig ha sido actualizado'); } catch(e) { window.alert('¡Éxito! Tu Gig ha sido actualizado'); }
      });
    } catch (error) {
      try { Alert.alert('Error', 'Hubo un problema al actualizar el Gig'); } catch (e) { window.alert('Hubo un problema al actualizar el Gig'); }
    } finally {
      setShowConfirmPopup(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['bottom']}>
      <Stack.Screen options={{ title: 'Editar Gig' }} />
      <ScrollView 
        className="flex-1 p-6" 
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        <Typography variant="h3" className="mb-4 text-text">Información Principal</Typography>
        
        <Controller
          control={control}
          name="nombre"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Título de tu servicio"
              placeholder="Ej: Haré el diseño de tu logo profesional"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.nombre?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="descripcion"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Descripción"
              placeholder="Explicá detalladamente qué incluye tu servicio..."
              multiline
              numberOfLines={4}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.descripcion?.message}
              className="min-h-[100px] text-left"
            />
          )}
        />

        <Typography variant="body" className="font-bold mb-2 mt-4 text-text">Categoría</Typography>
        {loadingCats ? (
          <ActivityIndicator size="small" color="#10B981" />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
            <View className="flex-row gap-2">
              {categorias.map(cat => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setValue('categoriaId', cat.id, { shouldValidate: true })}
                  className={`px-4 py-2 rounded-full border ${selectedCategoria === cat.id ? 'bg-primary/20 border-primary' : 'bg-surface border-border'}`}
                >
                  <Typography variant="body" className={selectedCategoria === cat.id ? 'text-primary font-bold' : 'text-text'}>
                    {cat.nombre}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}
        {errors.categoriaId && <Typography variant="body" className="text-red-500 text-sm mb-4">{errors.categoriaId.message}</Typography>}

        <Controller
          control={control}
          name="multimediaUrl"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="URL de Imagen de Portada (Opcional)"
              placeholder="https://ejemplo.com/imagen.jpg"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.multimediaUrl?.message}
            />
          )}
        />

        <View className="h-[1px] bg-border my-6" />

        <Typography variant="h3" className="mb-4 text-text">Detalles del Paquete</Typography>

        <Controller
          control={control}
          name="paqueteNombre"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Nombre del Paquete"
              placeholder="Ej: Básico / Premium"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.paqueteNombre?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="paqueteDescripcion"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="¿Qué incluye este paquete?"
              placeholder="Ej: Logo en PNG alta resolución + 1 revisión"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.paqueteDescripcion?.message}
            />
          )}
        />

        <View className="flex-row gap-4">
          <View className="flex-1">
            <Controller
              control={control}
              name="paquetePrecio"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Precio ($)"
                  keyboardType="numeric"
                  placeholder="0"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={String(value || '')}
                  error={errors.paquetePrecio?.message}
                />
              )}
            />
          </View>
          <View className="flex-1">
            <Controller
              control={control}
              name="paqueteDias"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Días de Entrega"
                  keyboardType="numeric"
                  placeholder="1"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={String(value || '')}
                  error={errors.paqueteDias?.message}
                />
              )}
            />
          </View>
        </View>

        <Button 
          className="mt-8 mb-4" 
          onPress={handleSubmit(onPreSubmit, (errors) => console.log("Validation errors:", errors))}
        >
          Guardar Cambios
        </Button>
      </ScrollView>

      <Popup
        isOpen={showConfirmPopup}
        title="¿Guardar Cambios?"
        description="Se actualizarán los datos de tu Gig."
        onClose={() => !submitting && setShowConfirmPopup(false)}
        buttons={[
          {
            text: 'Revisar',
            variant: 'ghost',
            onPress: () => setShowConfirmPopup(false)
          },
          {
            text: submitting ? 'Guardando...' : 'Sí, Guardar',
            onPress: handleConfirm
          }
        ]}
      />
    </SafeAreaView>
  );
}
