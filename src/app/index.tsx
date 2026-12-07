import { Redirect } from 'expo-router';
import { useSession } from '@/context/SessionContext';

export default function IndexRedirect() {
  const { session } = useSession();
  return <Redirect href={session ? '/(tabs)/discover' : '/(auth)/welcome'} />;
}
