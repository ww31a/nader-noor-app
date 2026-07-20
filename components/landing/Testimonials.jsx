'use client'

import {useEffect, useRef} from 'react'
import {Button} from '@/components/ui/button'
import {localizedPath} from '@/lib/i18n/routing'

function TestimonialCard({item, brand, className = ''}) {
  // Determine backgrounds dynamically based on brand token logic
  let cardBg = 'bg-white/95'
  let textColor = 'text-black'

  if (item.dark) {
    cardBg = brand === 'noor' ? 'bg-[#4B253A]' : 'bg-[#0F2645]'
    textColor = 'text-white'
  } else {
    cardBg = brand === 'noor' ? 'bg-[#FACAD9]' : 'bg-[#629ED2]'
    textColor = 'text-slate-900'
  }

  return (
    <div
      className={`rounded-[24px] p-6 flex flex-col justify-between min-h-48 w-[280px] sm:w-[320px] select-none shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-white/60 backdrop-blur-md transition-all duration-300 ${cardBg} ${textColor} ${className}`}
    >
      <div>
        <span
          className={`text-3xl font-display mb-2 block ${
            item.dark ? 'text-white/30' : 'text-black/20'
          }`}
        >
          "
        </span>
        <p className={`text-sm leading-relaxed ${item.dark ? 'text-white/80' : 'text-slate-800'}`}>
          {item.text}
        </p>
      </div>
      <p className={`mt-6 font-display text-base font-medium opacity-80`}>{item.author}</p>
    </div>
  )
}

export function Testimonials({section, locale, brand}) {
  const containerRef = useRef(null)
  const carouselRef = useRef(null)

  useEffect(() => {
    let carouselInstance = null
    let cancelled = false
    let mm = null

    async function init() {
      // 1. Dynamic imports execute safely here on the client side
      const gsapModule = await import('gsap')
      const gsap = gsapModule.default
      const {Draggable} = await import('gsap/Draggable')
      gsap.registerPlugin(Draggable)

      if (cancelled) return

      // 2. We declare buildCarousel inside so it captures the scoped 'gsap' instance safely
      function buildCarousel(
        targets,
        {
          radiusX = 200,
          radiusY = 200,
          activeAngle = -90,
          activeElement,
          onClick,
          onActivate,
          onDeactivate,
          onStart,
          onStop,
          draggable,
          autoAdvance,
        }
      ) {
        targets = gsap.utils.toArray(targets)
        gsap.set(targets, {xPercent: -50, x: 0, yPercent: -50, y: 0})

        let DEG2RAD = Math.PI / 180,
          eventTypes = (
            'ontouchstart' in document.documentElement
              ? 'touchstart,touchmove,touchcancel,touchend'
              : !('onpointerdown' in document.documentElement)
                ? 'mousedown,mousemove,mouseup,mouseup'
                : 'pointerdown,pointermove,pointercancel,pointerup'
          ).split(','),
          round = value => Math.round(value * 10000) / 10000,
          tempDiv = document.createElement('div'),
          quantity = targets.length,
          angleInc = 360 / quantity,
          wrap = gsap.utils.wrap(0, quantity),
          angleWrap = gsap.utils.wrap(0, 360),
          rotation = 0,
          dragged,
          onPressRotation,
          autoAdvanceCall =
            autoAdvance &&
            gsap.delayedCall(parseFloat(autoAdvance) || 2, () => {
              self.next()
              autoAdvanceCall.restart(true)
            }),
          xSetters = targets.map(el => gsap.quickSetter(el, 'x', 'px')),
          ySetters = targets.map(el => gsap.quickSetter(el, 'y', 'px')),
          self = {
            rotation(value) {
              if (arguments.length) {
                let prevActive = activeElement
                rotation = angleWrap(value)
                activeElement = targets[wrap(Math.round(-value / angleInc))]
                self.render()
                if (prevActive !== activeElement) {
                  onDeactivate && prevActive && onDeactivate(prevActive, self)
                  onActivate && onActivate(activeElement, self)
                }
              }
              return rotation
            },
            resize(rx, ry) {
              radiusX = rx
              radiusY = ry
              self.render()
            },
            render() {
              let inc = angleInc * DEG2RAD,
                a = (rotation + activeAngle) * DEG2RAD,
                i = 0
              for (; i < quantity; i++) {
                xSetters[i](round(Math.cos(a) * radiusX))
                ySetters[i](round(Math.sin(a) * radiusY))
                a += inc
              }
            },
            activeElement(value) {
              if (arguments.length) {
                self.rotation(self.elementRotation(value))
              }
              return activeElement
            },
            elementRotation(element) {
              let index = targets.indexOf(gsap.utils.toArray(element)[0])
              return (quantity - index) * angleInc
            },
            to(elOrRotation, vars, direction) {
              vars = vars || {}
              vars.rotation =
                typeof elOrRotation === 'number'
                  ? elOrRotation
                  : self.elementRotation(elOrRotation) || parseFloat(elOrRotation)
              vars.overwrite = true
              let {onUpdate, onComplete} = vars,
                _onStart = vars.onStart
              autoAdvanceCall && autoAdvanceCall.pause()
              vars.onStart = function () {
                onStart && onStart(activeElement, self)
                _onStart && _onStart.call(this)
              }
              vars.onComplete = function () {
                onStop && onStop(activeElement, self)
                onComplete && onComplete.call(this)
                autoAdvanceCall && autoAdvanceCall.restart(true)
              }
              if (direction) {
                let getter = gsap.getProperty(tempDiv)
                vars.onUpdate = function () {
                  self.rotation(getter('rotation'))
                  onUpdate && onUpdate.call(this)
                }
                vars.rotation += '_' + direction
                return gsap.fromTo(tempDiv, {rotation: rotation}, vars)
              }
              return gsap.to(self, vars)
            },
            next(vars, direction) {
              let element = targets[wrap(targets.indexOf(activeElement) + 1)]
              self.to(element, vars, direction || 'ccw')
            },
            previous(vars, direction) {
              let element = targets[wrap(targets.indexOf(activeElement) - 1)]
              self.to(element, vars, direction || 'cw')
            },
            kill() {
              targets.forEach(el => {
                el.removeEventListener('click', _onClick)
                el.removeEventListener(eventTypes[0], onPress)
                el.removeEventListener(eventTypes[2], onRelease)
                el.removeEventListener(eventTypes[3], onRelease)
              })
              gsap.killTweensOf(self)
              tempDiv.parentNode && tempDiv.parentNode.removeChild(tempDiv)
              autoAdvanceCall && autoAdvanceCall.kill()
              if (draggableInstance) {
                draggableInstance.kill()
              }
            },
            autoAdvance: autoAdvanceCall,
          },
          _onClick = e => {
            if (!dragged) {
              autoAdvanceCall && autoAdvanceCall.restart(true)
              onClick && onClick(e.currentTarget, self)
            }
          },
          onPress = e => {
            onPressRotation = rotation
            gsap.set(tempDiv, {rotation: rotation})
            autoAdvanceCall && autoAdvanceCall.pause()
            gsap.killTweensOf(self)
            if (draggableInstance) {
              draggableInstance.startDrag(e)
            }
            dragged = false
          },
          onRelease = e => {
            if (draggableInstance) {
              draggableInstance.endDrag(e)
              if (draggableInstance.tween) {
                draggableInstance.tween.kill()
              }
            }
            if (rotation === onPressRotation) {
              autoAdvanceCall && autoAdvanceCall.restart(true)
              _onClick(e)
            }
          },
          syncDraggable = () => {
            if (!dragged) {
              onStart && onStart(activeElement, self)
              dragged = true
            }
            if (draggableInstance) {
              self.rotation(draggableInstance.rotation)
            }
          }

        targets[0].parentNode.appendChild(tempDiv)
        gsap.set(tempDiv, {
          visibility: 'hidden',
          position: 'absolute',
          width: 0,
          height: 0,
          top: '50%',
          left: '50%',
          xPercent: -50,
          yPercent: -50,
        })

        let draggableInstance = null
        if (draggable && Draggable) {
          const hasInertia = !!gsap.plugins.inertia
          draggableInstance = Draggable.create(tempDiv, {
            type: 'rotation',
            snap: gsap.utils.snap(angleInc),
            inertia: hasInertia,
            onThrowComplete: () => {
              autoAdvanceCall && autoAdvanceCall.restart(true)
              onStop && onStop(activeElement, self)
            },
            onThrowUpdate: syncDraggable,
            onDrag: syncDraggable,
          })[0]
        }

        targets.forEach(el => {
          if (draggableInstance) {
            el.addEventListener(eventTypes[0], onPress)
            el.addEventListener(eventTypes[2], onRelease)
            el.addEventListener(eventTypes[3], onRelease)
          } else {
            el.addEventListener('click', _onClick)
          }
        })

        self.snap = angleInc
        self.draggable = draggableInstance
        self.activeElement(gsap.utils.toArray(activeElement)[0] || targets[0])

        return self
      }

      // 3. Elements initialized safely inside the mount execution frame
      const items = gsap.utils.toArray('.carousel-item')
      if (items.length > 0) {
        carouselInstance = buildCarousel(items, {
          radiusX: 520,
          radiusY: 400,
          activeAngle: -90,
          draggable: true,
          autoAdvance: 3,
          onClick(element, self) {
            self.to(element, {duration: 1.2, ease: 'power2.inOut'}, 'short')
          },
          onActivate(element, self) {
            element.classList.add('active-carousel-card')
            const isMobile = window.innerWidth < 768
            gsap.to(element, {
              scale: isMobile ? 0.85 : 1.1,
              opacity: 1,
              duration: 0.5,
              overwrite: 'auto',
              zIndex: 30,
            })
          },
          onDeactivate(element, self) {
            element.classList.remove('active-carousel-card')
            const isMobile = window.innerWidth < 768
            gsap.to(element, {
              scale: isMobile ? 0.65 : 0.85,
              opacity: 0.5,
              duration: 0.5,
              overwrite: 'auto',
              zIndex: 10,
            })
          },
        })

        mm = gsap.matchMedia()
        mm.add('(min-width: 1200px)', () => {
          carouselInstance.resize(540, 420)
        })
        mm.add('(min-width: 768px) and (max-width: 1199px)', () => {
          carouselInstance.resize(440, 320)
        })
        mm.add('(max-width: 767px)', () => {
          carouselInstance.resize(200, 260)
        })
      }
    }

    init()

    return () => {
      cancelled = true
      if (carouselInstance) carouselInstance.kill()
      if (mm) mm.revert()
    }
  }, [section])

  return (
    <section className="py-20 sm:py-28 overflow-hidden" ref={containerRef}>
      <div className="container-page relative">
        <div className="relative w-full h-[760px] md:h-[890px] flex items-center justify-center">
          <div className="absolute z-10 text-center pointer-events-none w-[92vw] max-w-[820px] p-4 select-none">
            <div className="inline-flex items-center gap-2 ">
              <img
                src={section.icon || `/images/${brand}/landing/icons/step-red.svg`}
                alt="section icon"
                className="size- shrink-0 object-contain"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
                {section.label}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.25] mx-auto text-slate-900 tracking-tight select-none">
              {locale === 'en' ? (
                <>
                  <div>
                    <span>Real Stories from 10,000+</span>{' '}
                    <span className="inline-block relative">
                      <span>Per</span>
                      <span>so</span>
                      <span>na</span>
                      <span>lized</span>
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-center gap-x-3 flex-wrap">
                    <span className="font-display font-medium text-[var(--color-accent)] tracking-tight shrink-0">
                      {section.title.accent}
                    </span>
                    <span className="inline-block relative">
                      <span>Ex</span>
                      <span>pe</span>
                      <span>ri</span>
                      <span>en</span>
                      <span>ces</span>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="inline-block relative">
                      <span>قصـ</span>
                      <span>ـص</span>
                    </span>{' '}
                    <span>حقيقية من أكثر من 10,000 تجربة</span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-center gap-x-3">
                    <span className="inline-block relative">
                      <span>مخصـ</span>
                      <span>ـصـ</span>
                      <span>ـة</span>
                    </span>{' '}
                    <span className="font-display font-medium text-[var(--color-accent)] tracking-tight shrink-0">
                      {section.title.accent}
                    </span>
                  </div>
                </>
              )}
            </h2>

            <div className="mt-8 pointer-events-auto">
              <Button
                href={localizedPath('/assessment', locale)}
                variant="secondary"
                className="shadow-lg shadow-[var(--color-accent)]/10"
              >
                {section.cta}
              </Button>
            </div>
          </div>

          <div
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
            ref={carouselRef}
          >
            {section.items.map((item, i) => (
              <div
                key={i}
                className="carousel-item absolute cursor-grab active:cursor-grabbing origin-center pointer-events-auto"
                style={{left: '50%', top: '50%'}}
              >
                <div className="scale-75 md:scale-100">
                  <TestimonialCard item={item} brand={brand} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
