import Theme from 'vitepress/theme-without-fonts'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/anton'
import './style.css'
import Home from './Home.vue'

export default {
  extends: Theme,
  enhanceApp({ app }) {
    app.component('RedHome', Home)
  },
}
