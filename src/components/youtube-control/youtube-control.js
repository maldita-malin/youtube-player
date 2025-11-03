import { template } from './youtube-control-template'

/**
 * The youtube-control web component module.
 *
 * @author Nikas Emevi <niklas.emevi@lnu.se>
 * @author // TODO: YOUR NAME <YOUR EMAIL>
 * @version 1.0.0
 */

/**
 * Define custom element.
 *
 * @fires document#settingsChanged
 */
customElements.define('youtube-control',
/**
 * Creating the HTMLElement for youtube-control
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

      this.applyControlSettingsEvent = this.applyControlSettings.bind(this)
    }

    /**
     * Called after the element is inserted into the DOM.
     */
    connectedCallback () {
      // add the eventlistener to the apply button
      const applyButton = this.shadowRoot.getElementById('applyButton')
      applyButton.addEventListener('click', this.applyControlSettingsEvent)
    }

    /**
     * Called after the element has been removed from the DOM.
     */
    disconnectedCallback () {
      // remove the eventlistener from the apply button
      const applyButton = this.shadowRoot.getElementById('applyButton')
      applyButton.removeEventListener('click', this.applyControlSettingsEvent)
    }

    /**
     * Gets the value from a specific input element based on id.
     *
     * @param {string} elementId The id of the element to get the value from.
     * @returns {any} The value of the specific element.
     */
    getElementValue (elementId) {
      const element = this.shadowRoot.getElementById(elementId)
      return element.type === 'checkbox' ? element.checked : element.value
    }

    /**
     * ApplyControlSettings event.
     *
     * @event document#settingsChanged
     * @type {object}
     * @property {boolean} youtubeId - Youtube video id.
     * @property {boolean} autoplay - If the video should autoplay or not.
     * @property {boolean} showControls - If the video controls should be visible.
     * @property {boolean} loopVideo - If the video should be looped ot not.
     * @property {boolean} related - If the video should show related videos after the video is done.
     * @property {number} seconds - Begin playing the video at the given number of seconds from the start of the video.
     */
    applyControlSettings () {
      this.dispatchEvent(
        new CustomEvent('settingsChanged', {
          detail: {
            youtubeId: this.getElementValue('youtubeId'),
            autoplay: this.getElementValue('autoplay'),
            showControls: this.getElementValue('showControls'),
            loopVideo: this.getElementValue('loopVideo'),
            related: this.getElementValue('related'),
            seconds: this.getElementValue('seconds')
          }
        })
      )
    }
  }
)
