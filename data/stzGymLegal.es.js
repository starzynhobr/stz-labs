/**
 * STZ Gym — política de privacidad, términos de uso y eliminación de cuenta (español).
 * Misma estructura que `en` en stzGymLegal.js. Al cambiar el contenido, actualiza todos los idiomas.
 */

const legal = {
    nav: { privacy: 'Política de privacidad', terms: 'Términos de uso', deleteAccount: 'Eliminar cuenta' },
    updatedLabel: 'Última actualización',
    updated: '8 de diciembre de 2026',
    privacy: {
        title: 'STZ Gym — Política de privacidad',
        description: 'Qué datos usa STZ Gym, dónde se guardan y cómo borrarlos.',
        intro: 'STZ Gym es una app de entrenamiento, nutrición y progresión gamificada creada por STZ LABS. Esta página explica qué datos usa la app, para qué, dónde se guardan y cómo puedes borrarlos.',
        sections: [
            {
                title: 'Sin cuenta (invitado)',
                paragraphs: ['Puedes usar la app sin iniciar sesión con Google. En este modo tus datos se quedan en el dispositivo, la app crea un identificador anónimo y las funciones en línea (liga, amigos, gremio, compras) te piden conectar una cuenta.'],
            },
            {
                title: 'Datos que registras en la app',
                paragraphs: ['Se guardan en la base de datos de tu dispositivo y, si inicias sesión con Google, también en una copia sincronizada en nuestro servidor (Supabase), para que lo recuperes todo al cambiar de teléfono:'],
                items: [
                    'Perfil corporal: fecha de nacimiento, altura, peso e historial de peso, sexo (opcional) y objetivo.',
                    'Entrenamientos: rutinas, entrenamientos completados, series, cargas, repeticiones, récords, logros y metas.',
                    'Carreras: fecha, duración, distancia, ritmo, calorías y desnivel. El recorrido y los lugares que marcas como sensibles (como casa y trabajo) se quedan en el dispositivo y nunca se envían.',
                    'Nutrición: perfil, rutina de comidas, comidas marcadas, agua y preferencias alimentarias.',
                    'Preferencias de la app: tema, idioma, recordatorios y ajustes.',
                ],
            },
            {
                title: 'Datos que usan las funciones en línea',
                paragraphs: ['Con una cuenta de Google conectada:'],
                items: [
                    'Cuenta: Firebase Authentication nos proporciona un identificador de cuenta, tu correo electrónico y tu nombre.',
                    'Progresión competitiva: los entrenamientos y carreras completados (ejercicios, series, horarios, duración y distancia) se envían para que el servidor calcule y valide poder, rango, liga, nivel, racha, misiones, monedas y gemas. También guardamos la zona horaria del dispositivo para cerrar los días a la hora correcta.',
                    'Perfil público: nombre visible, @usuario, nivel, título, rango, liga, gremio, borde, portada y destacados de la carta son visibles para otros usuarios. En Privacidad eliges quién ve los detalles.',
                    'Social: solicitudes de amistad, amistades y bloqueos; los gremios, pactos, desafíos privados, grupos de jefe y raids en los que participas; el feed de actividad con amigos.',
                    'Comunidad: sugerencias, reportes de errores y votos que envías, y denuncias de nombres o gremios (junto con una copia del contenido denunciado, para su revisión).',
                    'Notificaciones push: el token del dispositivo en Firebase Cloud Messaging, para avisos sociales y de regalos. Puedes desactivarlas en Ajustes.',
                ],
            },
            {
                title: 'Health Connect',
                paragraphs: [
                    'Si lo permites, la app lee de Health Connect, en Android, tus sesiones de ejercicio y sus datos: distancia, pasos, velocidad, calorías, desnivel acumulado, recorrido y frecuencia cardíaca.',
                    'Las carreras importadas pasan al historial de la app y a la tarjeta para compartir. De la frecuencia cardíaca, solo se envía al servidor un resumen de la sesión (número de lecturas, media, máxima, cobertura y la app de origen) para otorgar el sello Verificado; las lecturas en sí nunca salen del dispositivo.',
                    'Si activas la opción, la app escribe en Health Connect los entrenamientos hechos en STZ Gym (tipo, inicio y fin). Nada procedente de Health Connect se usa para publicidad ni se vende. Puedes revocar el acceso en cualquier momento en los ajustes de Health Connect.',
                ],
            },
            {
                title: 'Compras',
                paragraphs: ['La suscripción STZ Pro y los paquetes de gemas se venden a través de Google Play. El pago lo gestiona Google; nosotros nunca recibimos datos de tarjeta. RevenueCat recibe el recibo de la compra vinculado al identificador de tu cuenta y nos avisa para activar Pro o acreditar las gemas.'],
            },
            {
                title: 'Diagnóstico y estadísticas de uso',
                paragraphs: ['Usamos Firebase Crashlytics para recibir informes de fallos (datos técnicos del dispositivo y del error) y Google Analytics para Firebase para estadísticas de uso (eventos como un entrenamiento completado, con un identificador de la instalación). La app no usa el identificador de publicidad.'],
            },
            {
                title: 'Permisos del dispositivo',
                items: [
                    'Cámara: solo para leer códigos QR de amigos y de entrenamientos compartidos. Las imágenes no se guardan ni se envían.',
                    'Fotos: solo cuando eliges una imagen para la tarjeta de carrera para compartir. La imagen no se envía a nuestros servidores.',
                    'Notificaciones: recordatorios de entrenamiento, agua y comidas programados en el dispositivo, y avisos push.',
                    'Health Connect: como se describe arriba, solo con tu permiso.',
                ],
            },
            {
                title: 'Lo que no hacemos',
                items: [
                    'No vendemos tus datos.',
                    'No mostramos anuncios.',
                    'No usamos tus datos de entrenamiento ni de salud para publicidad.',
                ],
            },
            {
                title: 'Quién procesa los datos',
                paragraphs: ['Los datos en línea los procesan Google (Firebase Authentication, Cloud Messaging, Crashlytics, Analytics y Google Play), Supabase (la base de datos y el servidor de la app) y RevenueCat (compras). Solo tratan los datos para operar estos servicios.'],
            },
            {
                title: 'Conservación y eliminación',
                paragraphs: [
                    'Los datos del servidor se conservan mientras exista tu cuenta. Cuando eliminas tu cuenta, borramos la cuenta de acceso, la copia sincronizada, toda la progresión, la liga, los amigos, el gremio y los datos de compras, y el cliente en RevenueCat. Los datos locales se borran del dispositivo.',
                    'Los registros de compra que la ley obliga a conservar permanecen en Google Play. Los informes de fallos y las estadísticas de uso no están vinculados a tu correo electrónico y Google los conserva según la política de retención de Firebase.',
                ],
                link: 'deleteAccount',
            },
            {
                title: 'Bases legales (LGPD y RGPD)',
                items: [
                    'Ejecución del contrato: cuenta, sincronización, progresión competitiva, funciones sociales y compras, que son el propio servicio que usas.',
                    'Consentimiento: Health Connect y notificaciones, solicitados en el dispositivo y revocables en cualquier momento.',
                    'Interés legítimo: informes de fallos, estadísticas de uso y prevención del fraude y de las trampas en el ranking.',
                    'Obligación legal: registros de compra exigidos por ley.',
                    'Datos de salud: los entrenamientos, el peso corporal y los resúmenes de frecuencia cardíaca pueden considerarse datos de salud. Los tratamos solo con tu consentimiento explícito (RGPD art. 9(2)(a); LGPD art. 11), que das cuando eliges registrarlos o conectar Health Connect. Puedes retirarlo en cualquier momento borrando los datos o tu cuenta.',
                ],
            },
            {
                title: 'Transferencia internacional',
                paragraphs: [
                    'Google, Supabase y RevenueCat pueden almacenar y procesar datos en servidores fuera de Brasil, por ejemplo en Estados Unidos. Estas empresas usan cláusulas contractuales y sus propias medidas de seguridad para proteger los datos, y la transferencia solo se realiza para operar los servicios descritos arriba.',
                    'Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, estas transferencias se basan en decisiones de adecuación (como el Marco de Privacidad de Datos UE-EE. UU.) o en las cláusulas contractuales tipo de la Comisión Europea que usan estos proveedores.',
                ],
            },
            {
                title: 'Tus derechos',
                paragraphs: ['Según la LGPD de Brasil (art. 18), el RGPD de la UE y del Reino Unido (arts. 15–22) y leyes similares del lugar donde vives, puedes solicitar en cualquier momento:'],
                items: [
                    'La confirmación de que tratamos tus datos y el acceso a ellos.',
                    'La corrección de datos incompletos, inexactos o desactualizados.',
                    'La anonimización, el bloqueo o la supresión de datos innecesarios o tratados de forma ilícita.',
                    'La portabilidad de los datos a otro proveedor.',
                    'La supresión de los datos y la información sobre con quién se comparten.',
                    'La retirada del consentimiento y la información sobre las consecuencias de no darlo.',
                    'La limitación del tratamiento y la oposición al tratamiento basado en el interés legítimo.',
                    'No ser objeto de decisiones basadas únicamente en un tratamiento automatizado con efectos jurídicos o significativos de modo similar (la app no toma ninguna).',
                ],
                paragraphsAfter: ['Envía tu solicitud a {email}. Respondemos en un plazo de 15 días. También puedes presentar una reclamación ante la autoridad de protección de datos de Brasil (ANPD) o ante la autoridad del lugar donde vives (en la UE, tu autoridad nacional de protección de datos; en España, la Agencia Española de Protección de Datos).'],
            },
            {
                title: 'Menores',
                paragraphs: ['STZ Gym no está pensado para menores de 13 años y no recopilamos sus datos a sabiendas. Si conoces la cuenta de un menor, escribe a {email} y la eliminaremos.'],
            },
            {
                title: 'Contacto',
                paragraphs: ['Preguntas o solicitudes sobre tus datos: {email}. El responsable del tratamiento es STZ LABS, operada por StarzynhoBR (persona física, Brasil).'],
            },
        ],
    },
    terms: {
        title: 'STZ Gym — Términos de uso',
        description: 'Reglas de uso de STZ Gym: cuenta, conducta, artículos virtuales, suscripción y responsabilidades.',
        intro: 'Estos términos se aplican a todas las personas que usan STZ Gym, una app de STZ LABS. Al usar la app, los aceptas, así como la Política de privacidad.',
        sections: [
            {
                title: 'Quién puede usarla',
                paragraphs: ['Debes tener al menos 13 años. Si tienes menos de 18, usa la app con el permiso de tu madre, padre o tutor legal, también para hacer compras.'],
            },
            {
                title: 'Salud y entrenamiento',
                paragraphs: ['STZ Gym organiza entrenamientos, nutrición y progreso, pero no es asesoramiento médico, nutricional ni de entrenamiento físico. Habla con un profesional antes de empezar o cambiar un entrenamiento o una dieta, respeta tus límites y para si sientes dolor o malestar. Las cifras como calorías, cargas sugeridas y metas son estimaciones.'],
            },
            {
                title: 'Tu cuenta',
                items: [
                    'Eres responsable de tu cuenta de Google y de lo que se haga con ella.',
                    'Tu @usuario, nombre visible y nombre de gremio no pueden ser ofensivos, hacerse pasar por otra persona ni usar nombres reservados. Podemos rechazar, cambiar o eliminar los nombres que incumplan esta regla.',
                    'Una persona, una cuenta: no se permiten cuentas adicionales para conseguir recompensas, regalos o ventaja en el ranking.',
                ],
            },
            {
                title: 'Conducta',
                paragraphs: ['El rango, la liga, los gremios y los eventos dependen de entrenamientos reales. No está permitido:'],
                items: [
                    'Registrar entrenamientos o carreras que no ocurrieron, o inflar series, cargas y distancias.',
                    'Usar bots, scripts, apps modificadas o errores del sistema para conseguir monedas, gemas, XP o posición.',
                    'Acosar, amenazar o insultar a otros usuarios, o publicar contenido ilegal o inapropiado en la Comunidad.',
                ],
                paragraphsAfter: ['Puedes denunciar nombres y gremios en la app. Revisamos las denuncias y podemos corregir resultados, retirar recompensas, o suspender o cerrar las cuentas que incumplan estas reglas.'],
            },
            {
                title: 'Monedas, gemas y artículos virtuales',
                items: [
                    'Las monedas, gemas, temas, bordes, títulos y otros artículos son una licencia de uso dentro de la app. No tienen valor en dinero, no se pueden canjear por dinero y no se pueden pasar a otra cuenta.',
                    'Las gemas compradas las procesa Google Play. Si una compra se reembolsa o se anula con un contracargo, se retiran las gemas correspondientes.',
                    'Los saldos o artículos recibidos por errores, fallos o trampas pueden corregirse.',
                    'Los precios, las recompensas y el equilibrio del juego pueden cambiar para mantener una competición justa.',
                ],
            },
            {
                title: 'Suscripción STZ Pro',
                paragraphs: ['STZ Pro es una suscripción vendida a través de Google Play que se renueva automáticamente al final de cada período hasta que la canceles. El precio y el período se muestran en la tienda antes de comprar. Cancela en Google Play > Pagos y suscripciones; Pro sigue activo hasta el final del período ya pagado. Los reembolsos siguen las reglas de Google Play y la legislación de consumo que te sea aplicable.'],
            },
            {
                title: 'Contenido y propiedad',
                paragraphs: ['La app, sus ilustraciones, nombres y marcas pertenecen a STZ LABS. Los datos de entrenamiento que registras siguen siendo tuyos. Las sugerencias que envíes en la Comunidad pueden usarse para mejorar la app, sin obligación de pago.'],
            },
            {
                title: 'Disponibilidad',
                paragraphs: ['Hacemos todo lo posible para que la app funcione bien, pero puede tener errores, pausas por mantenimiento o funciones que cambian o se eliminan. Los datos del modo invitado se quedan solo en el dispositivo; conecta una cuenta para mantenerlos sincronizados.'],
            },
            {
                title: 'Responsabilidad',
                paragraphs: ['En la medida permitida por la ley, STZ LABS no se hace responsable de lesiones derivadas de los entrenamientos, de la pérdida de datos guardados solo en el dispositivo ni de daños indirectos por el uso de la app. Nada en estos términos limita los derechos que te otorga la legislación de consumo.'],
            },
            {
                title: 'Terminación',
                paragraphs: ['Puedes dejar de usar la app y eliminar tu cuenta cuando quieras. Podemos suspender o cerrar las cuentas que incumplan estos términos; en casos graves, sin previo aviso.'],
                link: 'deleteAccount',
            },
            {
                title: 'Cambios y ley aplicable',
                paragraphs: [
                    'Podemos actualizar estos términos. Los cambios importantes se anuncian en la app o en esta página, con la nueva fecha arriba. Seguir usando la app después significa que aceptas la nueva versión.',
                    'Estos términos se rigen por la ley brasileña, sin perjuicio de las protecciones obligatorias para los consumidores del país donde vives.',
                ],
            },
            {
                title: 'Contacto',
                paragraphs: ['Preguntas sobre estos términos: {email}.'],
            },
        ],
    },
    deleteAccount: {
        title: 'STZ Gym — Eliminar tu cuenta',
        description: 'Cómo eliminar tu cuenta de STZ Gym y todos los datos vinculados a ella.',
        intro: 'Puedes eliminar tu cuenta de STZ Gym en cualquier momento. La eliminación es permanente y no se puede deshacer.',
        sections: [
            {
                title: 'En la app',
                ordered: true,
                items: [
                    'Abre STZ Gym y ve a la pestaña Perfil.',
                    'Toca el icono del engranaje (Ajustes).',
                    'Al final de la pantalla, toca Eliminar cuenta.',
                    'Escribe ELIMINAR para confirmar. Si se te pide, vuelve a iniciar sesión con Google.',
                ],
            },
            {
                title: 'Sin la app',
                paragraphs: ['Si ya no tienes la app instalada, envía un correo a {email} desde la dirección de tu cuenta de Google, con el asunto "Eliminar cuenta STZ Gym". Si ya no tienes acceso a ese correo, indica tu @usuario. Confirmamos la eliminación en un plazo de 30 días.'],
            },
            {
                title: 'Qué se borra',
                items: [
                    'Tu cuenta de acceso (Firebase Authentication).',
                    'La copia sincronizada de tus datos (entrenamientos, carreras, nutrición, peso, metas y preferencias).',
                    'Entrenamientos y carreras enviados, poder, rango, atributos, liga e historial de temporadas, monedas, gemas, compras, pase, misiones, regalos, @usuario, perfil público, amigos, bloqueos, gremio, pactos, desafíos, sugerencias y tokens de notificación (Supabase).',
                    'Tu cliente en RevenueCat.',
                    'Los datos de la app en el dispositivo donde eliminaste la cuenta.',
                ],
            },
            {
                title: 'Qué puede conservarse',
                paragraphs: ['Los registros de compra que la ley obliga a conservar permanecen en Google Play. Los informes de fallos y las estadísticas de uso no están vinculados a tu correo electrónico y Google los conserva según la política de retención de Firebase. Los datos locales de otros dispositivos donde usaste la app solo desaparecen al desinstalar la app en ellos. Aparte de esto, no se conserva nada vinculado a tu cuenta.'],
            },
        ],
    },
};

export default legal;
