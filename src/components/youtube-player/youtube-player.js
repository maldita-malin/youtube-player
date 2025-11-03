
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
      videoContainer.style.width = this.getAttribute('width')
      videoContainer.style.height = this.getAttribute('height')

      // Try to start a video.
      this._startVideo()
    }

    /**
     * Watches the attributes 'youtubeId', 'autoplay', 'showControls', 'loopVideo', 'related' and 'seconds' for changes on the element.
     *
     * @returns {string[]} A string array of attributes to monitor.
     */
    static get observedAttributes () {
      return ['youtubeId', 'autoplay', 'showControls', 'loopVideo', 'related', 'seconds']
    }

    /**
     * Called by the browser engine when an attribute changes.
     *
     * @param {string} name of the attribute.
     * @param {any} oldValue the old attribute value.
     * @param {any} newValue the new attribute value.
     */
    attributeChangedCallback (name, oldValue, newValue) {
      this[name] = newValue
      /**
       * Debounce pattern to avoid creating a new video every time a attribute is changed.
       * When all changes to the attributes are done _startVideo is called.
       * Read more abound Debounce: https://www.geeksforgeeks.org/debouncing-in-javascript/
       */
      clearTimeout(this.videoStartDebounce)
      this.videoStartDebounce = setTimeout(function () {
        this._startVideo()
      }.bind(this), 100)
    }

    /**
     * Create a YouTube video using the parameters set.
     */
    _startVideo () {
      // TODO start video
      console.log('TODO: Start the video!')
    }
  })
