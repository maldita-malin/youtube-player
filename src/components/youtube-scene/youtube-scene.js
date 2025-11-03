import '../youtube-control'
import '../youtube-player'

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
    <youtube-player width="720px" height="405px"></youtube-player>
    <youtube-control></youtube-control>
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

      this._settingsChangedEvent = this._settingsChanged.bind(this)
    }

    /**
     * Called after the element is inserted into the DOM.
     */
    connectedCallback () {
      const control = this.shadowRoot.querySelector('youtube-control')
      control.addEventListener('settingsChanged', this._settingsChangedEvent)
    }

    /**
     * Called after the element has been removed from the DOM.
     */
    disconnectedCallback () {
      // remove the eventlistener from the apply button
      const control = this.shadowRoot.querySelector('youtube-control')
      control.removeEventListener('settingsChanged', this._settingsChangedEvent)
    }

    /**
     * Triggered when the settings from the youtube-control element is changed.
     * Sets all the object properties from the event as attributes on the youtube-control.
     *
     * @param {object} event The id of the element to get the value from.
     */
    _settingsChanged (event) {
      const player = this.shadowRoot.querySelector('youtube-player')
      // Sets all the properties from the event as attributes.
      Object.keys(event.detail).forEach(key => {
        player.setAttribute(key, event.detail[key])
      })
    }
  }
)
