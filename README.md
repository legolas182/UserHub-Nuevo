# UserHub

Aplicación Angular que permite listar usuarios obtenidos desde una API pública (JSONPlaceholder).

## Descripción del Proyecto

UserHub es una aplicación web desarrollada con Angular que muestra una lista de usuarios obtenidos desde la API de JSONPlaceholder. La aplicación implementa interceptores HTTP personalizados y pipes personalizados para mejorar la funcionalidad y la experiencia del usuario.

## Características

- **Listado de usuarios**: Muestra usuarios en tarjetas con información detallada
- **Filtrado por ciudad**: Permite filtrar usuarios por ciudad mediante un campo de búsqueda
- **Capitalización de nombres**: Los nombres se muestran con la primera letra de cada palabra en mayúscula
- **Manejo de errores**: Interceptor HTTP que maneja errores 404 y 500 de forma global
- **Estados de carga**: Indicadores visuales durante la carga de datos

## Requisitos

- Node.js (versión 18 o superior)
- npm o yarn

## Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd UserHub-Nuevo
```

2. Instala las dependencias:
```bash
npm install
```

## Desarrollo

Para iniciar el servidor de desarrollo, ejecuta:

```bash
ng serve
```

Luego navega a `http://localhost:4200/` en tu navegador.

## Interceptor HTTP Personalizado

El proyecto incluye un interceptor HTTP (`custom.interceptor.ts`) que cumple con las siguientes funciones:

1. **Agregar header personalizado**: Añade el header `X-App-Name: UserHub` a todas las peticiones HTTP
2. **Logging de peticiones**: Muestra mensajes en consola antes y después de cada petición:
   - `⏳ Enviando solicitud HTTP...` antes de enviar la petición
   - `✅ Respuesta recibida` cuando la respuesta llega exitosamente
3. **Manejo global de errores**: Captura y muestra mensajes amigables en consola para:
   - Error 404: "❌ Error 404: Recurso no encontrado"
   - Error 500: "❌ Error 500: Error interno del servidor"
   - Otros errores HTTP con mensaje descriptivo

El interceptor está configurado en `app.config.ts` usando `provideHttpClient(withInterceptors([customInterceptor]))`.

## Pipes Personalizados

### 1. capitalizeName

Pipe que capitaliza la primera letra de cada palabra en un nombre completo.

**Ejemplo de uso:**
```html
{{ user.name | capitalizeName }}
```

**Ejemplo de transformación:**
- Entrada: `"juan pérez"`
- Salida: `"Juan Pérez"`

**Ubicación:** `src/app/pipes/capitalize-name.pipe.ts`

### 2. filterByCity

Pipe que filtra un array de usuarios por ciudad.

**Ejemplo de uso:**
```html
<div *ngFor="let user of users | filterByCity: searchCity">
```

**Funcionalidad:**
- Filtra usuarios cuyo nombre de ciudad contenga el texto de búsqueda (case-insensitive)
- Si no se proporciona un término de búsqueda, retorna todos los usuarios

**Ubicación:** `src/app/pipes/filter-by-city.pipe.ts`

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   └── user-list/          # Componente principal que muestra la lista de usuarios
│   ├── interceptors/
│   │   └── custom.interceptor.ts  # Interceptor HTTP personalizado
│   ├── models/
│   │   └── user.model.ts       # Interface del modelo User
│   ├── pipes/
│   │   ├── capitalize-name.pipe.ts    # Pipe para capitalizar nombres
│   │   └── filter-by-city.pipe.ts     # Pipe para filtrar por ciudad
│   ├── services/
│   │   └── user.service.ts     # Servicio para obtener usuarios de la API
│   ├── app.config.ts           # Configuración de la aplicación
│   └── app.ts                  # Componente raíz
```

## API Utilizada

La aplicación utiliza la API pública de JSONPlaceholder:
- **URL:** `https://jsonplaceholder.typicode.com/users`
- **Método:** GET
- **Respuesta:** Array de objetos User

## Tecnologías Utilizadas

- Angular 20.3.0
- TypeScript
- RxJS
- Bootstrap 5.3.8
- HTML5 / CSS3

## Capturas de Pantalla
image.png
image.png
image.png


## Autor

Desarrollado como parte de la actividad de aprendizaje sobre Interceptores y Pipes en Angular.
Angie Arias

## Licencia

Este proyecto es de uso educativo.
