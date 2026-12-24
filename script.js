const canvas = document.getElementById("heartCanvas");
const hero = document.querySelector(".hero");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    65,
    hero.clientWidth / hero.clientHeight,
    0.1,
    100
);

camera.position.z = 9;

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});

renderer.setSize(hero.clientWidth, hero.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Heart shape
const shape = new THREE.Shape();

shape.moveTo(0, 0);
shape.bezierCurveTo(-0.5, 0.5, -1, 1.5, -2, 1);
shape.bezierCurveTo(-4, 0, -1, -2, 0, -3);
shape.bezierCurveTo(1, -2, 4, 0, 2, 1);
shape.bezierCurveTo(1, 1.5, 0.5, 0.5, 0, 0);

const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.12,
    bevelThickness: 0.12
});

// Main 3D heart
const mainHeart = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
        color: 0xff168d,
        metalness: 0.5,
        roughness: 0.2,
        emissive: 0x880033
    })
);

mainHeart.scale.set(0.5, 0.5, 0.5);
mainHeart.position.set(3, 0, 0);
scene.add(mainHeart);

// Floating hearts
const hearts = [];

for (let i = 0; i < 35; i++) {

    const heart = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
            color: [0xff168d, 0xff69b4, 0xffffff][i % 3],
            transparent: true,
            opacity: 0.65
        })
    );

    const size = 0.04 + Math.random() * 0.09;

    heart.scale.set(size, size, size);

    heart.position.set(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 5
    );

    heart.userData.speed = 0.005 + Math.random() * 0.015;

    scene.add(heart);
    hearts.push(heart);
}

// Lighting
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xff168d, 5);
light.position.set(2, 3, 5);
scene.add(light);

// Mouse movement
let mouseX = 0;
let mouseY = 0;

window.addEventListener("pointermove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// Animation
function animate() {
    requestAnimationFrame(animate);

    mainHeart.rotation.y += 0.01;
    mainHeart.rotation.x += 0.003;

    mainHeart.position.x +=
        (3 - mouseX * 0.8 - mainHeart.position.x) * 0.03;

    mainHeart.position.y +=
        (-mouseY * 0.8 - mainHeart.position.y) * 0.03;

    // Floating animation
    hearts.forEach((heart) => {
        heart.position.y += heart.userData.speed;

        heart.rotation.z += 0.01;

        if (heart.position.y > 7) {
            heart.position.y = -7;
            heart.position.x = (Math.random() - 0.5) * 18;
        }
    });

    // Background camera movement
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.03;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

// Responsive screen
window.addEventListener("resize", () => {
    camera.aspect = hero.clientWidth / hero.clientHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(hero.clientWidth, hero.clientHeight);
});

const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enterBtn");

function openDoors() {
    if (!intro || intro.classList.contains("open")) return;

    intro.classList.add("open");

    setTimeout(() => {
        intro.classList.add("hide");
    }, 2600);

    setTimeout(() => {
        intro.style.display = "none";
    }, 4200);
}

if (enterBtn) {
    enterBtn.addEventListener("click", openDoors);
}

const exploreBtn = document.querySelector(".hero-content .btn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", (event) => {
        event.preventDefault();
        openDoors();
    });
}
