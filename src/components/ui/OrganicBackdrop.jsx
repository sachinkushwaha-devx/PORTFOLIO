import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './OrganicBackdrop.css'

const motionMedia =
  '(prefers-reduced-motion: no-preference) and (min-width: 40rem)'
const pointerMedia =
  '(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (hover: hover) and (pointer: fine)'

function OrganicBackdrop() {
  const layers = useRef({ parallax: [], drift: [], pointer: [] })

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()

    motion.add(motionMedia, () => {
      const tablet = window.matchMedia('(max-width: 64rem)').matches
      const parallaxLayers = layers.current.parallax
      const driftLayers = layers.current.drift.slice(0, tablet ? 2 : 3)
      const idle = gsap.timeline({
        paused: document.hidden,
        repeat: -1,
        yoyo: true,
      })

      driftLayers.forEach((layer, index) => {
        idle.to(
          layer,
          {
            x: [10, -12, 8][index],
            y: [-14, 10, 12][index],
            rotation: [1.4, -1.1, 1][index],
            scaleX: [1.025, 0.98, 1.02][index],
            scaleY: [0.985, 1.025, 0.98][index],
            duration: [28, 22, 17][index],
            ease: 'sine.inOut',
          },
          0,
        )
      })

      gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(parallaxLayers[0], { y: -34, ease: 'none' }, 0)
        .to(parallaxLayers[1], { y: 22, ease: 'none' }, 0)
        .to(parallaxLayers[2], { y: -14, ease: 'none' }, 0)

      const handleVisibilityChange = () => {
        if (document.hidden) idle.pause()
        else idle.play()
      }

      document.addEventListener('visibilitychange', handleVisibilityChange)

      return () => {
        document.removeEventListener(
          'visibilitychange',
          handleVisibilityChange,
        )
      }
    })

    motion.add(pointerMedia, () => {
      const pointerLayers = layers.current.pointer
      const factors = [1, 0.68, 0.42]
      const moveX = pointerLayers.map((layer) =>
        gsap.quickTo(layer, 'x', { duration: 1.8, ease: 'power2.out' }),
      )
      const moveY = pointerLayers.map((layer) =>
        gsap.quickTo(layer, 'y', { duration: 1.8, ease: 'power2.out' }),
      )
      const handlePointerMove = (event) => {
        if (document.hidden) return

        const x = event.clientX / window.innerWidth - 0.5
        const y = event.clientY / window.innerHeight - 0.5

        factors.forEach((factor, index) => {
          moveX[index](x * 22 * factor)
          moveY[index](y * 14 * factor)
        })
      }

      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      })

      return () => {
        window.removeEventListener('pointermove', handlePointerMove)
        moveX.forEach((move) => move.tween?.kill())
        moveY.forEach((move) => move.tween?.kill())
      }
    })

    return () => motion.revert()
  }, [])

  return (
    <div aria-hidden="true" className="organic-backdrop">
      <svg
        className="organic-backdrop__art"
        focusable="false"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1600 1000"
      >
        <defs>
          <radialGradient id="organic-backdrop-moss" cx="48%" cy="44%" r="62%">
            <stop offset="0%" stopColor="#7b8c5c" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#334536" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#17251a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="organic-backdrop-stone" cx="48%" cy="45%" r="66%">
            <stop offset="0%" stopColor="#a1a48e" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#3e4c3b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1c2a1e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="organic-backdrop-lime" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#c8ff00" stopOpacity="0.12" />
            <stop offset="48%" stopColor="#718548" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#344737" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g
          className="organic-backdrop__parallax organic-backdrop__layer--far"
          ref={(element) => {
            layers.current.parallax[0] = element
          }}
        >
          <g
            className="organic-backdrop__drift"
            ref={(element) => {
              layers.current.drift[0] = element
            }}
          >
            <g
              ref={(element) => {
                layers.current.pointer[0] = element
              }}
            >
              <path
                d="M-130 434C64 210 272 146 469 224c196 78 261 253 459 241 212-13 343-239 802-164-176 135-231 347-473 387-243 40-381-145-625-99-245 47-363 217-726 176Z"
                fill="url(#organic-backdrop-moss)"
              />
            </g>
          </g>
        </g>

        <g
          className="organic-backdrop__parallax organic-backdrop__layer--middle"
          ref={(element) => {
            layers.current.parallax[1] = element
          }}
        >
          <g
            className="organic-backdrop__drift"
            ref={(element) => {
              layers.current.drift[1] = element
            }}
          >
            <g
              ref={(element) => {
                layers.current.pointer[1] = element
              }}
            >
              <path
                d="M1112 90c156-75 361 12 454 164-116 25-197 102-283 186-107 105-251 104-316 10-74-107 2-295 145-360Z"
                fill="url(#organic-backdrop-stone)"
              />
            </g>
          </g>
        </g>

        <g
          className="organic-backdrop__parallax organic-backdrop__layer--near"
          ref={(element) => {
            layers.current.parallax[2] = element
          }}
        >
          <g
            className="organic-backdrop__drift"
            ref={(element) => {
              layers.current.drift[2] = element
            }}
          >
            <g
              ref={(element) => {
                layers.current.pointer[2] = element
              }}
            >
              <path
                d="M-146 908c184-144 335-222 515-178 167 41 269 174 462 136 153-30 255-151 450-126-138 155-338 231-515 206-185-27-280-138-452-105-174 34-303 132-460 67Z"
                fill="url(#organic-backdrop-lime)"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export default OrganicBackdrop
