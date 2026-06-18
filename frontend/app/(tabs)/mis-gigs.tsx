import { View } from 'react-native';
import { Typography } from '../../src/components/ui/Typography';

export default function MisGigsScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-background px-4">
      <Typography variant="h2" className="text-text mb-2 text-center">
        Mis Gigs
      </Typography>
      <Typography variant="body" className="text-text-muted text-center">
        Acá podrás gestionar los Gigs que ofrecés como Freelancer.
      </Typography>
    </View>
  );
}
