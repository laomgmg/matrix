<<<<<<< HEAD
import { StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import { globalStyles } from '@/styles/global';
import { Link } from 'expo-router';
=======
import ProfileScreen from '@/components/profile/ProfileScreen';
>>>>>>> origin/development

// Shows the signed-in user's profile at the app's root route.
export default function HomeScreen() {
<<<<<<< HEAD
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <Text style={styles.date}>Monday, March 16</Text>

      <Link href= "/settings" >
        <TouchableOpacity style={styles.touchableOpacity}/>
          <Text>Settings</Text>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: '#a0a0b0',
    marginTop: 4,
    marginBottom: 30,
  },
  touchableOpacity: {
    backgroundColor: "pink",
    borderRadius: 6,
  }
});
=======
  return <ProfileScreen />;
}
>>>>>>> origin/development
