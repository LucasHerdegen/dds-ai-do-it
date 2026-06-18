import { View, ScrollView } from 'react-native';
import { Typography } from '../../src/components/ui/Typography';
import { Button } from '../../src/components/ui/Button';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ flexGrow: 1 }}>
      {/* Hero Section */}
      <View className="flex-1 justify-center items-center px-6 py-20">
        <Typography variant="h1" className="text-center mb-4 text-text font-extrabold text-4xl md:text-6xl">
          Conectando talento con{' '}
          <Typography variant="h1" className="text-primary font-extrabold text-4xl md:text-6xl">
            oportunidades
          </Typography>
        </Typography>
        
        <Typography variant="body" className="text-center text-text-muted mb-10 max-w-lg text-lg">
          La plataforma definitiva donde freelancers y clientes colaboran para lograr resultados de alta calidad. Explorá proyectos, conectate y empezá a trabajar hoy.
        </Typography>

        <View className="flex-row justify-center w-full max-w-sm">
          <Button 
            onPress={() => router.push('/(tabs)/explorar')}
            className="flex-1"
            size="lg"
          >
            Explorar Proyectos
          </Button>
        </View>
      </View>

      {/* Feature Section */}
      <View className="bg-surface px-6 py-16">
        <Typography variant="h2" className="text-center mb-10 text-text">
          ¿Por qué elegirnos?
        </Typography>
        
        <View className="gap-6 max-w-4xl mx-auto w-full md:flex-row">
          <View className="bg-background p-6 rounded-2xl border border-border flex-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
            <Typography variant="h3" className="text-primary mb-2">
              🚀 Proyectos Interesantes
            </Typography>
            <Typography variant="body" className="text-text-muted">
              Accedé a oportunidades laborales que impulsarán tu carrera.
            </Typography>
          </View>
          
          <View className="bg-background p-6 rounded-2xl border border-border flex-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
            <Typography variant="h3" className="text-primary mb-2">
              🔒 Pagos Seguros
            </Typography>
            <Typography variant="body" className="text-text-muted">
              Tu trabajo está protegido. Garantizamos que recibas tu dinero a tiempo.
            </Typography>
          </View>

          <View className="bg-background p-6 rounded-2xl border border-border flex-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
            <Typography variant="h3" className="text-primary mb-2">
              ⭐ Reputación Transparente
            </Typography>
            <Typography variant="body" className="text-text-muted">
              Construí tu reputación basada en reseñas reales de tus clientes.
            </Typography>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
