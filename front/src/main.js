// import './app.scss'
import App from './App.svelte'
import styles from './styles'
styles.injectGlobalStyles()
const app = new App({
  target: document.getElementById('app')
})

export default app
