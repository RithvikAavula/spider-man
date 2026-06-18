import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export default function SpiderMan3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    const W = mount.clientWidth
    const H = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    camera.position.set(0, 1.1, 4.5)
    camera.lookAt(0, 1.1, 0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 1.2))
    const key = new THREE.DirectionalLight(0xff3333, 4)
    key.position.set(2, 4, 5)
    scene.add(key)
    const fill = new THREE.DirectionalLight(0xffffff, 1.4)
    fill.position.set(-3, 2, 3)
    scene.add(fill)
    const rim = new THREE.PointLight(0xE23636, 3, 12)
    rim.position.set(0, 3, -2)
    scene.add(rim)

    let mixer = null
    let model = null
    const clock = new THREE.Clock()
    let scrollRatio = 0

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRatio = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const loader = new GLTFLoader()
    loader.load(
      '/spider-run.glb',
      (gltf) => {
        model = gltf.scene
        model.scale.set(1.4, 1.4, 1.4)
        // Face toward viewer, slight rightward lean
        model.rotation.y = Math.PI * 0.1

        model.traverse(child => {
          if (child.isMesh && child.material) {
            child.material = child.material.clone()
            child.material.emissive = new THREE.Color(0x1a0000)
            child.material.emissiveIntensity = 0.6
          }
        })

        // Start off-screen left
        model.position.set(-8, 0, 0)
        scene.add(model)

        if (gltf.animations?.length) {
          mixer = new THREE.AnimationMixer(model)
          const action = mixer.clipAction(gltf.animations[0])
          action.play()
        }
      },
      undefined,
      (err) => console.warn('GLB load error:', err)
    )

    let rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const delta = clock.getDelta()
      if (mixer) mixer.update(delta)

      if (model) {
        // Map scroll 0→1 to x: -8 → +10 (runs fully across the navbar)
        const targetX = -8 + scrollRatio * 18
        model.position.x += (targetX - model.position.x) * 0.1
      }

      rim.intensity = 3 + Math.sin(clock.getElapsedTime() * 2.5) * 0.8
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: '100vw',
        height: '90px',
        zIndex: 999,
        pointerEvents: 'none',
      }}
    />
  )
}
