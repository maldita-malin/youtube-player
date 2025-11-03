/**
 * Define template.
 */
const template = document.createElement('template')
template.innerHTML = `
   <style>
     :host {
        position: absolute;
        bottom: 0px;
        left: 0px;
        width: 100vw;
        background-color: lightgray;
        box-shadow: 0 0 13px 3px rgba(0,0,0,0.5);
        border-top: 1px solid #fff;
     }

     .controlpanel{
        display:flex;
        justify-content: center;
        flex-direction: row;
     }

     .setting{
       border-right: 1px solid #000;
       display: flex;
       padding: 5px 10px 10px 10px;
       align-items: self-end;
     }
     .setting input {
        margin-left: 10px;
     }
     .setting input[type=number] {
        width: 40px;
     }
     .setting.apply {
        border-right: none;
        padding-bottom: 5px;
        
     }

     #applyButton{
        box-shadow: 0px 1px 0px 0px #fff6af;
        background:linear-gradient(to bottom, #FFE000 5%, #ffab23 100%);
        background-color:#ffec64;
        border-radius:6px;
        border:1px solid #ffaa22;
        display:inline-block;
        cursor:pointer;
        color:#333333;
        font-size:15px;
        font-weight:bold;
        padding:6px 24px;
        text-decoration:none;
        text-shadow:0px 1px 0px #ffee66;
     }
     #applyButton:hover {
        background:#FFE000;
        box-shadow: 0px 1px 2px 2px rgba(0,0,0,0.2);
    }


   </style>
 
   
  <div class="controlpanel">
     <div class="setting">
        <label for="youtubeId">YouTube ID</label>
        <input id="youtubeId" type="text" value="XipRY1OwYx8" />
     </div>
     <div class="setting">
      <label for="autoplay">Autoplay</label>
      <input id="autoplay" type="checkbox" />
    </div>
    <div class="setting">
      <label for="showControls">Show controls</label>
      <input id="showControls" type="checkbox" />
    </div>
    <div class="setting">
      <label for="loopVideo">Loop video</label>
      <input id="loopVideo" type="checkbox" />
    </div>
    <div class="setting">
      <label for="related">Show related videos</label>
      <input id="related" type="checkbox" />
    </div>
    <div class="setting">
      <label for="seconds">Start at seconds</label>
      <input id="seconds" type="number" />
    </div>
      
    <div class="setting apply"><button id="applyButton">Apply settings</button></div>
  </div>
  
 `
export { template }
