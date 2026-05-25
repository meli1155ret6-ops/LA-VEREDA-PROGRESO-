# Documento técnico breve

## Diseño conceptual
- **h1:** Portal Rural El Progreso
- **h2:** Agricultura, Ganadería, Inscripción a Talleres Rurales
- **main:** agrupa el contenido principal del portal
- **section:** 3 secciones principales para organizar la información
- **article:** 4 artículos para presentar información específica dentro de cada tema

## Ajustes realizados
- Se mantuvo una estructura semántica correcta con `header`, `nav`, `main`, `section`, `article` y `footer`.
- Se conservó un único `h1` y una jerarquía `h1 -> h2 -> h3`.
- Se fortaleció la validación del formulario en JavaScript para:
  - exigir nombre
  - validar edad mayor a 12
  - validar contacto con exactamente 10 dígitos
- Se agregó una ayuda visual para el formato del contacto y se reinició el formulario tras una inscripción correcta.

## Resultados de prueba
- La página carga correctamente.
- La validación de edad inválida se controla con mensaje de error.
- La validación de contacto inválido se controla con mensaje de error.
- La inscripción correcta muestra el mensaje de éxito.
- No se detectaron errores en consola.

## Reflexión técnica
1. **¿Qué errores encontró al probar el formulario?**
   - Se detectó que la validación podía bloquearse si el campo de edad tenía restricciones nativas. También se comprobó que el contacto debía tener exactamente 10 dígitos.

2. **¿Cómo los solucionó?**
   - Se eliminó la restricción nativa que interfería con la validación y se dejó la validación centralizada en JavaScript.
   - Se agregó una validación explícita para el formato del número de contacto.

3. **¿Por qué es importante la estructura semántica?**
   - Facilita la comprensión del contenido, mejora la accesibilidad, ayuda al SEO y hace el código más mantenible.

4. **¿Cómo afecta la jerarquía a la accesibilidad?**
   - Permite que lectores de pantalla naveguen en orden lógico, mejorando la experiencia de personas con discapacidad visual.

5. **¿Qué mejoraría si este proyecto creciera a nivel municipal?**
   - Separar el contenido en componentes, conectar los formularios con una base de datos, agregar reportes dinámicos y automatizar pruebas.
