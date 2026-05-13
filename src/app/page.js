'use client'

import { useState } from 'react'

export default function Home() {

  const [scene, setScene] =
    useState(1)

  const [giftOpened,
    setGiftOpened] =
    useState(false)

  const [showCake,
    setShowCake] =
    useState(false)

  const [cakeBlown,
    setCakeBlown] =
    useState(false)

  const [showFoods,
    setShowFoods] =
    useState(false)

  const nextScene = () => {
    if (scene < 9) {
      setScene(scene + 1)
    }
  }

  const prevScene = () => {
    if (scene > 1) {
      setScene(scene - 1)
    }
  }

  // MIC CAKE
  const blowCake = async () => {

    try {

      const stream =
        await navigator
          .mediaDevices
          .getUserMedia({
            audio: true
          })

      const audioContext =
        new AudioContext()

      const microphone =
        audioContext
          .createMediaStreamSource(
            stream
          )

      const analyser =
        audioContext
          .createAnalyser()

      microphone.connect(
        analyser
      )

      const dataArray =
        new Uint8Array(
          analyser.frequencyBinCount
        )

      const detectBlow = () => {

        analyser.getByteFrequencyData(
          dataArray
        )

        const volume =
          dataArray.reduce(
            (a, b) => a + b,
            0
          ) / dataArray.length

        if (volume > 35) {

          setCakeBlown(true)

          stream
            .getTracks()
            .forEach(track =>
              track.stop()
            )

          return
        }

        requestAnimationFrame(
          detectBlow
        )
      }

      detectBlow()

    } catch {

      alert(
        'Please allow microphone access 💜'
      )

    }
  }

  return (
    <main className="container">

      {/* SCENE 1 */}
      {scene === 1 && (
        <section className="scene">

          <div className="content">

            <h1>
              Can I be
              your date for your
              17th birthday?
            </h1>

            <div className="buttonRow">

              <button
                onClick={nextScene}
              >
                Yes 💜
              </button>

              <button
                onClick={nextScene}
              >
                Of course ✨
              </button>

            </div>

            <p>
              ( i hope you say yes hehe )
            </p>

          </div>

        </section>
      )}

      {/* SCENE 2 */}
      {scene === 2 && (
        <section className="scene">

          <div className="content leftText">

            <h1>
              A message for you 💌
            </h1>

            <p>
              Happy 17th birthday,
              my love.
              <br /><br />

              Thank you for existing.
              Thank you for making my
              world brighter.
              Thank you for loving me.
            </p>

            <audio
              controls
              className="audio"
            >
              <source
                src="/heart-message.mp3"
                type="audio/mpeg"
              />
            </audio>

            <button
              onClick={nextScene}
            >
              Next →
            </button>

          </div>

        </section>
      )}

      {/* SCENE 3 */}
      {scene === 3 && (
        <section className="scene">

          <div className="content">

            <div className="gateWrapper">
              <div className="gateGlow"></div>
            </div>

            <h1>
              Open the gate
              to your surprise ✨
            </h1>

            <audio
              controls
              className="audio"
            >
              <source
                src="/opening.mp3"
                type="audio/mpeg"
              />
            </audio>

            <button
              onClick={nextScene}
            >
              Open ✨
            </button>

          </div>

        </section>
      )}

      {/* SCENE 4 */}
      {scene === 4 && (
        <section className="scene">

          <div className="content">

            {!giftOpened && (
              <>

                <div
                  className="giftBox"
                  onClick={() =>
                    setGiftOpened(true)
                  }
                >
                  🎁
                </div>

                <p>
                  Click the gift 💜
                </p>

              </>
            )}

            {/* FLOWERS */}
            {giftOpened &&
              !showCake && (

              <div
                className="surpriseFlow"
              >

                <div className="flowerBouquet">
                  💐
                </div>

                <h1>
                  For my favorite girl 💜
                </h1>

                <div className="memoryGallery">

                  <img
                    src="/memory1.jfif"
                    className="memoryPic"
                  />

                  <img
                    src="/memory2.jfif"
                    className="memoryPic"
                  />

                  <img
                    src="/memory3.jfif"
                    className="memoryPic"
                  />

                </div>

                <audio
                  controls
                  className="audio"
                >
                  <source
                    src="/soft-piano.mp3"
                    type="audio/mpeg"
                  />
                </audio>

                <button
                  onClick={() =>
                    setShowCake(true)
                  }
                >
                  Next ✨
                </button>

              </div>
            )}

            {/* CAKE */}
            {showCake &&
              !showFoods && (

              <div
                className="surpriseFlow"
              >

                <div
                  className={`realCake ${
                    cakeBlown
                      ? 'blown'
                      : ''
                  }`}
                >
                  🎂
                </div>

                {!cakeBlown ? (

                  <>
                    <p>
                      Blow the candle 🎂
                    </p>

                    <button
                      onClick={blowCake}
                    >
                      Use Mic 🎤
                    </button>
                  </>

                ) : (

                  <button
                    onClick={() =>
                      setShowFoods(true)
                    }
                  >
                    Continue 💜
                  </button>

                )}

              </div>
            )}

            {/* FOODS */}
            {showFoods && (

              <div
                className="surpriseFlow"
              >

                <h1>
                  Your favorites 💜
                </h1>

                <div className="foods">

                  <span>
                    🍜 Buldak
                  </span>

                  <span>
                    🧃 Mogu Mogu
                  </span>

                  <span>
                    🥤 Pocari Sweat
                  </span>

                  <span>
                    🍫 VCut
                  </span>

                  <span>
                    🍬 Yema
                  </span>

                </div>

                <button
                  onClick={nextScene}
                >
                  Continue ✨
                </button>

              </div>
            )}

          </div>

        </section>
      )}

      {/* SCENE 5 */}
      {scene === 5 && (
        <section className="scene">

          <div className="letter">

            <h1>
              A letter for you 💌
            </h1>

            <p>
              Some loves are written
              in different timelines,
              but still find their way
              back to each other.
              <br /><br />

              No matter where life
              takes us,
              I hope you always know
              I choose you.
            </p>

            <audio
              controls
              className="audio"
            >
              <source
                src="/memory-room.mp3"
                type="audio/mpeg"
              />
            </audio>

            <button
              onClick={nextScene}
            >
              Continue ✨
            </button>

          </div>

        </section>
      )}

      {/* SCENE 6 */}
      {scene === 6 && (
        <section className="scene">

          <div className="content">

            <h1>
              Your favorites ✨
            </h1>

            <div className="cards">

              <div className="card">

                <h2>
                  🎤 Bruno Mars
                </h2>

                <audio
                  controls
                  className="audio"
                >
                  <source
                    src="/count-on-me.mp3"
                    type="audio/mpeg"
                  />
                </audio>

                <audio
                  controls
                  className="audio"
                >
                  <source
                    src="/just-the-way-you-are.mp3"
                    type="audio/mpeg"
                  />
                </audio>

              </div>

              <div className="card">

                <h2>
                  The Last Goodbye 🎬
                </h2>

                <p>
                  My favorite scene
                  will always be
                  every memory with you 💜
                </p>

              </div>

            </div>

            <div className="buttonRow">

              <button
                onClick={prevScene}
              >
                Back
              </button>

              <button
                onClick={nextScene}
              >
                Next
              </button>

            </div>

          </div>

        </section>
      )}

      {/* SCENE 7 */}
      {scene === 7 && (
        <section className="scene">

          <div className="content">

            <h1>
              At the end of the day,
              you are my favorite
              person and my favorite
              scent 💜
            </h1>

            <div className="memoryGallery">

              <img
                src="/memory4.jfif"
                className="memoryPic"
              />

              <img
                src="/memory5.jfif"
                className="memoryPic"
              />

            </div>

            <audio
              controls
              className="audio"
            >
              <source
                src="/ikaw-ikaw-ikaw.mp3"
                type="audio/mpeg"
              />
            </audio>

            <button
              onClick={nextScene}
            >
              Continue ✨
            </button>

          </div>

        </section>
      )}

      {/* SCENE 8 */}
      {scene === 8 && (
        <section className="scene">

          <div className="content">

            <h1>
              Thank you for being
              the most beautiful
              part of my life 💜
            </h1>

            <div className="memoryGallery">

              <img
                src="/memory1.jfif"
                className="memoryPic"
              />

              <img
                src="/memory2.jfif"
                className="memoryPic"
              />

              <img
                src="/memory3.jfif"
                className="memoryPic"
              />

            </div>

            <audio
              controls
              className="audio"
            >
              <source
                src="/golden-hour.mp3"
                type="audio/mpeg"
              />
            </audio>

            <button
              onClick={nextScene}
            >
              Last Page 💜
            </button>

          </div>

        </section>
      )}

      {/* SCENE 9 */}
      {scene === 9 && (
        <section className="scene">

          <div className="content">

            <h1>
              This little universe
              will always be here,
              just for you 💜
            </h1>

            <div className="vinyl"></div>

            <audio
              controls
              className="audio"
            >
              <source
                src="/final-memory.mp3"
                type="audio/mpeg"
              />
            </audio>

            <p>
              Made with all my love,
              just for you ✨
            </p>

          </div>

        </section>
      )}

    </main>
  )
}