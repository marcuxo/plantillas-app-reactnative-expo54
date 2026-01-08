import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
  Switch
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import NetInfo from '@react-native-community/netinfo';
import { useRouter } from "expo-router";

// imagen
import logofondo from '../../assets/images/splash-ariztia.png';
import { useAuth } from '@/context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  const { login } = useAuth();
  const router = useRouter();
  console.log(login);
  

  // Verificar conexión a internet
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    // Intentar auto-login al cargar la pantalla
    checkStoredCredentials();

    return () => unsubscribe();
  }, []);

  // Función para verificar credenciales almacenadas
  const checkStoredCredentials = async () => {
    try {
      const storedEmail = await AsyncStorage.getItem('@user_email');
      const storedPassword = await SecureStore.getItemAsync('user_password');
      
      if (storedEmail && storedPassword) {
        setEmail(storedEmail);
        setPassword(storedPassword);
        setRememberMe(true);
        // Auto-login opcional
        // handleLogin(true);
      }
    } catch (error) {
      console.log('Error cargando credenciales:', error);
    }
  };

  // Guardar credenciales de forma segura
  const saveCredentials = async (userEmail, userPassword) => {
    try {
      if (rememberMe) {
        // Guardar email en AsyncStorage (menos sensible)
        await AsyncStorage.setItem('@user_email', userEmail);
        
        // Guardar contraseña en SecureStore (más seguro)
        await SecureStore.setItemAsync('user_password', userPassword);
        
        // También guardar token de sesión si tienes
        const sessionToken = 'generated_token_' + Date.now();
        await SecureStore.setItemAsync('session_token', sessionToken);
        
        // Guardar fecha de login
        await AsyncStorage.setItem('@last_login', new Date().toISOString());
      } else {
        // Limpiar credenciales si no quiere recordar
        await clearCredentials();
      }
    } catch (error) {
      console.log('Error guardando credenciales:', error);
    }
  };

  // Limpiar credenciales almacenadas
  const clearCredentials = async () => {
    try {
      await AsyncStorage.removeItem('@user_email');
      await SecureStore.deleteItemAsync('user_password');
      await SecureStore.deleteItemAsync('session_token');
      await AsyncStorage.removeItem('@last_login');
    } catch (error) {
      console.log('Error limpiando credenciales:', error);
    }
  };

  // Verificar credenciales offline
  const verifyOfflineCredentials = async (userEmail, userPassword) => {
    try {
      const storedEmail = await AsyncStorage.getItem('@user_email');
      const storedPassword = await SecureStore.getItemAsync('user_password');
      
      return storedEmail === userEmail && storedPassword === userPassword;
    } catch (error) {
      return false;
    }
  };

  // Autenticación online (simulada)
  const authenticateOnline = async (userEmail, userPassword) => {
    // Aquí iría tu llamada real a la API =>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

    return new Promise((resolve) => {
      setTimeout(() => {
        // Simular respuesta exitosa
        const success = userEmail === 'usuario@ejemplo.com' && userPassword === 'password123';
        resolve({
          success,
          token: success ? 'token_' + Date.now() : null,
          user: success ? { id: 1, email: userEmail, name: 'Usuario Demo' } : null
        });
      }, 1500);
    });
  };

  // Guardar datos del usuario
  const saveUserData = async (userData) => {
    try {
      await AsyncStorage.setItem('@user_data', JSON.stringify(userData));
      await AsyncStorage.setItem('@is_logged_in', 'true');
    } catch (error) {
      console.log('Error guardando datos del usuario:', error);
    }
  };

const handleLogin = async (isAutoLogin = false) => {
    if (!isAutoLogin && (!email || !password)) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (!isAutoLogin && !/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Error', 'Por favor ingresa un correo válido');
      return;
    }

    setLoading(true);

    try {
      if (isConnected) {
        // Modo online: autenticar con servidor
        const authResult = await authenticateOnline(email, password);
        
        if (authResult.success) {
          // Guardar credenciales si "Recordarme" está activado
          if (rememberMe) {
            await saveCredentials(email, password);
          }
          
          // Guardar datos del usuario
          await saveUserData(authResult.user);
          
          Alert.alert('Éxito', 'Inicio de sesión exitoso');
          // Navegar a la pantalla principal =>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
          // navigation.navigate('Home');
          console.log('Inicio de sesión exitoso')
          await login(authResult.user, authResult.token);
        //   router.replace("/(app)/home")
        } else {
          Alert.alert('Error', 'Credenciales incorrectas');
        }
      } else {
        // Modo offline: verificar credenciales almacenadas
        const isValid = await verifyOfflineCredentials(email, password);
        
        if (isValid) {
          // Recuperar datos del usuario almacenados
          const userDataStr = await AsyncStorage.getItem('@user_data');
          const userData = userDataStr ? JSON.parse(userDataStr) : null;
          
          Alert.alert(
            'Modo Offline',
            'Sesión restaurada desde almacenamiento local'
          );
          // Navegar a la pantalla principal
          // navigation.navigate('Home');
        } else {
          Alert.alert(
            'Sin conexión',
            'No hay credenciales almacenadas. Necesitas conexión a internet para iniciar sesión por primera vez.'
          );
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error durante la autenticación');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Función para cerrar sesión
  const handleLogout = async () => {
    try {
      await clearCredentials();
      await AsyncStorage.setItem('@is_logged_in', 'false');
      Alert.alert('Sesión cerrada', 'Credenciales eliminadas');
    } catch (error) {
      console.log('Error cerrando sesión:', error);
    }
  };

  const rutaPrueba = () => {
    router.replace("/(app)/home")
  }


  return (
    <ImageBackground
      source={logofondo}
      style={styles.backgroundImage}
      blurRadius={1} // Efecto blur nativo de React Native
    >
      <View style={styles.overlay} />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            {/* Indicador de conexión */}
            <View>
              <View/>
              <Text>
                {isConnected ? '🟢' : '🔴'}
              </Text>
            </View>

            <Text style={styles.title}>Iniciar Sesión</Text>
            <Text style={styles.subtitle}>
              {isConnected 
                ? 'Bienvenido de nuevo' 
                : 'Modo offline - Usando credenciales almacenadas'}
            </Text>

            {/* Campo Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Correo Electrónico</Text>
              <TextInput
                style={styles.input}
                placeholder="tu@correo.com"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            {/* Campo Contraseña */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Contraseña</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!loading}
              />
            </View>

            {/* Opción Recordarme */}
            <View>
              <Switch
                value={rememberMe}
                onValueChange={setRememberMe}
                trackColor={{ false: '#767577', true: '#4A90E2' }}
                thumbColor={rememberMe ? '#FFFFFF' : '#F4F3F4'}
                disabled={loading}
              />
              <Text>Recordar mis credenciales</Text>
            </View>

            {/* Botón de Login */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                (!isConnected && !rememberMe) && styles.loginButtonDisabled
              ]}
              onPress={() => handleLogin(false)}
              disabled={loading || (!isConnected && !rememberMe)}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>
                  {isConnected ? 'Ingresar' : 'Ingresar Offline'}
                </Text>
              )}
            </TouchableOpacity>

            {/* Información modo offline */}
            {!isConnected && (
              <View>
                <Text>
                  💡 Solo puedes ingresar offline si antes guardaste tus credenciales con "Recordarme"
                </Text>
              </View>
            )}

            {/* Enlaces adicionales */}
            <View>
              <TouchableOpacity 
                disabled={loading || !isConnected}
                onPress={() => Alert.alert('Recuperar contraseña', 'Funcionalidad disponible solo en línea')}
              >
                <Text style={[
                  styles.linkText
                ]}>
                  ¿Olvidaste tu contraseña?
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                disabled={loading || !isConnected}
                onPress={() => Alert.alert('Registro', 'Funcionalidad disponible solo en línea')}
              >
                <Text style={[
                  styles.linkText
                ]}>
                  ¿No tienes cuenta? <Text>Regístrate</Text>
                </Text>
              </TouchableOpacity>
            </View>

            {/* Botón para limpiar datos (solo desarrollo) */}
            {__DEV__ && (
              <TouchableOpacity
                onPress={handleLogout}
              >
                <Text>[DEV] Limpiar Credenciales</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
                onPress={rutaPrueba}
            >
                <Text>[DEV] Probar Ruta</Text>
            </TouchableOpacity>
            
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.33)',
    borderRadius: 20,
    padding: 30,
    backdropFilter: 'blur(6px)', // Solo funciona en web
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000354ff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#000354ff',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#040232ff',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    color: '#07012fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  loginButton: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
   shadowRadius: 3,
    elevation: 5,
  },
  loginButtonDisabled: {
    backgroundColor: '#0056CC',
    opacity: 0.8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 10,
  },
  linkText: {
    color: '#000000ff',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default Login;