
/**
 * Define template.
 */
const template = document.createElement('template')
template.innerHTML = `
    <style>
        :host{
            display: block;
            height: 100%;
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    </style>
    <div class="videoContainer">TODO: Add the video</div>
`

/**
 * Define custom element.
 *
 */
customElements.define('youtube-player',
/**
 * Creating the HTMLElement for youtube-player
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

      // Set the width and height of the videoContainer.
      const videoContainer = this.shadowRoot.querySelector('.videoContainer')
      videoContainer.style.height = this.getAttribute('width')
      videoContainer.style.width = this.getAttribute('height')
    }

    /**
     * Listens to when the settings changes.
     *
     * @listens document#settingsChanged
     */
    connectedCallback () {
      document.addEventListener('settingsChanged', (e) => {
        // TODO implement.
      })
    }
  })
