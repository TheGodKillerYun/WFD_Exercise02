const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    // Array de Contactos
    const contactos = ref([
      {
        nombre: "Samuel Nieto",
        numero: "+52 600 000 001",
        categoria: "Trabajo",
        mensajes: [],
        llamadas: []
      }
    ]);

    // Objeto reactivo para el formulario
    const nuevo = ref({
      nombre: '',
      numero: '',
      categoria: 'Trabajo'
    });
    
    // Cálculo del total de mensajes de todos los contactos
    const totalMensajes = computed(() => {
      return contactos.value.reduce((suma, c) => suma + c.mensajes.length, 0);
    });

    // Cálculo del total de llamadas de todos los contactos
    const totalLlamadas = computed(() => {
      return contactos.value.reduce((suma, c) => suma + c.llamadas.length, 0);
    });

    // Función para guardar el contacto
    const agregarContacto = () => {
      // Añadir el nuevo contacto al array principal
      contactos.value.push({
        nombre: nuevo.value.nombre,
        numero: nuevo.value.numero,
        categoria: nuevo.value.categoria,
        mensajes: [], // Empezamos con historial vacío
        llamadas: []
      });

      // Limpiar formulario para el siguiente
      nuevo.value.nombre = '';
      nuevo.value.numero = '';
      nuevo.value.categoria = 'Trabajo';
      
      alert("¡Contacto guardado con éxito!");
    };

    const eliminarContacto = (index) => {
    // Confirmación para evitar accidentes
    if (confirm(`¿Estás seguro de que quieres eliminar a ${contactos.value[index].nombre}?`)) {
        contactos.value.splice(index, 1);
    }
};

    const getBadgeClass = (cat) => {
      const clases = { 'Trabajo': 'bg-info', 'Amigos': 'bg-success', 'Familia': 'bg-warning' };
      return clases[cat] || 'bg-secondary';
    };

    const simularAccion = (index, tipo) => {
      const ahora = new Date().toLocaleTimeString();
      if (tipo === 'mensajes') {
        contactos.value[index].mensajes.push({ id: Date.now(), texto: "Mensaje " + ahora });
      } else {
        contactos.value[index].llamadas.push(ahora);
      }
    };

    const quitarAccion = (index, tipo) => {
        if (tipo === 'mensajes') {
            // Solo quitamos si hay algo que quitar
            if (contactos.value[index].mensajes.length > 0) {
            contactos.value[index].mensajes.pop();
            }
        } else {
            if (contactos.value[index].llamadas.length > 0) {
            contactos.value[index].llamadas.pop();
            }
        }
    };

    return {
      contactos,
      nuevo,
      totalMensajes,
      totalLlamadas,
      agregarContacto,
      eliminarContacto,
      getBadgeClass,
      simularAccion,
      quitarAccion,
    };
  }
}).mount('#app');