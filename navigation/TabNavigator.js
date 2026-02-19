import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/Colors";

import HomeScreen from '../screens/HomeScreen';
import ChuvasScreen from '../screens/ChuvasScreen';
import RiosScreen from '../screens/RiosScreen';
import MapaScreen from '../screens/MapaScreen';
import PerfilScreen from '../screens/PerfilScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Chuvas') {
              iconName = focused ? 'rainy' : 'rainy-outline';
            } else if (route.name === 'Rios') {
              iconName = focused ? 'water' : 'water-outline';
            } else if (route.name === 'Mapa') {
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Perfil') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.accent,
          tabBarStyle: {
            backgroundColor: COLORS.secondary,
            borderTopWidth: 2,
            borderTopColor: COLORS.tertiary,
            height: 70,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: 'bold',
          },
          headerStyle: {
            backgroundColor: COLORS.primary,
            elevation: 4,
            shadowOpacity: 0.25,
          },
          headerTintColor: COLORS.secondary,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Início' }}
        />
        <Tab.Screen 
          name="Chuvas" 
          component={ChuvasScreen}
          options={{ title: 'Chuvas' }}
        />
        <Tab.Screen 
          name="Rios" 
          component={RiosScreen}
          options={{ title: 'Rios' }}
        />
        <Tab.Screen 
          name="Mapa" 
          component={MapaScreen}
          options={{ title: 'Mapa' }}
        />
        <Tab.Screen 
          name="Perfil" 
          component={PerfilScreen}
          options={{ title: 'Perfil' }}
        />
      </Tab.Navigator>
    )
}