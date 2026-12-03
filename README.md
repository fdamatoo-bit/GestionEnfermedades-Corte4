\# Gestión de Enfermedades — Corte 4



Aplicación móvil desarrollada para la asignatura \*\*Desarrollo de Aplicaciones Móviles\*\* de la Universidad de Cartagena.



\## Información del estudiante



| Dato | Información |

|---|---|

| \*\*Estudiante\*\* | Fabrizio Antonio D'Amato Osorio |

| \*\*Código\*\* | 7502310019 |

| \*\*Correo institucional\*\* | fdamatoo@unicartagena.edu.co |

| \*\*Ejercicio\*\* | 9 — Gestión de Enfermedades |

| \*\*Actividad\*\* | Corte 4 |



\## Descripción



\*\*Gestión de Enfermedades\*\* es una aplicación móvil desarrollada con \*\*Ionic y Angular\*\*, empaquetada para Android mediante \*\*Capacitor\*\*.



La aplicación consume una \*\*API REST desarrollada con Spring Boot\*\* y utiliza una base de datos \*\*PostgreSQL alojada en Render\*\*, permitiendo gestionar usuarios y enfermedades desde una aplicación Android.



\## Tecnologías utilizadas



\- Ionic

\- Angular

\- TypeScript

\- Capacitor

\- Android

\- Spring Boot

\- PostgreSQL

\- Render

\- Git

\- GitHub



\## Funcionalidades



La aplicación incluye:



\- Inicio de sesión de usuarios.

\- Recuperación de contraseña mediante correo electrónico.

\- CRUD de usuarios.

\- CRUD de enfermedades.

\- Consulta de enfermedades por nivel de gravedad.

\- Consulta de enfermedades según su condición de contagio.

\- Consulta de usuarios por nombre.

\- Consulta de usuarios por correo electrónico.

\- Comunicación con API REST.

\- Persistencia de información en PostgreSQL.

\- Ejecución como aplicación Android mediante Capacitor.



\## Entidades principales



\### Usuario



La entidad Usuario contiene los siguientes campos:



\- `username`

\- `password`

\- `nombre`

\- `email`



\### Enfermedad



La entidad Enfermedad contiene:



\- `id`

\- `nombre`

\- `nombreCientifico`

\- `nivelGravedad`

\- `sintomas`

\- `medicamentos`

\- `esContagiosa`

\- `esCubiertaPorPost`

\- `requiereIncapacidad`



\## Reportes parametrizados



\### Enfermedades



1\. Consulta por nivel de gravedad.

2\. Consulta según si la enfermedad es contagiosa.



\### Usuarios



1\. Consulta por nombre.

2\. Consulta por correo electrónico.



\## Ejecución del proyecto



\### 1. Instalar dependencias



```bash

npm install

```



\### 2. Ejecutar en modo desarrollo



```bash

ionic serve -- --proxy-config proxy.conf.json

```



\### 3. Generar la aplicación web



```bash

ionic build

```



\### 4. Sincronizar con Android



```bash

npx cap sync android

```



\### 5. Abrir el proyecto Android



```bash

npx cap open android

```



\## APK Android



El APK instalable correspondiente al Corte 4 se encuentra disponible dentro del repositorio en:



```text

apk/GestionEnfermedades-Corte4.apk

```



El APK fue generado mediante Capacitor y probado en un dispositivo Android.



\## Arquitectura



La solución está compuesta por:



\*\*Aplicación móvil Ionic/Angular\*\*  

↓  

\*\*API REST Spring Boot\*\*  

↓  

\*\*Base de datos PostgreSQL en Render\*\*



La aplicación móvil realiza las operaciones de autenticación, gestión y consulta mediante peticiones HTTP a la API desplegada en Internet.



\## Estructura del repositorio



```text

GestionEnfermedades-Corte4/

├── android/

├── apk/

│   └── GestionEnfermedades-Corte4.apk

├── src/

├── capacitor.config.ts

├── ionic.config.json

├── package.json

├── proxy.conf.json

└── README.md

```



\## Estado del proyecto



\*\*Corte 4 finalizado.\*\*



La aplicación fue compilada para Android y se verificaron las funcionalidades de autenticación, gestión de usuarios, gestión de enfermedades, reportes parametrizados y recuperación de contraseña.



\---



\*\*Fabrizio Antonio D'Amato Osorio\*\*  

Ingeniería de Software  

Universidad de Cartagena

