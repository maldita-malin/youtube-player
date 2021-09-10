import { template } from './youtube-control-template'

/**
 * The bart-board web component module.
 *
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author // TODO: YOUR NAME <YOUR EMAIL>
 * @version 2.0.0
 */

/**
 * Define template.
 */
 
 
 /**
  * Define custom element.
  */
 customElements.define('youtube-control',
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

         
    connectedCallback () {
      const applyButton = this.shadowRoot.getElementById("applyButton")
      applyButton.addEventListener("click",this.applyControlSettings)
    }

    disconnectedCallback () {
      const applyButton = this.shadowRoot.getElementById("applyButton")
      applyButton.removeEventListener("click",this.applyControlSettings)
    }

    getElementValue (elementId) {
      const element = this.shadowRoot.getElementById(elementId)
      return element.type == "checkbox" ?
        element.checked : element.value
    }

    applyControlSettings() {
      document.dispatchEvent(new CustomEvent("settingsChanged", {
        detail:{
          youtubeId: getValue("youtubeId"),
          autoplay: getValue("autoplay"),
          showControls: getValue("showControls"),
          loopVideo: getValue("loopVideo"),
          related: getValue("related"),
          seconds: getValue("seconds")
        }
      }))
    }
     
   }
 )
 