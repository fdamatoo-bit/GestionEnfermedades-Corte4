\# Gestión de Enfermedades - Corte 4



Aplicación móvil desarrollada para la asignatura \*\*Desarrollo de Aplicaciones Móviles\*\*.



\## Datos del estudiante



\*\*Nombre:\*\* Fabrizio Antonio D'Amato Osorio  

\*\*Código:\*\* 7502310019  

\*\*Correo institucional:\*\* fdamatoo@unicartagena.edu.co  

\*\*Ejercicio:\*\* 9 - Gestión de Enfermedades



\## Tecnologías utilizadas



\- Ionic

\- Angular

\- Capacitor

\- Spring Boot

\- PostgreSQL

\- Render

\- Android



\## Funcionalidades



La aplicación permite:



\- Inicio de sesión de usuarios.

\- Recuperación de contraseña mediante correo electrónico.

\- CRUD de usuarios.

\- CRUD de enfermedades.

\- Consulta de enfermedades por nivel de gravedad.

\- Consulta de enfermedades según si son contagiosas.

\- Consulta de usuarios por nombre.

\- Consulta de usuarios por correo electrónico.

\- Conexión con una base de datos PostgreSQL alojada en Internet.

\- Ejecución como aplicación Android mediante Capacitor.



\## Estructura principal



La aplicación maneja las entidades:



\### Usuario



\- username

\- password

\- nombre

\- email



\### Enfermedad



\- id

\- nombre

\- nombre científico

\- nivel de gravedad

\- síntomas

\- medicamentos

\- es contagiosa

\- cubierta por POS

\- requiere incapacidad



\## Ejecución del proyecto



Instalar las dependencias:



```bash

npm install

```



Ejecutar la aplicación en desarrollo:



```bash

ionic serve -- --proxy-config proxy.conf.json

```



Generar la aplicación web:



```bash

ionic build

```



Sincronizar el proyecto Android:



```bash

npx cap sync android

```



Abrir el proyecto Android:



```bash

npx cap open android

```



\## APK



El APK generado para Android se encuentra en:



```text

apk/GestionEnfermedades-Corte4.apk

```



\## Backend



La aplicación consume una API REST desarrollada con Spring Boot y utiliza PostgreSQL como sistema de base de datos, desplegados en Render.



\## Repositorio



Este repositorio contiene el código fuente del Corte 4, el proyecto Android generado mediante Capacitor y el APK instalable.

