import Vuelidate from 'vuelidate'
import VuelidateErrorExtractor from 'vuelidate-error-extractor'

import linkify from 'vue-linkify'

/* We need messages for validation */
const messages = {
  required: '{attribute} es obligatorio',
  email: '{attribute} no es válido.',
  minValue: '{attribute} debe ser mayor que {min}',
  minLength: '{attribute} debe tener al menos {min} personajes',
  maxLength: '{attribute} debe tener como máximo {min} personajes',
  validaData: 'Fecha no válida'
}

const mapNames = {
  email: 'E-mail',
  name: 'Nombre',
  nome: 'Nombre',
  username: 'Usuario'
}

export default ({
  Vue
}) => {
  Vue.directive('linkified', linkify)
  Vue.use(Vuelidate)
  Vue.use(VuelidateErrorExtractor, {
    messages,
    attributes: mapNames
  })
}
