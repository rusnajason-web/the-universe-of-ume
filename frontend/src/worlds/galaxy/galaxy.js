
import * as THREE from 'three';
import '../../css/galaxy.css';

// --------------------------------------------------
// SCENE SETUP
// --------------------------------------------------

const canvas = document.getElementById('galaxyCanvas');
const scene = new THREE.Scene();

scene.fog = new THREE.FogExp2(0x050510, 0.0015);

const camera = new THREE.PerspectiveCamera(
    60, window.innerWidth / window.innerHeight, 0.1, 1000
);

camera.position.set(0, 12, 38);

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

// --------------------------------------------------
// LIGHTING
// --------------------------------------------------

scene.add(new THREE.AmbientLight(0xffffff, 0.65));

const violetLight = new THREE.PointLight(0x9d55ff, 5, 100);
violetLight.position.set(0, 0, 0);
scene.add(violetLight);

// --------------------------------------------------
// SPIRAL GALAXY
// --------------------------------------------------

const galaxyGeometry = new THREE.BufferGeometry();
const galaxyPositions = [];
const galaxyColors = [];
const galaxyColor = new THREE.Color();

const armCount = 5;
const particlesPerArm = 1500;

for (let arm = 0; arm < armCount; arm++) {
    for (let i = 0; i < particlesPerArm; i++) {
        const radius = 23 + Math.random() * 65;
        const angle =
            (arm / armCount) * Math.PI * 2 +
            radius * 0.075 +
            (Math.random() - 0.5) * 0.16;

        const distance = radius + (Math.random() - 0.5) * 5;

        galaxyPositions.push(
            Math.cos(angle) * distance,
            (Math.random() - 0.5) * 2.5 - 1.5,
            Math.sin(angle) * distance
        );

        galaxyColor.setHSL(
            0.72 + Math.random() * 0.12,
            0.65,
            0.45 + Math.random() * 0.35
        );

        galaxyColors.push(
            galaxyColor.r,
            galaxyColor.g,
            galaxyColor.b
        );
    }
}

galaxyGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(galaxyPositions, 3)
);

galaxyGeometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(galaxyColors, 3)
);

const galaxyArms = new THREE.Points(
    galaxyGeometry,
    new THREE.PointsMaterial({
        size: 0.19,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

scene.add(galaxyArms);

// --------------------------------------------------
// COSMIC DUST
// --------------------------------------------------

const dustGeometry = new THREE.BufferGeometry();
const dustPositions = [];
const dustColors = [];

for (let i = 0; i < 3500; i++) {
    const radius = 25 + Math.random() * 100;
    const angle = Math.random() * Math.PI * 2;

    dustPositions.push(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 35,
        Math.sin(angle) * radius
    );

    galaxyColor.setHSL(
        0.68 + Math.random() * 0.16,
        0.5,
        0.55 + Math.random() * 0.35
    );

    dustColors.push(
        galaxyColor.r,
        galaxyColor.g,
        galaxyColor.b
    );
}

dustGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(dustPositions, 3)
);

dustGeometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(dustColors, 3)
);

const cosmicDust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({
        size: 0.13,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

scene.add(cosmicDust);

// --------------------------------------------------
// CENTRAL MAGICAL STAR
// --------------------------------------------------

const starCanvas = document.createElement('canvas');
starCanvas.width = 512;
starCanvas.height = 512;

const starContext = starCanvas.getContext('2d');

const gradient = starContext.createRadialGradient(
    190, 160, 10, 256, 256, 260
);

gradient.addColorStop(0, '#ffffff');
gradient.addColorStop(0.12, '#f0dfff');
gradient.addColorStop(0.35, '#c58aff');
gradient.addColorStop(0.65, '#8140d9');
gradient.addColorStop(1, '#211044');

starContext.fillStyle = gradient;
starContext.fillRect(0, 0, 512, 512);

const starTexture = new THREE.CanvasTexture(starCanvas);
starTexture.colorSpace = THREE.SRGBColorSpace;

const sun = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 64, 64),
    new THREE.MeshBasicMaterial({ map: starTexture })
);

scene.add(sun);

// Inner glow
const innerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(2.9, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0xa45cff,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false
    })
);

scene.add(innerGlow);

// Outer glow
const outerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(3.8, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0x7839d9,
        transparent: true,
        opacity: 0.10,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false
    })
);

scene.add(outerGlow);

// Magical halo
const haloCanvas = document.createElement('canvas');
haloCanvas.width = 256;
haloCanvas.height = 256;

const haloContext = haloCanvas.getContext('2d');

const haloGradient = haloContext.createRadialGradient(
    128, 128, 5, 128, 128, 128
);

haloGradient.addColorStop(0, 'rgba(183, 115, 255, 0.55)');
haloGradient.addColorStop(0.3, 'rgba(143, 75, 230, 0.22)');
haloGradient.addColorStop(1, 'rgba(100, 45, 180, 0)');

haloContext.fillStyle = haloGradient;
haloContext.fillRect(0, 0, 256, 256);

const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(haloCanvas),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

halo.scale.set(17, 17, 1);
scene.add(halo);

// --------------------------------------------------
// Ume'S CELESTIAL PORTRAIT
// --------------------------------------------------

const portraitCanvas = document.createElement('canvas');
portraitCanvas.width = 512;
portraitCanvas.height = 512;

const portraitContext = portraitCanvas.getContext('2d');

function createPortraitTexture(image) {
    const size = 512;

    portraitContext.clearRect(0, 0, size, size);

    // Soft outer glow
    portraitContext.save();
    portraitContext.shadowColor = '#d6a4ff';
    portraitContext.shadowBlur = 35;
    portraitContext.beginPath();
    portraitContext.arc(256, 256, 224, 0, Math.PI * 2);
    portraitContext.fillStyle = '#d6a4ff';
    portraitContext.fill();
    portraitContext.restore();

    // Circular photo crop
    portraitContext.save();
    portraitContext.beginPath();
    portraitContext.arc(256, 256, 205, 0, Math.PI * 2);
    portraitContext.clip();

    const imageRatio = image.width / image.height;
    let sourceWidth;
    let sourceHeight;
    let sourceX;
    let sourceY;

    if (imageRatio > 1) {
        sourceHeight = image.height;
        sourceWidth = image.height;
        sourceX = (image.width - sourceWidth) / 2;
        sourceY = 0;
    } else {
        sourceWidth = image.width;
        sourceHeight = image.width;
        sourceX = 0;
        sourceY = (image.height - sourceHeight) / 2;
    }

    portraitContext.drawImage(
        image,
        sourceX, sourceY, sourceWidth, sourceHeight,
        51, 51, 410, 410
    );

    portraitContext.restore();

    // Elegant glowing frame
    const frameGradient = portraitContext.createLinearGradient(
        40, 40, 470, 470
    );

    frameGradient.addColorStop(0, '#fff2d9');
    frameGradient.addColorStop(0.35, '#e8baff');
    frameGradient.addColorStop(0.7, '#a76bff');
    frameGradient.addColorStop(1, '#fff2d9');

    portraitContext.beginPath();
    portraitContext.arc(256, 256, 218, 0, Math.PI * 2);
    portraitContext.lineWidth = 9;
    portraitContext.strokeStyle = frameGradient;
    portraitContext.shadowColor = '#c58aff';
    portraitContext.shadowBlur = 22;
    portraitContext.stroke();

    const texture = new THREE.CanvasTexture(portraitCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    return texture;
}

const portraitImage = new Image();

portraitImage.onload = () => {
    const portraitTexture = createPortraitTexture(portraitImage);

    const portraitSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
            map: portraitTexture,
            transparent: true,
            depthWrite: false
        })
    );

    portraitSprite.scale.set(4.2, 4.2, 1);
    portraitSprite.position.set(0, 6.2, 0);

    scene.add(portraitSprite);
};

portraitImage.onerror = () => {
    console.warn('Ume portrait could not be loaded. Check the public folder.');
};

portraitImage.src = '/ume-photo.jpeg';

// --------------------------------------------------
// BACKGROUND STARS
// --------------------------------------------------

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 2200; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 150,
        (Math.random() - 0.5) * 200
    );
}

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xe6d5ff,
        size: 0.17,
        transparent: true,
        opacity: 0.85
    })
);

scene.add(stars);

// --------------------------------------------------
// PLANET LABEL CREATOR
// --------------------------------------------------

function createPlanetLabel(labelText) {
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 1024;
    labelCanvas.height = 256;

    const context = labelCanvas.getContext('2d');

    context.clearRect(0, 0, 1024, 256);

    context.fillStyle = 'rgba(15, 10, 35, 0.62)';
    context.beginPath();
    context.roundRect(100, 45, 824, 165, 82);
    context.fill();

    context.strokeStyle = 'rgba(202, 166, 255, 0.55)';
    context.lineWidth = 3;
    context.stroke();

    context.font = '500 48px Georgia';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.shadowColor = '#b98aff';
    context.shadowBlur = 18;
    context.fillStyle = '#f0e3ff';

    context.fillText(labelText, 512, 128, 760);

    const texture = new THREE.CanvasTexture(labelCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        sizeAttenuation: true
    });

    const sprite = new THREE.Sprite(material);
    sprite.scale.set(5.4, 1.35, 1);

    return sprite;
}

// --------------------------------------------------
// PLANET DATA
// --------------------------------------------------

const planetData = [
    {
        name: 'The Museum of Ume',
        description: 'A collection of little wonders. Explore the memories and details waiting inside.',
        color: 0xb58aff,
        size: 0.9,
        distance: 7,
        speed: 0.45,
        url: '/src/worlds/museum/museum.html'
    },
    {
        name: 'A Portrait That Comes Alive',
        description: 'Where technology meets imagination. Discover an interactive portrait experience.',
        color: 0x70b9ff,
        size: 1.1,
        distance: 11,
        speed: 0.3,
        url: '/src/worlds/portrait/portrait.html'
    },
    {
        name: 'A Little World That Responds',
        description: 'A magical garden that awakens with interaction.',
        color: 0xff91bd,
        size: 1.3,
        distance: 15,
        speed: 0.22,
        url: '/src/worlds/garden/garden.html'
    },
    {
        name: 'The Hidden Universe',
        description: 'A world of memories and discoveries.',
        color: 0x8ff0d1,
        size: 0.8,
        distance: 19,
        speed: 0.16,
        url: '/src/worlds/hidden-universe/hidden-universe.html'
    },
    {
        name: 'A Letter Written in Starlight',
        description: 'You have discovered something special. The final letter is waiting for you.',
        color: 0xf5c6ff,
        size: 1.05,
        distance: 25,
        speed: 0.12,
        url: '/src/worlds/secret/letter.html',
        isSecret: true
    }
];

// --------------------------------------------------
// CREATE PLANETS, ORBITS AND LABELS
// --------------------------------------------------

const planets = [];

planetData.forEach((data, index) => {
    const orbit = new THREE.Group();
    scene.add(orbit);

    const planet = new THREE.Mesh(
        new THREE.SphereGeometry(data.size, 48, 48),
        new THREE.MeshStandardMaterial({
            color: data.color,
            roughness: 0.65,
            metalness: 0.15,
            emissive: data.color,
            emissiveIntensity: data.isSecret ? 0.3 : 0.12
        })
    );

    planet.position.x = data.distance;
    orbit.add(planet);

    const label = createPlanetLabel(data.name);
    label.position.set(0, data.size + 1.5, 0);
    planet.add(label);

    const orbitPath = new THREE.Mesh(
        new THREE.RingGeometry(
            data.distance - 0.015,
            data.distance + 0.015,
            160
        ),
        new THREE.MeshBasicMaterial({
            color: data.isSecret ? 0xf0baff : 0x9b7bc9,
            transparent: true,
            opacity: data.isSecret ? 0.4 : 0.22,
            side: THREE.DoubleSide
        })
    );

    orbitPath.rotation.x = -Math.PI / 2;
    scene.add(orbitPath);

    if (data.isSecret) {
        orbit.visible = false;
        orbitPath.visible = false;
    }

    planets.push({
        mesh: planet,
        orbit,
        orbitPath,
        label,
        data,
        initialAngle: index * 1.2
    });
});

// --------------------------------------------------
// PLANET VISIT TRACKING AND SECRET UNLOCK
// --------------------------------------------------

const visitedPlanets = new Set();

const regularPlanets = planets.filter(
    item => !item.data.isSecret
);

const secretPlanet = planets.find(
    item => item.data.isSecret
);

let secretPlanetUnlocked = false;

const planetInfo = document.getElementById('planetInfo');
const planetName = document.getElementById('planetName');
const planetDescription = document.getElementById('planetDescription');

// Restore visits during this browser session
try {
    const savedVisits = JSON.parse(
        sessionStorage.getItem('UmeVisitedPlanets') || '[]'
    );

    savedVisits.forEach(name => visitedPlanets.add(name));
} catch (error) {
    console.warn('Could not restore planet visits.', error);
}

function unlockSecretPlanet() {
    if (secretPlanetUnlocked) return;

    secretPlanetUnlocked = true;

    secretPlanet.orbit.visible = true;
    secretPlanet.orbitPath.visible = true;

    if (planetDescription) {
        planetDescription.textContent =
            'Something new has awakened in the galaxy. A hidden planet has appeared: A Letter Written in Starlight.';
    }
}

function checkSecretPlanetUnlock(clickedPlanet) {
    if (clickedPlanet.data.isSecret) return;

    visitedPlanets.add(clickedPlanet.data.name);

    try {
        sessionStorage.setItem(
            'UmeVisitedPlanets',
            JSON.stringify([...visitedPlanets])
        );
    } catch (error) {
        console.warn('Could not save planet visits.', error);
    }

    if (visitedPlanets.size === regularPlanets.length) {
        unlockSecretPlanet();
    }
}

if (visitedPlanets.size === regularPlanets.length) {
    unlockSecretPlanet();
}

// --------------------------------------------------
// EASY PLANET ENTRY BUTTON
// --------------------------------------------------

const enterButton = document.createElement('button');

enterButton.type = 'button';
enterButton.textContent = 'Enter This World ✦';

Object.assign(enterButton.style, {
    display: 'none',
    marginTop: '16px',
    padding: '12px 25px',
    border: '1px solid rgba(220, 185, 255, 0.8)',
    borderRadius: '30px',
    background: 'linear-gradient(135deg, #8c52cf, #542a91)',
    color: '#ffffff',
    fontSize: '14px',
    fontFamily: 'Georgia, serif',
    letterSpacing: '1px',
    cursor: 'pointer',
    boxShadow: '0 0 22px rgba(176, 112, 255, 0.35)',
    transition: 'all 0.25s ease'
});

enterButton.addEventListener('pointerenter', () => {
    enterButton.style.transform = 'scale(1.05)';
    enterButton.style.boxShadow =
        '0 0 30px rgba(200, 150, 255, 0.65)';
});

enterButton.addEventListener('pointerleave', () => {
    enterButton.style.transform = 'scale(1)';
    enterButton.style.boxShadow =
        '0 0 22px rgba(176, 112, 255, 0.35)';
});

if (planetInfo) {
    planetInfo.appendChild(enterButton);
}

let selectedPlanet = null;

enterButton.addEventListener('click', (event) => {
    event.stopPropagation();

    if (selectedPlanet && selectedPlanet.data.url) {
        window.location.href = selectedPlanet.data.url;
    }
});

// --------------------------------------------------
// PLANET INTERACTION: ONE CLICK TO SELECT
// --------------------------------------------------

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let mouseX = 0;
let mouseY = 0;

function selectPlanet(clickedPlanet) {
    selectedPlanet = clickedPlanet;

    checkSecretPlanetUnlock(clickedPlanet);

    if (planetName) {
        planetName.textContent = selectedPlanet.data.name;
    }

    if (planetDescription) {
        if (clickedPlanet.data.isSecret) {
            planetDescription.textContent =
                'You found the hidden ending. Enter this world to open the final letter.';
        } else if (secretPlanetUnlocked) {
            planetDescription.textContent =
                selectedPlanet.data.description +
                ' The Secret Planet has also awakened in the galaxy.';
        } else {
            planetDescription.textContent =
                selectedPlanet.data.description;
        }
    }

    if (planetInfo) {
        planetInfo.classList.add('active');
    }

    if (clickedPlanet.data.url) {
        enterButton.style.display = 'inline-block';
    } else {
        enterButton.style.display = 'none';
    }

    planets.forEach(item => {
        const isSelected = item === selectedPlanet;

        item.label.material.opacity = isSelected ? 1 : 0.55;

        item.label.scale.set(
            isSelected ? 6.2 : 5.4,
            isSelected ? 1.55 : 1.35,
            1
        );

        item.mesh.scale.setScalar(isSelected ? 1.15 : 1);
    });
}

function clearPlanetSelection() {
    selectedPlanet = null;

    if (planetInfo) {
        planetInfo.classList.remove('active');
    }

    enterButton.style.display = 'none';

    planets.forEach(item => {
        item.label.material.opacity = 0.85;
        item.label.scale.set(5.4, 1.35, 1);
        item.mesh.scale.setScalar(1);
    });
}

window.addEventListener('pointermove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

    mouse.set(mouseX, mouseY);
});

window.addEventListener('pointerdown', (event) => {
    // Ignore clicks on the information panel and its button
    if (
        planetInfo &&
        planetInfo.contains(event.target)
    ) {
        return;
    }

    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

    mouse.set(mouseX, mouseY);

    raycaster.setFromCamera(mouse, camera);

    const planetMeshes = planets
        .filter(item => item.data.isSecret ? secretPlanetUnlocked : true)
        .map(item => item.mesh);

    const intersections = raycaster.intersectObjects(planetMeshes);

    if (intersections.length > 0) {
        const clickedPlanet = planets.find(
            item => item.mesh === intersections[0].object
        );

        if (clickedPlanet) {
            selectPlanet(clickedPlanet);
        }
    } else {
        clearPlanetSelection();
    }
});

// --------------------------------------------------
// ANIMATION
// --------------------------------------------------

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    sun.rotation.y += 0.002;

    const pulse = 1 + Math.sin(elapsed * 1.4) * 0.045;

    innerGlow.scale.setScalar(pulse);
    outerGlow.scale.setScalar(1 + Math.sin(elapsed) * 0.035);

    halo.material.opacity =
        0.75 + Math.sin(elapsed * 1.2) * 0.15;

    galaxyArms.rotation.y += 0.00012;
    cosmicDust.rotation.y += 0.00006;
    stars.rotation.y += 0.00015;

    planets.forEach(item => {
        item.orbit.rotation.y =
            elapsed * item.data.speed + item.initialAngle;

        item.mesh.rotation.y += 0.01;

        const floatAmount = Math.sin(
            elapsed * 1.5 + item.initialAngle
        ) * 0.08;

        item.label.position.y =
            item.data.size + 1.5 + floatAmount;

        if (item.data.isSecret && secretPlanetUnlocked) {
            const secretPulse =
                1 + Math.sin(elapsed * 2) * 0.06;

            item.mesh.scale.setScalar(
                selectedPlanet === item
                    ? 1.15 * secretPulse
                    : secretPulse
            );
        }
    });

    camera.position.x +=
        (mouseX * 2 - camera.position.x) * 0.01;

    camera.position.y +=
        (12 - mouseY * 1.5 - camera.position.y) * 0.01;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

// --------------------------------------------------
// RESPONSIVE SCREEN
// --------------------------------------------------

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
});
