// Route desk shortcuts before subject listeners. The frame never replays the activity.
import './boundary.mjs'
import '../week-three/src/courses/main.js'
import { mount } from './frame.mjs'
import { design } from './routes.mjs'
mount('main', design['main'])
