import './components/youtube-scene'
import './components/youtube-player/'

// We can add youtube player using JS if we want to:
const sceneElement = document.createElement('youtube-scene')
const youtubePlayerElement = document.createElement('youtube-player')

const sceneContainer = document.getElementById("app")
sceneContainer.appendChild(sceneElement)
sceneElement.appendChild(youtubePlayerElement)
