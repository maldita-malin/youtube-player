import '../youtube-control'

/**
 * The youtube-scene web component module.
 *
 * @author Nikas Emevi <niklas.emevi@lnu.se>
 * @author // TODO: YOUR NAME <YOUR EMAIL>
 * @version 1.0.0
 */

/**
 * Define template.
 */
const template = document.createElement('template')
template.innerHTML = `
   <style>
     :host {
        width: 100vw;
        height: 100vh;
        background: linear-gradient(180deg, #FFE000 0%, rgba(255,255,255,1) 100%);
        display:flex;
        flex-direction: row;
        position:relative;
        justify-content: center;
        align-items: center;
        position: relative;
     }
     main{
        margin-top: -10%;
        background: white;
        background-color: #eee;
        box-shadow: 0 0 8px 4px rgba(0,0,0,0.5);
        border-radius: 5px;
       
     }
   </style>
 
   
  <main>
    <slot></slot>
    <youtube-control />
  </main>
  
 `

/**
 * Define custom element.
 */
customElements.define('youtube-scene',
/**
 * Creating the HTMLElement for youtube-scene
 */
  class extends HTMLElement {
    /**
     * Creates an instance of the current type.
     */
    constructor () {
      super()

      // Attach a shadow DOM tree to this element and
      // append the template to the shadow root.
      this.attachShadow({ mode: 'open' })
        .appendChild(template.content.cloneNode(true))
    }
  }
)
