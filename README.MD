# CREACION DE UN NUEVO PROYECTO

```cmd
npx create-expo-app@latest
o
npx create-expo-app medidores-01 --template blank-typescript
o
npx create-expo-app medidores-01 --template

```

```cmd

```

```cmd

```

```cmd
npx expo start
```

# CONFIGURACION DE PROYECTO - SAFEAREA
* proporciona un area segura en header
```cmd
npx expo install react-native-safe-area-context
```
* configuracion

```node
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Content is in safe area.</Text>
    </SafeAreaView>
  );
}
```

# ANIMACIONES

```cmd
npx expo install react-native-reanimated
```
* ejemplo de uso minimo
```node
    import Animated, {
    useSharedValue,
    withTiming,
    useAnimatedStyle,
    Easing,
    } from 'react-native-reanimated';
    import { View, Button, StyleSheet } from 'react-native';

    export default function AnimatedStyleUpdateExample() {
    const randomWidth = useSharedValue(10);

    const config = {
        duration: 500,
        easing: Easing.bezier(0.5, 0.01, 0, 1),
    };

    const style = useAnimatedStyle(() => {
        return {
        width: withTiming(randomWidth.value, config),
        };
    });

    return (
        <View style={styles.container}>
        <Animated.View style={[styles.box, style]} />
        <Button
            title="toggle"
            onPress={() => {
            randomWidth.value = Math.random() * 350;
            }}
        />
        </View>
    );
    }

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    box: {
        width: 100,
        height: 80,
        backgroundColor: 'black',
        margin: 30,
    },
    });

```

# ALMACENAMIENTO DE DATOS

[DOCS](https://docs.expo.dev/develop/user-interface/store-data/)

# EAS-UPDATE
[DOCS](https://docs.expo.dev/eas-update/getting-started/)

# RESTABLECER PROYECTO

```cmd
npm run reset-project
```


# INSTALACION Y CONFIGURACION EAS

## INSTALAR EAS
```cmd
npm install -g eas-cli
```
## INICIO DE SESION
* SI NECESITAS REGISTRARTE HAZ CLIC [AQUI](https://expo.dev/signup)
```cmd
eas login
```
## CONFIGURACION DE PROYECTO
```cmd
eas build:configure
```
## CREA UNA COMPILACION
```cmd
eas build --platform android --profile preview
```
