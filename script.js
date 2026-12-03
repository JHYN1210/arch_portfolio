// Architectural Portfolio Data & Logic
const projectsData = [
    {
        id: 1,
        title: "시간의 다리 (BRIDGE OF TIME) : 다름을 잇는 공간",
        category: "cultural",
        year: "2026 Architectural Design Studio",
        location: "경기도 성남시 분당구 정자동 218",
        area: "대지면적 1,800.1 ㎡ (지하 1층 ~ 지상 4층, 옥상정원)",
        structure: "철근콘크리트 구조 + 브릿지 연결 코어 + 수직 목재 루버(화합의 스킨)",
        concept: "과거(시니어)와 미래(학생)의 물리적·심리적 단절을 건축이라는 매개체로 해결하는 화합의 공간입니다. '차이를 마주하다(어긋난 매스) → 경계를 잇다(브릿지 코어와 연결 복도) → 상처를 덮다(화합의 스킨)'의 3단계 설계 개념을 바탕으로, 지그재그 경사 보행로와 계단식 광장, 공개공지 정원, 중앙 중정, 옥상정원을 통해 두 세대가 자연스럽게 마주하고 교류(Community, Healing, AI Learning, Mentoring)할 수 있도록 계획했습니다.",
        programs: [
            "LEVEL B1: 카페, 로비, 코어 (지하 주차 램프)",
            "LEVEL 1: 카페, 클래스룸, 코어, 공개공지 정원 & 계단식 광장",
            "LEVEL 2~3: 카페, 클래스룸, 코어 (어긋난 층고를 잇는 다리 복도)",
            "LEVEL 4: 사무실, 코어",
            "LEVEL RF: 옥상정원"
        ],
        panelPdf: "images/panel_bridge_of_time.pdf",
        images: [
            "images/bridge_of_time_main.jpg"
        ]
    }
];

// --- 1. Project Modal Logic ---
function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <span style="color: var(--accent); font-size: 0.85rem; font-weight: 600;">${project.category.toUpperCase()} | ${project.year}</span>
            <h2 style="font-family: var(--font-heading); font-size: 2rem; margin: 0.4rem 0 1rem 0;">${project.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: rgba(139, 94, 60, 0.08); padding: 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div><strong>대지위치:</strong> <span style="color: var(--text-secondary);">${project.location}</span></div>
            <div><strong>규모/면적:</strong> <span style="color: var(--text-secondary);">${project.area}</span></div>
            <div style="grid-column: span 2;"><strong>구조 및 재료:</strong> <span style="color: var(--text-secondary);">${project.structure}</span></div>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.5rem; color: var(--accent);">설계 개념 (Design Statement)</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">${project.concept}</p>
        </div>

        ${project.programs ? `
        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.6rem; color: var(--accent);">층별 공간 프로그램 (Floor Plan)</h4>
            <ul style="list-style: none; padding: 0; display: grid; gap: 0.45rem; color: var(--text-secondary); font-size: 0.9rem;">
                ${project.programs.map(item => `<li>• ${item}</li>`).join('')}
            </ul>
        </div>` : ''}

        ${project.panelPdf ? `
        <div style="margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; flex-wrap: wrap; gap: 0.5rem;">
                <h4 style="color: var(--accent); margin: 0;">전시용 판넬 원본 (600×900)</h4>
                <a href="${project.panelPdf}" target="_blank" class="btn-secondary" style="padding: 0.4rem 0.9rem; font-size: 0.8rem; text-decoration: none;">📄 판넬 PDF 새 창으로 크게 보기 ↗</a>
            </div>
            <iframe src="${project.panelPdf}" style="width: 100%; height: 520px; border-radius: 8px; border: 1px solid var(--border); background: #fff;" title="BRIDGE OF TIME 전시 판넬"></iframe>
        </div>` : ''}

        <div style="display: flex; flex-direction: column; gap: 1.2rem;">
            <h4 style="margin-bottom: 0.2rem; color: var(--accent);">메인 조감도</h4>
            ${project.images.map(img => `<img src="${img}" style="width: 100%; border-radius: 8px; border: 1px solid var(--border);" loading="lazy">`).join('')}
        </div>
        
        <div style="margin-top: 2rem; text-align: right;">
            <a href="#design-rationale" class="btn-secondary" onclick="closeProjectModal()" style="display: inline-flex; text-decoration: none;">
                <span class="sparkle">✦</span> 관점별 핵심 설계 해설 보기 ↗
            </a>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'A') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

// --- 2. Filter Button Logic ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// --- 3. Three.js Interactive 3D Massing Viewer (13주차 MCP 연계 데모) ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    // Scene & Camera
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0c10);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(25, 20, 30);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.3);
    dirLight2.position.set(-20, 10, -20);
    scene.add(dirLight2);

    // Architectural Ground Grid
    const gridHelper = new THREE.GridHelper(50, 50, 0x5eead4, 0x222a35);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Create Architectural Conceptual Masses (Simulation of Blender glTF export)
    massGroup = new THREE.Group();

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6
    });

    // Mass 1: Main Podium
    const podium = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 12), clayMaterial);
    podium.position.set(0, 1.5, 0);
    podium.castShadow = true;
    podium.receiveShadow = true;
    podium.name = 'podium';
    massGroup.add(podium);

    // Mass 2: Tower Block (Cantilever)
    const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 8), clayMaterial);
    tower.position.set(-2, 8, 1);
    tower.castShadow = true;
    tower.name = 'tower';
    massGroup.add(tower);

    // Mass 3: Glass Atrium / Void Connector
    const atrium = new THREE.Mesh(new THREE.BoxGeometry(6, 7, 7), glassMaterial);
    atrium.position.set(4, 5, -1);
    atrium.name = 'atrium';
    massGroup.add(atrium);

    // Mass 4: Floating Roof Canopy
    const roof = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 14), clayMaterial);
    roof.position.set(0, 13.2, 0);
    roof.name = 'roof';
    massGroup.add(roof);

    scene.add(massGroup);

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Animate Loop
    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.005;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Button Events
    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        massGroup.children.forEach(mesh => {
            mesh.material.wireframe = isWireframe;
        });
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        camera.position.set(25, 20, 30);
        controls.target.set(0, 5, 0);
        if (massGroup) massGroup.rotation.y = 0;
        resetMassHighlight();
    });

    // Check if user has a custom gltf/glb file in models/ folder
    loadStaticGltfIfExists('models/building.glb');
}

// 4-1. GLTF / GLB Loader Logic
const gltfLoader = new THREE.GLTFLoader();

function loadStaticGltfIfExists(modelUrl) {
    gltfLoader.load(
        modelUrl,
        function (gltf) {
            console.log('Custom GLTF model loaded successfully:', modelUrl);
            applyLoadedModel(gltf.scene, '사용자 로컬 3D 모델 (building.glb)');
        },
        undefined,
        function (error) {
            // File doesn't exist yet, smoothly fallback to default conceptual mass
            console.log('No local models/building.glb found. Using procedural mass.');
        }
    );
}

function handleModelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    gltfLoader.load(
        fileUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, file.name);
            URL.revokeObjectURL(fileUrl);
        },
        function (xhr) {
            document.getElementById('anno-title').innerText = `3D 모델 로딩 중... (${Math.round((xhr.loaded / xhr.total) * 100)}%)`;
        },
        function (err) {
            console.error('GLTF Load Error:', err);
            alert('.glb 또는 .gltf 모델을 파싱하는 중 오류가 발생했습니다. 올바른 3D 파일인지 확인해주세요.');
        }
    );
}

function applyLoadedModel(modelScene, modelName) {
    if (massGroup) {
        scene.remove(massGroup);
    }

    // Auto-center and normalize scale for user model
    const box = new THREE.Box3().setFromObject(modelScene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? (20 / maxDim) : 1;
    modelScene.scale.set(scale, scale, scale);

    // Center pivot
    modelScene.position.x = -center.x * scale;
    modelScene.position.y = -box.min.y * scale; // Sit on ground grid
    modelScene.position.z = -center.z * scale;

    massGroup = new THREE.Group();
    massGroup.add(modelScene);
    scene.add(massGroup);

    // Fit camera view
    camera.position.set(25, 20, 30);
    controls.target.set(0, 8, 0);

    document.getElementById('anno-title').innerText = `로드 완료: ${modelName}`;
    document.getElementById('anno-desc').innerText = `학생의 실제 3D 모델이 뷰어에 성공적으로 적용되었습니다. 마우스 드래그로 회전하거나 확대/축소하여 자유롭게 검토하세요.`;
}

// 3D Mass Highlight & Spatial Description
const partAnnotations = {
    podium: {
        title: "기단부 (Public Podium)",
        desc: "지상 1~2층에 위치하며 전면 보행 가로에 완전히 개방된 시민 커뮤니티 라운지 및 전시 홀입니다. 중량감 있는 석재 마감으로 도시 가로와 안정적인 접지면을 형성합니다."
    },
    tower: {
        title: "캔틸레버 매스 (Cantilever Tower)",
        desc: "하부 기단에서 4.5m 돌출된 캔틸레버 구조로 하부에 그늘진 진입 필로티를 형성하며, 상층부는 집중 연구 및 도서 열람실로 분리 배치하여 프라이버시를 확보했습니다."
    },
    atrium: {
        title: "유리 아트리움 (Light Void)",
        desc: "타워와 포디움을 관통하는 투명 유리 수직 코어로, 지하 선큰(Sunken) 공간까지 자연광을 굴절 투과시키고 공기의 부력 환기(Stack Effect)를 유도합니다."
    },
    roof: {
        title: "플로팅 캐노피 (Floating Roof Canopy)",
        desc: "수평성을 극대화한 경량 지붕으로 상부 일사열을 차단하고 옥상 테라스 정원에 조망형 쉼터를 제공합니다."
    }
};

function highlightPart(partName) {
    if (!massGroup) return;

    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    massGroup.children.forEach(mesh => {
        if (mesh.name === partName) {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x5eead4,
                roughness: 0.2,
                metalness: 0.3,
                emissive: 0x134e4a,
                wireframe: isWireframe
            });
        } else {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x475569,
                roughness: 0.6,
                transparent: true,
                opacity: 0.35,
                wireframe: isWireframe
            });
        }
    });

    const info = partAnnotations[partName];
    if (info) {
        document.getElementById('anno-title').innerText = info.title;
        document.getElementById('anno-desc').innerText = info.desc;
    }
}

function resetMassHighlight() {
    if (!massGroup) return;
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1,
        wireframe: isWireframe
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6,
        wireframe: isWireframe
    });

    massGroup.children.forEach(mesh => {
        mesh.material = (mesh.name === 'atrium') ? glassMaterial : clayMaterial;
    });

    document.getElementById('anno-title').innerText = "전체 매스 (Overall Massing)";
    document.getElementById('anno-desc').innerText = "포디움과 타워, 유리 보이드의 중첩을 통해 도심 공공성과 내부 프로그램의 프라이버시를 동시에 확보한 입체 배치 계획입니다.";
}

// --- 4. Audience-Tailored 30-Sec Briefing Logic ---
const briefingData = {
    concept: {
        tag: "FORM & SPATIAL CONCEPT",
        title: "차이를 마주하고, 경계를 잇고, 상처를 덮는 〈시간의 다리〉",
        bullets: [
            "서로 다른 부피와 어긋난 층고의 분절된 매스를 통해 교류 없이 고립된 시니어와 학생 세대의 간극을 드러냈습니다.",
            "분절된 두 매스 사이에 코어와 연결 복도(물리적 다리)를 놓아 어긋난 층을 가로지르는 입체적 소통의 흐름을 만들었습니다.",
            "파편화된 층들을 외부에서 감싸 안는 목재 루버 파사드는 상처를 덮는 붕대이자 포옹처럼 작용하는 '화합의 스킨'입니다."
        ]
    },
    urban: {
        tag: "URBAN & CIRCULATION",
        title: "분당구 정자동의 두 세대를 엮는 계단식 광장과 지그재그 동선",
        bullets: [
            "판교 AI·IT 거점 확장 및 분당중앙고(2027년 과학고 전환) 학생 유입과 기존 시니어 주거지가 교차하는 정자동 218번지에 위치합니다.",
            "전면 대로(25~40m)와 이면 중·소로 교차점의 유리한 접근성을 바탕으로 주진입부와 서비스 동선을 명확히 분리했습니다.",
            "대지 단차를 활용해 외부 공개공지 정원과 건물 영역을 구분하고, 지그재그 경사 보행로가 결합된 계단식 광장으로 단절된 레벨을 연결했습니다."
        ]
    },
    structure: {
        tag: "SPACE PROGRAM & MATERIAL",
        title: "커뮤니티와 휴식이 공존하는 입체 프로그램 및 따뜻한 자연 재료",
        bullets: [
            "지하 1층~지상 3층에 카페·로비·클래스룸을 배치해 AI 학습·멘토링·일상 교류가 일어나고, 4층 사무실과 옥상정원(RF)으로 이어집니다.",
            "공개공지 정원, 중앙 중정, 야외 테라스, 옥상정원으로 구성된 '#2. REST' 공간이 도심 속 치유와 머무름을 제공합니다.",
            "따뜻한 목재 루버와 풍부한 조경 식재를 결합해 세대 간 경계심을 낮추는 부드럽고 포용적인 건축 분위기를 완성했습니다."
        ]
    },
    computational: {
        tag: "MASS PROCESS (6 STEPS)",
        title: "대지 설정부터 화합의 스킨 완성까지 6단계 매스 진화 프로세스",
        bullets: [
            "01. 대지 및 기단부 설정 → 02. '차이를 마주하다'(매스 분절) → 03. 매스의 돌출과 후퇴로 외부 테라스 및 중정 확보",
            "04. '경계를 잇다'(코어 및 브릿지 연결) → 05. '상처를 덮다'(파사드 루버 스킨 적용) → 06. 최종 재료 및 옥상·공개공지 조경 완성",
            "WebGL 3D 뷰어와 AI 도슨트를 통해 판넬의 설계 의도와 공간 구성을 입체적으로 탐색할 수 있습니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">▸</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// ==========================================================================
// 🤖 5. Floating AI Docent Chatbot Logic (하이브리드: 룰베이스 B + Gemini A)
// ==========================================================================

let userGeminiApiKey = localStorage.getItem('archi_gemini_key') || '';

// 5-1. 시나리오 룰베이스 답변 데이터베이스 (옵션 B: 키 없이 100% 동작)
const scenarioResponses = [
    {
        keywords: ["시간의 다리", "bridge", "컨셉", "개념", "3단계", "스킨", "상처", "차이", "경계"],
        answer: "<strong>시간의 다리(BRIDGE OF TIME)</strong>는 세대 단절을 치유하는 3단계 설계 개념을 담고 있습니다:<br>1) <strong>차이를 마주하다</strong>: 어긋난 층고와 부피로 두 세대의 간극 표현<br>2) <strong>경계를 잇다</strong>: 코어와 브릿지 연결 복도로 입체적 소통 동선 형성<br>3) <strong>상처를 덮다</strong>: 외부 목재 루버 파사드('화합의 스킨')로 차이를 포용"
    },
    {
        keywords: ["대지", "위치", "정자동", "성남", "분당", "맥락", "과학고", "시니어", "학생", "1800"],
        answer: "대지는 <strong>경기도 성남시 분당구 정자동 218 (1,800.1㎡)</strong>에 위치합니다. 기존 시니어 주거지와 분당중앙고(2027년 과학고 전환)·판교 AI 거점 확장에 따른 학생 유입이 교차하는 곳으로, 도보 10분 내 버스정류장 6개소 및 전면 대로(25~40m)와 이면도로가 만나는 우수한 접근성을 지녔습니다."
    },
    {
        keywords: ["계단식", "광장", "프로그램", "층별", "공간", "중정", "옥상", "카페", "클래스룸"],
        answer: "지그재그 경사 보행로가 결합된 <strong>계단식 광장</strong>으로 단절된 레벨을 연결하고, <strong>공개공지 정원·중앙 중정·야외 테라스·옥상정원</strong>의 휴식 공간을 두었습니다. 층별로는 B1(카페·로비), 1~3F(카페·클래스룸·브릿지 복도), 4F(사무실), RF(옥상정원)으로 구성되어 커뮤니티, 치유, AI 학습, 멘토링이 일어납니다."
    },
    {
        keywords: ["작성자", "양지훈", "신구대", "연락처", "소개", "누구", "판넬"],
        answer: "이 포트폴리오는 <strong>신구대학교 건축학과 양지훈</strong> 학생의 작품 아카이브입니다. 대표작 <strong>시간의 다리(BRIDGE OF TIME)</strong> 카드를 클릭하시면 600×900 전시 판넬 PDF 원본과 상세 설계 해설을 바로 확인하실 수 있습니다."
    }
];

// 5-2. 챗봇 열기/닫기 토글
function toggleChatbot() {
    const windowEl = document.getElementById('chatbot-window');
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) {
        document.getElementById('chatbot-input').focus();
    }
}

// 5-3. 추천 질문 칩 클릭 시 질문 자동 전송
function askChip(questionText) {
    appendChatMessage('user', questionText);
    processChatQuery(questionText);
}

// 5-4. 입력창 Submit 이벤트
function handleChatSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('chatbot-input');
    const text = inputEl.value.trim();
    if (!text) return;

    inputEl.value = '';
    appendChatMessage('user', text);
    processChatQuery(text);
}

// 5-5. 메시지 화면 렌더링
function appendChatMessage(role, text) {
    const messagesWrap = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg ${role}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(bubble);
    messagesWrap.appendChild(msgDiv);
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
    return bubble;
}

// 5-6. 답변 처리 로직 (옵션 A Gemini API 또는 옵션 B 룰베이스)
async function processChatQuery(userQuery) {
    // 1) 옵션 A: Gemini API 키가 등록되어 있는 경우
    if (userGeminiApiKey) {
        const loadingBubble = appendChatMessage('bot', 'AI 도슨트가 생각 중입니다... 💭');
        try {
            const aiAnswer = await fetchGeminiAnswer(userQuery);
            loadingBubble.innerHTML = aiAnswer.replace(/\n/g, '<br>');
        } catch (err) {
            console.error('Gemini API Error:', err);
            loadingBubble.innerHTML = `⚠️ Gemini API 응답 중 오류가 발생했습니다.<br><small style="color:var(--text-muted);">${err.message}</small><br>상단 ⚙️ 설정에서 API 키를 재확인하거나 룰베이스 모드를 이용해주세요.`;
        }
        return;
    }

    // 2) 옵션 B: 룰베이스 시나리오 매칭 (키 없이 100% 안전)
    const lowerQuery = userQuery.toLowerCase();
    const matched = scenarioResponses.find(item => 
        item.keywords.some(k => lowerQuery.includes(k.toLowerCase()))
    );

    const botResponse = matched 
        ? matched.answer 
        : `좋은 질문 감사합니다! 😊<br><br>현재 <strong>[룰베이스 모드]</strong>로 운영 중입니다. 하단 추천 질문 칩(채광 원리, 캔틸레버 구조, 친환경 재료, 연락처)을 클릭하시면 정확한 해설을 확인하실 수 있습니다.<br><br><small style="color:var(--text-muted);">※ 상단 ⚙️ 아이콘에서 Google Gemini API 키를 등록하시면 자유로운 실시간 AI 대화가 활성화됩니다.</small>`;

    // 타이핑 지연 효과 (실제 응답 느낌 부여)
    const bubble = appendChatMessage('bot', '...');
    setTimeout(() => {
        bubble.innerHTML = botResponse;
        const messagesWrap = document.getElementById('chatbot-messages');
        messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }, 350);
}

// 5-7. Google Gemini REST API 호출기 (자동 모델 탐색 및 스마트 폴백 내장)
// 💡 Auto-Context Injection: 학생이 입력한 projectsData 및 프로필 데이터를 AI에게 자동 주입
function buildArchitectureContext() {
    const studentName = document.querySelector('.f-name')?.innerText?.trim() || '건축학도';
    const heroTitle = document.querySelector('.hero-title')?.innerText?.replace(/\n/g, ' ') || '';
    const heroDesc = document.querySelector('.hero-desc')?.innerText?.trim() || '';

    const projectsSummary = projectsData.map((p, idx) => `
[프로젝트 ${idx + 1}: ${p.title}]
- 분야/학기: ${p.category} (${p.year})
- 대지 위치: ${p.location}
- 규모/연면적: ${p.area}
- 구조 및 주재료: ${p.structure}
- 설계 개념(Design Statement): ${p.concept}
`).join('\n');

    const partsSummary = Object.entries(partAnnotations || {}).map(([key, val]) => `
• ${val.title}: ${val.desc}`).join('');

    return {
        studentName,
        text: `
[학생 프로필]
- 작성자: ${studentName}
- 설계 철학 및 소개: ${heroTitle} / ${heroDesc}

[등록된 프로젝트 상세 데이터]
${projectsSummary}

[3D 매싱 공간 조닝 설명]
${partsSummary}
`
    };
}

async function resolveWorkingEndpoint(apiKey) {
    let cached = localStorage.getItem('archi_gemini_endpoint');
    if (cached) return cached;

    // 1) ListModels API를 통해 현재 키가 지원하는 최적 모델(3.5 lite 등) 동적 탐색
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (res.ok) {
            const data = await res.json();
            const genModels = (data.models || []).filter(m => 
                m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')
            );
            // 3.5 lite, flash-lite, 2.0-flash 순서로 가볍고 빠른 모델 우선 선택
            const preferred = genModels.find(m => m.name.includes('3.5') && m.name.includes('lite'))
                           || genModels.find(m => m.name.includes('flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash'))
                           || genModels.find(m => m.name.includes('flash'))
                           || genModels[0];
            if (preferred) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/${preferred.name}:generateContent`;
                localStorage.setItem('archi_gemini_endpoint', endpoint);
                console.log('[Gemini] Optimal model detected:', preferred.name);
                return endpoint;
            }
        }
    } catch (e) {
        console.warn('[Gemini] ListModels query skipped:', e);
    }

    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
}

async function fetchGeminiAnswer(prompt) {
    // 💡 학생이 입력한 projectsData를 실시간으로 추출하여 프롬프트 컨텍스트에 자동 결합
    const ctx = buildArchitectureContext();
    const systemInstruction = `
당신은 건축학도 '${ctx.studentName}'의 포트폴리오를 대변하는 친절하고 전문적인 'AI 건축 도슨트'입니다.
다음은 학생이 웹사이트에 직접 등록한 공식 설계 데이터와 프로젝트 정보입니다:

${ctx.text}

[지침]:
1. 방문자의 질문에 대해 위 등록된 프로젝트 데이터 및 3D 매싱 정보를 최우선 근거로 활용하여 전문적이면서도 알기 쉽게 설명하세요.
2. 등록되지 않은 허위 사실을 지어내지 마시고, 데이터에 있는 실제 대지, 구조, 설계 의도(Concept)를 인용하세요.
3. 3~4문장 이내의 친절하고 명확한 한국어로 정중하게(해요체) 답변하세요.
`;

    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: `${systemInstruction}\n\n[방문자 질문]: ${prompt}` }
                ]
            }
        ]
    };

    // 지원 모델 후보군 (Gemini 3.5 Lite / Flash-Lite / 2.0 Flash 계열 우선 순회)
    const candidates = [
        localStorage.getItem('archi_gemini_endpoint'),
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent"
    ].filter(Boolean);

    const uniqueCandidates = [...new Set(candidates)];
    let lastError = null;

    for (const baseEndpoint of uniqueCandidates) {
        try {
            const url = `${baseEndpoint}?key=${userGeminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody)
            });

            if (res.ok) {
                const data = await res.json();
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    localStorage.setItem('archi_gemini_endpoint', baseEndpoint);
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errJson = await res.json().catch(() => ({}));
                lastError = new Error(errJson.error?.message || `HTTP ${res.status}`);
                // 404(모델 미지원) 또는 지원 중단된 구버전 모델일 경우 다음 최신 모델 시도
                if (res.status === 404 || errJson.error?.message?.includes('not found') || errJson.error?.message?.includes('not supported')) {
                    continue;
                } else {
                    throw lastError;
                }
            }
        } catch (err) {
            lastError = err;
            if (err.message?.includes('not found') || err.message?.includes('not supported') || err.message?.includes('404')) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error("지원되는 Gemini 모델을 찾을 수 없습니다.");
}

// 5-8. API 설정 오버레이 제어
function openChatConfig() {
    document.getElementById('cfg-gemini-key').value = userGeminiApiKey;
    document.getElementById('cb-config-overlay').classList.add('show');
}

function closeChatConfig() {
    document.getElementById('cb-config-overlay').classList.remove('show');
}

async function saveApiKey() {
    const key = document.getElementById('cfg-gemini-key').value.trim();
    if (!key) {
        alert('API Key를 입력해주세요. 키가 없으시면 [룰베이스 모드로 초기화]를 선택하세요.');
        return;
    }
    userGeminiApiKey = key;
    localStorage.setItem('archi_gemini_key', key);
    localStorage.removeItem('archi_gemini_endpoint');
    
    // 키 유효성 및 최적 모델 사전 검색
    await resolveWorkingEndpoint(key);
    
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '✨ <strong>Gemini AI 연동 완료!</strong><br>이제 자유롭게 무엇이든 질문해 보세요. 포트폴리오 도슨트가 실시간으로 분석하여 답해드립니다.');
}

function resetToRuleMode() {
    userGeminiApiKey = '';
    localStorage.removeItem('archi_gemini_key');
    localStorage.removeItem('archi_gemini_endpoint');
    document.getElementById('cfg-gemini-key').value = '';
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '🔄 <strong>룰베이스 모드로 전환되었습니다.</strong><br>API 키 없이도 주요 추천 질문 칩에 대한 사전 검증된 설계 해설을 언제든 확인하실 수 있습니다.');
}

function updateModeBadge() {
    const badge = document.getElementById('cb-mode-badge');
    if (!badge) return;
    if (userGeminiApiKey) {
        badge.className = 'cb-status ai-mode';
        badge.innerText = '✨ Gemini AI 모드';
    } else {
        badge.className = 'cb-status rule-mode';
        badge.innerText = '🟢 룰베이스 모드';
    }
}

// --- 3-B. First-Person Spatial Perspective Viewer ---
const perspectiveData = {
    front: {
        badge: "VIEW 01 · 정면 투시도",
        tag: "PERSPECTIVE 01",
        title: "A. 정면 투시도 : 계단식 광장과 화합의 스킨",
        desc: "전면 대로와 맞닿은 대지 단차를 활용해 지그재그 경사 보행로와 계단식 광장을 조성하고, 상부 목재 루버 파사드(화합의 스킨)가 어긋난 두 세대의 매스를 하나로 감싸 안는 모습을 1인칭 시선에서 보여줍니다.",
        image: "images/perspective_front.png"
    },
    garden: {
        badge: "VIEW 02 · 공개공지 정원",
        tag: "PERSPECTIVE 02",
        title: "B. 공개공지 정원 : 시니어와 학생이 머무는 1층 휴식 마당",
        desc: "대지 레벨과 단차판을 두어 도로의 소음으로부터 영역을 분리한 외부 휴식 공간입니다. 풍부한 식재와 벤치가 어우러져 지역 주민과 학생들이 자연스럽게 마주치고 쉬어갈 수 있습니다.",
        image: "images/perspective_garden.png"
    },
    rooftop: {
        badge: "VIEW 03 · 옥상정원",
        tag: "PERSPECTIVE 03",
        title: "C. 옥상정원 : 도심을 조망하는 열린 커뮤니티 가든",
        desc: "어긋난 매스 상부에 형성된 옥상정원은 야외 테라스와 연결되어 개방감을 극대화합니다. 세대 간 멘토링과 소규모 모임, 휴식이 동시에 일어나는 치유(#2. REST) 공간입니다.",
        image: "images/perspective_rooftop.png"
    }
};

function selectPerspective(key, btnEl) {
    const data = perspectiveData[key];
    if (!data) return;

    document.querySelectorAll('.part-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) {
        btnEl.classList.add('active');
    } else {
        const defaultBtn = document.querySelector(`.part-btn[onclick*="'${key}'"]`);
        if (defaultBtn) defaultBtn.classList.add('active');
    }

    const imgEl = document.getElementById('perspective-img');
    const badgeEl = document.getElementById('perspective-badge');
    const hintEl = document.getElementById('perspective-file-hint');
    const tagEl = document.getElementById('anno-tag');
    const titleEl = document.getElementById('anno-title');
    const descEl = document.getElementById('anno-desc');

    if (hintEl) hintEl.style.display = 'none';
    if (imgEl) {
        imgEl.dataset.fallbackUsed = '';
        imgEl.src = data.image;
        imgEl.alt = data.title;
    }
    if (badgeEl) badgeEl.innerText = data.badge;
    if (tagEl) tagEl.innerText = data.tag;
    if (titleEl) titleEl.innerText = data.title;
    if (descEl) descEl.innerText = data.desc;
}

function handlePerspectiveImgError(imgEl) {
    if (imgEl.dataset.fallbackUsed === 'true') return;
    imgEl.dataset.fallbackUsed = 'true';
    imgEl.src = 'images/bridge_of_time_main.jpg';
    const hintEl = document.getElementById('perspective-file-hint');
    if (hintEl) hintEl.style.display = 'inline-block';
}

function handlePerspectiveUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const imgEl = document.getElementById('perspective-img');
        const hintEl = document.getElementById('perspective-file-hint');
        const badgeEl = document.getElementById('perspective-badge');
        if (imgEl) {
            imgEl.dataset.fallbackUsed = 'true';
            imgEl.src = e.target.result;
        }
        if (hintEl) hintEl.style.display = 'none';
        if (badgeEl) badgeEl.innerText = `미리보기 · ${file.name}`;
    };
    reader.readAsDataURL(file);
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    selectPerspective('front');
    switchBriefing('concept');
    updateModeBadge();
});
