import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './components/App'

import './styles/index.sass'


const getNode = async (nodeId, triesNumber = 20) =>
  new Promise((res, rej) => {
    let tryCounter = 0
    let elementLoadedChecker = setInterval(() => {
      const elem = document.getElementById(nodeId)
    
      if (tryCounter >= triesNumber) {
        clearInterval(elementLoadedChecker)
        rej(`#${nodeId} wasn't found after ${triesNumber} tries`)
      }

      if (!elem) {
        tryCounter++
        // console.log(`no #${nodeId} element in the DOM`)
        return
      } else {
        clearInterval(elementLoadedChecker)
        console.log(`#${nodeId} element found`)
        res(elem)
      }
    }, 200)  
  })

const tryInjectReact = async (component, divId) => {
  const elem = await getNode(divId).catch(error => console.log(error))

  if (elem) {
    createRoot(elem).render(component)
    console.log(`React injected into #${divId}`)
  }
}

tryInjectReact(<App threeScene />, "three-scene")
tryInjectReact(<App quiz />, "quiz")

//remove react-components by React, before readymag do it himself on orientationchange
window.addEventListener("orientationchange", async () => {
  const threeSceneElem = document.getElementById("three-scene")
  const quizElem = document.getElementById("quiz")

  threeSceneElem && threeSceneElem.replaceChildren()
  quizElem && quizElem.replaceChildren()
}, true)

//inject react-components after orientationchange
window.addEventListener("orientationchange", async () => {
  const flag = await getNode("react-injected-div", 3).catch(error => console.log(error))

  if (!flag) {
    tryInjectReact(<App threeScene />, "three-scene")
    tryInjectReact(<App quiz />, "quiz")
  }
})
