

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
    <div>TODO: YouTube video</div>
 `

customElements.define('youtube-player',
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
    document.addEventListener('settingsChanged',(e) => {
        //TODO implement 
    });
  }
})  