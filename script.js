const canvas = document.getElementById("heartCanvas");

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
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

camera.position.z = 5;

const heartShape = new THREE.Shape();

heartShape.moveTo(0, 0);
heartShape.bezierCurveTo(0, 0, -1, 1.2, -1.5, 0.5);
heartShape.bezierCurveTo(-2.2, -0.5, 0, -1.8, 0, -2);
heartShape.bezierCurveTo(0, -1.8, 2.2, -0.5, 1.5, 0.5);
heartShape.bezierCurveTo(1, 1.2, 0, 0, 0, 0);

const geometry = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: 0.1,
    bevelThickness: 0.1
});

const material = new THREE.MeshStandardMaterial({
    color: 0xff168d,
    metalness: 0.5,
    roughness: 0.2,
    emissive: 0x550022
});

const heart = new THREE.Mesh(geometry, material);
heart.scale.set(0.8, 0.8, 0.8);
scene.add(heart);

scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xff3cac, 3);
light.position.set(3, 3, 5);
scene.add(light);

function animate() {
    requestAnimationFrame(animate);

    heart.rotation.y += 0.008;
    heart.rotation.x = Math.sin(Date.now() * 0.001) * 0.15;

    renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
