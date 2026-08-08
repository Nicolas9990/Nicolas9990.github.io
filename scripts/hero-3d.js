const canvas = document.getElementById("hero-canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// ================= TORUS PRINCIPAL =================

const torusGeometry = new THREE.TorusKnotGeometry(1.5, 0.4, 150, 20);
const torusMaterial = new THREE.MeshStandardMaterial({
    color: 0x00f5c4,
    metalness: 0.7,
    roughness: 0.2
});

const torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(torus);

// ================= PARTÍCULAS =================

const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;

const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(posArray, 3)
);

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x00f5c4
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// ================= LUCES =================

const pointLight = new THREE.PointLight(0x00f5c4, 2);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

camera.position.z = 6;

// ================= INTERACCIÓN MOUSE =================

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// ================= ANIMACIÓN =================

function animate() {
    requestAnimationFrame(animate);

    torus.rotation.x += 0.005;
    torus.rotation.y += 0.005;

    torus.rotation.x += mouseY * 0.02;
    torus.rotation.y += mouseX * 0.02;

    particlesMesh.rotation.y += 0.0008;

    renderer.render(scene, camera);
}

animate();

// ================= RESPONSIVE =================

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});