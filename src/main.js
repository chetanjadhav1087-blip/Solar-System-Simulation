//TODO: animate the group of meshes
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { distance, radians } from 'three/src/nodes/math/MathNode.js';
import { color } from 'three/src/nodes/tsl/TSLCore.js';

// console.log(OrbitControls);
//Creating a Scene
const scene = new THREE.Scene();

const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);


const textureLoader = new THREE.TextureLoader();
const sunTexture = textureLoader.load(
  '/static/textures/2k_sun.jpg'
)
const venusTexture = textureLoader.load(
  '/static/textures/2k_venus_surface.jpg'
)
const mercuryTexture = textureLoader.load(
  '/static/textures/2k_mercury.jpg'
)
const earthTexture = textureLoader.load(
  '/static/textures/2k_earth_daymap.jpg'
)
const marsTexture = textureLoader.load(
  '/static/textures/2k_mars.jpg'
)
const moonTexture = textureLoader.load(
  '/static/textures/2k_moon.jpg'
)
const backgroundTexture = textureLoader.load(
'/static/textures/2k_stars_milky_way.jpg'
)
scene.background = backgroundTexture
const sunMaterial = new THREE.MeshBasicMaterial({
  map: sunTexture
})
const moonMaterial = new THREE.MeshBasicMaterial({
  map: moonTexture
})
const mercuryMaterial = new THREE.MeshBasicMaterial({
  map: mercuryTexture
})
const venusMaterial = new THREE.MeshBasicMaterial({
  map: venusTexture
})
const earthMaterial = new THREE.MeshBasicMaterial({
  map: earthTexture
})
const marsMaterial = new THREE.MeshBasicMaterial({
  map: marsTexture
})
const sun = new THREE.Mesh(
  sphereGeometry,
  sunMaterial
)

sun.scale.setScalar(5)

scene.add(sun);

const planets = [

  {
    name: 'Earth',
    radius: 1,
    distance: 20,
    speed: 0.005,
    material: earthMaterial,
    moons: [
      {
        name: 'Moon',
        radius: 0.3,
        distance: 3,
        speed: 0.015,
      },

    ]
  },
  {
    name: 'Venus',
    radius: 0.8,
    distance: 15,
    speed: 0.007,
    material: venusMaterial,
    moons: [],
  },
  {
    name: 'Mercury',
    radius: 0.5,
    distance: 10,
    speed: 0.01,
    material: mercuryMaterial,
    moons: [],
  },
  {
    name: 'Mars',
    radius: 0.7,
    distance: 25,
    speed: 0.003,
    material: marsMaterial,
    moons: [
      {
        name: 'Phobos',
        radius: 0.1,
        distance: 2,
        speed: 0.02,
      },
      {
        name: 'Deimos',
        radius: 0.2,
        distance: 3,
        speed: 0.015,
        color: 0xffffff,
      }
    ],
  }
]

const createPlanet = (planet) => {
  const planetMesh = new THREE.Mesh(
    sphereGeometry,
    planet.material
  )
  planetMesh.scale.setScalar(planet.radius)
  planetMesh.position.x = planet.distance
  return planetMesh
}

const createMoon = (moon) => {
  const moonMesh = new THREE.Mesh(
    sphereGeometry,
    moonMaterial
  )
  moonMesh.scale.setScalar(moon.radius);
  moonMesh.position.x = moon.distance;
  return moonMesh;
}

const planetMesh = planets.map((planet) => {
  const planetMesh = createPlanet(planet);
  scene.add(planetMesh)
  planet.moons.forEach((moon) => {
    const moonMesh = createMoon(moon)
    planetMesh.add(moonMesh)
  })
  return planetMesh;
}
)
// const earthMaterial = new THREE.MeshBasicMaterial(
//   {
//     color: 'blue'
//   }
// )

// const earth = new THREE.Mesh(
//   sphereGeometry,
//   earthMaterial
// )

// earth.position.x = 10;
// scene.add(earth);

// const moonMaterial = new THREE.MeshBasicMaterial({
//   color: 'grey',
// });

// const moon = new THREE.Mesh(
//   sphereGeometry,
//   moonMaterial
// );

// moon.scale.setScalar(0.3);

// moon.position.x = 2;
// // moon.position.y = 3
// earth.add(moon)

//CREATE PREMITIVE GEOMETRY

// const geometry = new THREE.SphereGeometry(1,18,40);
// const geometry = new THREE.PlaneGeometry(3,1,5,5)
// const geometry = new THREE.TorusKnotGeometry(10,3,100,16)

//CREATE A CUSTOM GEOMETRY

// const vertices = new Float32Array([
//   0,0,0,// Vertices point on graph (x,y,z)
//   0,2,0,
//   2,0,0,
// ])
// const bufferAttribute = new THREE.BufferAttribute(vertices, 3)//Here the 3 represents that the three values from the array specify a single vertex.
// const geometry = new THREE.BufferGeometry();
// geometry.setAttribute('position', bufferAttribute)

// Creating a cube
// const cubeGeometry = new THREE.BoxGeometry(1, 1, 1) // takes length width and height as arguments

// For custom geometry
// const cubeMesh = new THREE.Mesh(
//   geometry,
//   cubeMaterial
// )
// const cubeMaterial = new THREE.MeshBasicMaterial({
//   color: 'red',
//   wireframe: true, //just show the outline of the shape and not fill the color
// })

//MATERIAL TYPES
//Mesh basic material
// const material = new THREE.MeshBasicMaterial({
//   color: 'limegreen',
//   transparent: true,
// opacity: 0.5, 
// wireframe: true, //just show the outline of the shape and not fill the color
// })

//Mesh lambert material
// const materila = new THREE.MeshLambertMaterial()

// const light = new THREE

// const fog = new THREE.Fog(0xffffff, 1, 10);
// scene.fog = fog
// scene.background = new THREE.Color('white');
// const mesh = new THREE.Mesh(cubeGeometry, material);

//Mesh standard material
//this material mostly try to simulate the real world physics
// const cubeMaterial = new THREE.MeshStandardMaterial();
// cubeMaterial.color = new THREE.Color('white')

// const light = new THREE.AmbientLight(0xffffff, 0.4)
// scene.add(light);
// const pointLight = new THREE.PointLight(0xffffff, 0.9)
// pointLight.position.set(5,5,5);
// scene.add(pointLight);

// const cubeMesh = new THREE.Mesh(
// geometry,
// cubeMaterial
// )
// const cubeMesh2 = new THREE.Mesh(
// cubeGeometry,
// cubeMaterial
// );
// cubeMesh2.position.x = 2;
// const cubeMesh3 = new THREE.Mesh(
//   cubeGeometry,
//   cubeMaterial
// );
// cubeMesh3.position.x = 4;
// const cubeMesh4 = new THREE.Mesh(
//   cubeGeometry,
//   cubeMaterial
// );
// cubeMesh4.position.x = 6;

//ADDING MULTIPLE MESHIN THE SCENE
// const group = new THREE.Group();
// group.add(cubeMesh);
// group.add(cubeMesh2);
// group.add(cubeMesh3);
// group.add(cubeMesh4);
// scene.add(group);

//Adding the mesh inside the scene
// scene.add(cubeMesh) //the add method is used to add any 3D object. We can add Mesh inside another mesh or can add mesh inside a scene

//ROTATION
//cubeMesh.rotation.y = 2; //We provide the values in Radians and that is converted to degrees in backend

// cubeMesh.rotation.reorder('YXZ')// The order of the rotation is fixed by default ie. XYZ, so even if we first rotate in y axis it will still first rotate in x axis so we have to specify the rotation direction by providing a string to this method
// cubeMesh.rotation.y = THREE.MathUtils.degToRad(90);
// cubeMesh.rotation.x = THREE.MathUtils.degToRad(45);

//VECTOR 3

// const tempVector = new THREE.Vector3(0, 0, 0);
// cubeMesh.position.copy(tempVector)

//TRANSFORMING SCALE PROPERTY

// cubeMesh.scale.set(1,1,1)

//TRANSFORMING POSITION 

// cubeMesh.position.y = 1;

// const axesHelper = new THREE.AxesHelper(5);
// cubeMesh.add(axesHelper);

// const ambeientLight = new THREE.AmbientLight(
//   0xffffff,
//   0.1
// )
// scene.add(ambeientLight)

const pointLight = new THREE.PointLight(
  0xffffff,
  2
)
scene.add(pointLight)
//PERSPECTIVE CAMERA

const camera = new THREE.PerspectiveCamera(
  35, //FOV (Field Of View) - is the view captured by the cammera lense or zoomed in or zoomed out view
  window.innerWidth / window.innerHeight,
  0.1,
  400
)

camera.position.y = 5;
camera.position.z = 100;
// This method take the field view, the aspect ratio, cammera near property, far property

//ORTHOGRAPHIC CAMERA

// const aspectRatio = window.innerWidth / window.innerHeight;
// const camera = new THREE.OrthographicCamera(
//   -1 * aspectRatio, //left from the center of the shape
//   1 * aspectRatio, //right
//   1, //top
//   -1, //bottom
//   0.01, //near
//   200, //far
// )

//Manipulating the cammera position 
//Above code the poosition of the cammera and the object is 0, 0 so we cant see the object. Now we move the cammera further from the object.
// camera.position.z = 5;

// scene.add(camera)

//initialize render
const canvas = document.querySelector('canvas.threejs')
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
})
renderer.setSize(window.innerWidth, window.innerHeight)

//ANTIALIASING PROBLEM SOLUTION
const maxPixleRatio = Math.min(window.devicePixelRatio, 2);
renderer.setPixelRatio(maxPixleRatio);

//initialize the controls
const controls = new OrbitControls(camera, canvas)
// controls.autoRotate = true;
controls.enableDamping = true;
controls.maxDistance = 200;
controls.minDistance = 20;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix(); //this method is callled whenever the camera parameter is changed; in this ex. camera.aspect
  renderer.setSize(window.innerWidth, window.innerHeight); // Updates everytime to set according to the screen
})

// ANIMATING MESH

// initialize the clock
// const clock = new THREE.Clock();
// let previousTime = 0;
const renderloop = () => {

  // const currentTime = clock.getElapsedTime();
  // const delta = currentTime - previousTime
  // previousTime = currentTime
  planetMesh.forEach((planet, index) => {
    planet.rotation.y += planets[index].speed
    planet.position.x = Math.sin(planet.rotation.y) * planets[index].distance
    planet.position.z = Math.cos(planet.rotation.y) * planets[index].distance
    planet.children.forEach((moon, moonIndex) => {
      moon.rotation.y += planets[index].moons[moonIndex].speed
      moon.position.x = Math.sin(planet.rotation.y) * planets[index].moons[moonIndex].distance
      moon.position.z = Math.cos(planet.rotation.y) * planets[index].moons[moonIndex].distance
    })
  })

  // cubeMesh.rotation.y += THREE.MathUtils.degToRad(1) * delta * 20; // The delta will help to maintain the same speed of the animation on different devices with different frame rates.

  // cubeMesh.scale.x = Math.sin(currentTime) *0.5 + 2
  controls.update(); // to atually rotate the cube. This method is required when damping is true. it frequently updates 
  renderer.render(scene, camera); //render the scene
  window.requestAnimationFrame(renderloop)// wait until you are able to produce the frame and then call myself again

}
// console.log(camera.aspect)

renderloop();



